import { test } from 'node:test';
import assert from 'node:assert/strict';
import { lessons } from '../src/features/curriculum/lessons.ts';
import { advance, guideCue, startAttempt, saveCompletion, readCurriculum, isUnlocked, PROGRESS_KEY } from '../src/features/curriculum/engine.ts';
import type { Observation } from '../src/features/curriculum/types.ts';

const event = (index: number, patch: Partial<Observation> = {}): Observation => ({
    ...lessons[index].initialState, commands: [], keys: ['x'], externalInput: false, ...patch,
});
test('52 stable lessons form an ordered curriculum with two independent optional Golf lessons', () => {
    assert.equal(lessons.length, 52);
    assert.equal(new Set(lessons.map(l => l.id)).size, 52);
    lessons.forEach((lesson, index) => {
        assert.equal(lesson.order, index + 1);
        assert.equal(lesson.hints.length, 3);
        assert.ok(lesson.checkpoints.length);
        assert.equal(lesson.checkpoints.at(-1)?.mode, 'NORMAL');
        for (const id of lesson.prerequisites) assert.ok(lessons.slice(0, index).some(l => l.id === id));
        if (lesson.kind !== 'guided') assert.deepEqual(lesson.completion.requiredCommands, []);
    });
    const progress = { [lessons[49].id]: { revision: 1, completed: true, hintsUsed: false } };
    assert.ok(isUnlocked(lessons[50], progress));
    assert.ok(isUnlocked(lessons[51], progress));
    assert.deepEqual(lessons.slice(50).map(l => l.par), [11, 4]);
});
test('each checkpoint of a multi-step lesson has a matching portion of the reference solution', () => {
    for (const lesson of lessons.filter(item => item.checkpoints.length > 1)) {
        assert.ok(lesson.checkpoints.every(point => point.guidance?.tip && point.guidance.keys), lesson.id);
        assert.equal(lesson.checkpoints.map(point => point.guidance?.keys).join(''), lesson.referenceSolutions[0], lesson.id);
    }
});
test('a completed lesson stays available when an earlier lesson is replaced', () => {
    const review = lessons[24];
    const next = lessons[25];
    assert.deepEqual(next.prerequisites, [review.id]);
    assert.equal(isUnlocked(next, {}), false);
    assert.equal(isUnlocked(next, { [next.id]: { revision: next.revision, completed: true, hintsUsed: false } }), true);
});
test('matching inserted text is insufficient until Escape returns to Normal', () => {
    const lesson = lessons[0];
    assert.equal(guideCue(lesson, startAttempt(lesson, {})), 'intro');
    let attempt = advance(lesson, startAttempt(lesson, {}), event(0, { text: 'a cat', mode: 'INSERT', commands: ['i'], keys: ['i', 'a', ' '] }));
    assert.equal(attempt.cleared, false);
    assert.equal(guideCue(lesson, attempt), 'escape');
    attempt = advance(lesson, attempt, event(0, { text: 'a cat', commands: ['Esc'], keys: ['Esc'] }));
    assert.equal(attempt.cleared, true);
    assert.equal(guideCue(lesson, attempt), 'feedback');
    assert.equal(attempt.keystrokes, 4);
    assert.deepEqual(attempt.keyHistory, ['i', 'a', ' ', 'Esc']);
    assert.equal(advance(lesson, attempt, event(0)), attempt);
});
test('missing-command advice follows the current position, not a past visit to the target', () => {
    const lesson = lessons[2];
    let attempt = startAttempt(lesson, {});
    for (const cursor of [3, 4, 3, 2, 1, 0]) {
        attempt = advance(lesson, attempt, event(2, { cursor }));
    }
    assert.equal(guideCue(lesson, attempt), 'missing');
    attempt = advance(lesson, attempt, event(2, { cursor: 1, commands: ['l'] }));
    assert.equal(guideCue(lesson, attempt), 'intro');
    attempt = advance(lesson, attempt, event(2, { cursor: 0, commands: ['h'] }));
    assert.equal(guideCue(lesson, attempt), 'feedback');
});
test('guided lessons require the taught operation while review accepts an alternative', () => {
    const guided = lessons[6];
    const goal = guided.checkpoints[0].text!;
    assert.equal(advance(guided, startAttempt(guided, {}), event(6, { text: goal, commands: ['dl'] })).cleared, false);
    assert.equal(advance(guided, startAttempt(guided, {}), event(6, { text: goal, commands: ['x'] })).cleared, true);
    const review = lessons[9];
    assert.equal(advance(review, startAttempt(review, {}), event(9, { text: review.checkpoints[0].text!, commands: ['dl'] })).cleared, true);
});
test('undo requires the changed document checkpoint before returning to the initial document', () => {
    const lesson = lessons[7];
    let attempt = startAttempt(lesson, {});
    attempt = advance(lesson, attempt, event(7, { commands: ['u'] }));
    assert.equal(attempt.checkpoint, 0);
    attempt = advance(lesson, attempt, event(7, { text: lesson.checkpoints[0].text, commands: ['x'] }));
    assert.equal(attempt.checkpoint, 1);
    assert.equal(attempt.cleared, false);
    attempt = advance(lesson, attempt, event(7, { commands: ['u'] }));
    assert.equal(attempt.cleared, true);
});
test('visual lesson needs the actual range, then release in Normal', () => {
    const lesson = lessons[20];
    let attempt = startAttempt(lesson, {});
    attempt = advance(lesson, attempt, event(20, { mode: 'VISUAL', selection: { from: 0, to: 2 }, commands: ['v'] }));
    assert.equal(attempt.checkpoint, 0);
    attempt = advance(lesson, attempt, event(20, { mode: 'VISUAL', selection: { from: 0, to: 3 } }));
    assert.equal(attempt.cleared, false);
    attempt = advance(lesson, attempt, event(20, { commands: ['Esc'] }));
    assert.equal(attempt.cleared, true);
});
test('reset clears the attempt, preserves earlier records, and external input never improves best', () => {
    const lesson = lessons[50];
    const old = { [lesson.id]: { revision: 1, completed: true, best: 15, hintsUsed: false } };
    const attempt = { ...startAttempt(lesson, old), cleared: true, keystrokes: 11, hint: 2 };
    assert.equal(saveCompletion(lesson, attempt, old)[lesson.id].best, 11);
    assert.equal(saveCompletion(lesson, { ...attempt, keystrokes: 20 }, old)[lesson.id].best, 15);
    const pasted = saveCompletion(lesson, { ...attempt, externalInput: true }, old);
    assert.equal(pasted[lesson.id].best, 15);
    assert.equal(pasted[lesson.id].hintsUsed, true);
    const firstPaste = saveCompletion(lesson, { ...attempt, externalInput: true }, {});
    assert.equal(firstPaste[lesson.id].completed, true);
    assert.equal(firstPaste[lesson.id].best, undefined);
    assert.equal(startAttempt(lesson, pasted).keystrokes, 0);
    assert.equal(startAttempt(lesson, pasted).previousBest, 15);
    assert.equal(old[lesson.id].best, 15);
});
test('progress ignores legacy data, corrupt JSON, unknown IDs and incompatible revisions', () => {
    assert.deepEqual(readCurriculum({ getItem: () => '{' }, lessons), {});
    assert.deepEqual(readCurriculum({ getItem: () => JSON.stringify({ 1: 10 }) }, lessons), {});
    const records = {
        [lessons[0].id]: { revision: 1, completed: true, best: -3, hintsUsed: true },
        [lessons[1].id]: { revision: 99, completed: true, best: 4 },
        unknown: { revision: 1, completed: true },
    };
    const progress = readCurriculum({ getItem: key => { assert.equal(key, PROGRESS_KEY); return JSON.stringify({ schema: 1, records }); } }, lessons);
    assert.deepEqual(progress, { [lessons[0].id]: { revision: 1, completed: true, hintsUsed: true } });
});
