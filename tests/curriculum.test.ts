import { test } from 'node:test';
import assert from 'node:assert/strict';
import { allLessons, chapters, chapterChallenges, lessons, tutorialFinale } from '../src/features/curriculum/lessons.ts';
import { advance, guideCue, startAttempt, saveCompletion, readCurriculum, isUnlocked, PROGRESS_KEY } from '../src/features/curriculum/engine.ts';
import { splitKeystrokes } from '../src/features/curriculum/keystrokes.ts';
import type { Lesson, Observation } from '../src/features/curriculum/types.ts';

function lessonById(id: string): Lesson {
    const lesson = lessons.find(item => item.id === id);
    assert.ok(lesson, id);
    return lesson;
}

const event = (lesson: Lesson, patch: Partial<Observation> = {}): Observation => ({
    ...lesson.initialState, commands: [], keys: ['x'], externalInput: false, ...patch,
});

test('62 core lessons unlock in order, followed by two independent optional Golf lessons', () => {
    const core = lessons.filter(lesson => lesson.kind !== 'golf');
    const golf = lessons.filter(lesson => lesson.kind === 'golf');
    assert.equal(core.length, 62);
    assert.equal(new Set(lessons.map(l => l.id)).size, lessons.length);
    assert.deepEqual(lessons.slice(core.length), golf);
    const completed = new Set<string>();
    lessons.forEach((lesson, index) => {
        assert.equal(lesson.order, index + 1, lesson.id);
        assert.equal(lesson.hints.length, 3, lesson.id);
        assert.ok(lesson.checkpoints.length, lesson.id);
        assert.equal(lesson.checkpoints.at(-1)?.mode, 'NORMAL', lesson.id);
        for (const id of lesson.prerequisites) assert.ok(completed.has(id), lesson.id);
        if (lesson.kind !== 'guided') assert.deepEqual(lesson.completion.requiredCommands, [], lesson.id);
        if (lesson.kind !== 'golf') {
            if (index === 0) assert.ok(isUnlocked(lesson, {}));
            else assert.ok(lesson.prerequisites.includes(lessons[index - 1].id), lesson.id);
            completed.add(lesson.id);
        }
    });
    assert.equal(tutorialFinale, lessonById('vim.edit-settings'));
    assert.equal(core.at(-1), tutorialFinale);
    const progress = { [tutorialFinale.id]: { revision: tutorialFinale.revision, completed: true as const, hintsUsed: false } };
    assert.deepEqual(golf.map(l => l.par), [11, 4]);
    for (const lesson of golf) {
        assert.ok(!isUnlocked(lesson, {}));
        assert.ok(isUnlocked(lesson, progress));
        assert.equal(splitKeystrokes(lesson.referenceSolutions[0]).length, lesson.par);
    }
});
test('each of the eleven chapters ends its required lessons with one open-ended challenge', () => {
    assert.equal(chapters.length, 11);
    assert.equal(chapterChallenges.length, chapters.length);
    chapters.forEach((chapter, index) => {
        const core = chapter.filter(item => item.kind !== 'golf');
        const challenge = chapterChallenges[index];
        assert.ok(chapter.every(item => item.chapterId === index + 1));
        assert.deepEqual(chapter.filter(item => chapterChallenges.includes(item)), [challenge]);
        assert.equal(core.at(-1), challenge);
        assert.equal(challenge.kind, 'review', challenge.id);
    });
});
test('checkpoint hints reconstruct the reference solution in order', () => {
    for (const lesson of lessons) {
        if (lesson.checkpoints.length === 1 && !lesson.checkpoints[0].guidance) continue;
        assert.ok(lesson.checkpoints.every(point => point.guidance?.tip && point.guidance.keys), lesson.id);
        assert.equal(lesson.checkpoints.map(point => point.guidance?.keys).join(''), lesson.referenceSolutions[0], lesson.id);
    }
});
test('a completed lesson stays available when an earlier lesson is replaced', () => {
    const review = lessonById('vim.review-character-selection');
    const next = lessonById('vim.move-line');
    assert.deepEqual(next.prerequisites, [review.id]);
    assert.equal(isUnlocked(next, {}), false);
    assert.equal(isUnlocked(next, { [next.id]: { revision: next.revision, completed: true, hintsUsed: false } }), true);
});
test('matching inserted text is insufficient until Escape returns to Normal', () => {
    const lesson = lessonById('vim.insert-first');
    assert.equal(guideCue(lesson, startAttempt(lesson, {})), 'intro');
    let attempt = advance(lesson, startAttempt(lesson, {}), event(lesson, { text: 'a cat', mode: 'INSERT', commands: ['i'], keys: ['i', 'a', ' '] }));
    assert.equal(attempt.cleared, false);
    assert.equal(guideCue(lesson, attempt), 'escape');
    attempt = advance(lesson, attempt, event(lesson, { text: 'a cat', commands: ['Esc'], keys: ['Esc'] }));
    assert.equal(attempt.cleared, true);
    assert.equal(guideCue(lesson, attempt), 'feedback');
    assert.equal(attempt.keystrokes, 4);
    assert.deepEqual(attempt.keyHistory, ['i', 'a', ' ', 'Esc']);
    assert.equal(advance(lesson, attempt, event(lesson)), attempt);
});
test('selection advice waits for the requested selection before suggesting Escape', () => {
    const lesson = lessonById('vim.select-characters');
    const select = (to: number) => advance(lesson, startAttempt(lesson, {}), event(lesson, {
        mode: 'VISUAL', selection: { from: 0, to }, commands: ['v'],
    }));
    assert.equal(guideCue(lesson, select(2)), 'intro');
    assert.equal(guideCue(lesson, select(3)), 'deselect');
    const done = advance(lesson, select(3), event(lesson, { commands: ['Esc'] }));
    assert.equal(guideCue(lesson, done), 'feedback');
});

test('spacing advice only covers horizontal whitespace after returning to Normal', () => {
    const lesson = lessonById('vim.insert-first');
    const cue = (text: string, mode: Observation['mode'] = 'NORMAL') =>
        guideCue(lesson, advance(lesson, startAttempt(lesson, {}), event(lesson, { text, mode })));
    for (const text of ['acat', 'a  cat', 'a\tcat', 'a\u3000cat', 'ac at']) assert.equal(cue(text), 'spacing');
    for (const mode of ['INSERT', 'PENDING', 'VISUAL', 'SEARCH'] as const) assert.equal(cue('acat', mode), 'intro');
    assert.equal(cue('a\ncat'), 'intro');
    assert.equal(cue('a car'), 'intro');
    assert.equal(cue('a cat', 'VISUAL LINE'), 'deselect');
    assert.equal(cue('a cat'), 'missing');
});

test('missing-command advice follows the current position, not a past visit to the target', () => {
    const lesson = lessonById('vim.move-horizontal');
    let attempt = startAttempt(lesson, {});
    for (const cursor of [3, 4, 3, 2, 1, 0]) {
        attempt = advance(lesson, attempt, event(lesson, { cursor }));
    }
    assert.equal(guideCue(lesson, attempt), 'missing');
    attempt = advance(lesson, attempt, event(lesson, { cursor: 1, commands: ['l'] }));
    assert.equal(guideCue(lesson, attempt), 'intro');
    attempt = advance(lesson, attempt, event(lesson, { cursor: 0, commands: ['h'] }));
    assert.equal(guideCue(lesson, attempt), 'feedback');
});
test('guided lessons require the taught operation while review accepts an alternative', () => {
    const guided = lessonById('vim.delete-character');
    const goal = guided.checkpoints[0].text!;
    assert.equal(advance(guided, startAttempt(guided, {}), event(guided, { text: goal, commands: ['dl'] })).cleared, false);
    assert.equal(advance(guided, startAttempt(guided, {}), event(guided, { text: goal, commands: ['x'] })).cleared, true);
    const review = lessonById('vim.edit-review');
    const alternative = event(review, {
        text: review.checkpoints[0].text!, commands: ['l', 'l', 'x', 'h', 'r'], keys: Array.from('llxhra'),
    });
    assert.equal(advance(review, startAttempt(review, {}), alternative).cleared, true);
});
test('a discovery exercise checks the inferred combination but its chapter challenge accepts other ranges', () => {
    const discovery = lessonById('vim.yank-inner-word');
    assert.equal(discovery.discovery, true);
    assert.ok(!discovery.intro.includes('yiw') && !discovery.hints[0].includes('yiw'));
    assert.ok(discovery.hints[1].includes('yiw'));
    const result = (lesson: Lesson, commands: string[]) => advance(lesson, startAttempt(lesson, {}),
        event(lesson, { text: lesson.checkpoints.at(-1)!.text!, commands }));
    const other = result(discovery, ['h', 'v', 'l', 'l', 'y', '$', 'p']);
    assert.equal(other.cleared, false);
    assert.equal(guideCue(discovery, other), 'missing');
    assert.ok(result(discovery, ['yiw', '$', 'p']).cleared);
    const challenge = lessonById('vim.objects-review');
    assert.ok(result(challenge, ['ci"', 'Esc']).cleared);
    assert.ok(result(challenge, ['ci(', 'Esc']).cleared);
});
test('undo requires the changed document checkpoint before returning to the initial document', () => {
    const lesson = lessonById('vim.undo');
    let attempt = startAttempt(lesson, {});
    attempt = advance(lesson, attempt, event(lesson, { commands: ['u'] }));
    assert.equal(attempt.checkpoint, 0);
    attempt = advance(lesson, attempt, event(lesson, { text: lesson.checkpoints[0].text, commands: ['x'] }));
    assert.equal(attempt.checkpoint, 1);
    assert.equal(attempt.cleared, false);
    attempt = advance(lesson, attempt, event(lesson, { commands: ['u'] }));
    assert.equal(attempt.cleared, true);
});
test('visual lesson needs the actual range, then release in Normal', () => {
    const lesson = lessonById('vim.select-characters');
    let attempt = startAttempt(lesson, {});
    attempt = advance(lesson, attempt, event(lesson, { mode: 'VISUAL', selection: { from: 0, to: 2 }, commands: ['v'] }));
    assert.equal(attempt.checkpoint, 0);
    attempt = advance(lesson, attempt, event(lesson, { mode: 'VISUAL', selection: { from: 0, to: 3 } }));
    assert.equal(attempt.cleared, false);
    attempt = advance(lesson, attempt, event(lesson, { commands: ['Esc'] }));
    assert.equal(attempt.cleared, true);
});
test('reset clears the attempt, preserves earlier records, and external input never improves best', () => {
    const lesson = lessonById('vim.golf-repeat');
    const old = { [lesson.id]: { revision: lesson.revision, completed: true as const, best: 15, hintsUsed: false } };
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
    const first = lessonById('vim.insert-first');
    const review = lessonById('vim.insert-review');
    const records = {
        [first.id]: { revision: first.revision, completed: true, best: -3, hintsUsed: true },
        [review.id]: { revision: 99, completed: true, best: 4 },
        unknown: { revision: 1, completed: true },
    };
    const progress = readCurriculum({ getItem: key => { assert.equal(key, PROGRESS_KEY); return JSON.stringify({ schema: 1, records }); } }, lessons);
    assert.deepEqual(progress, { [first.id]: { revision: first.revision, completed: true, hintsUsed: true } });
});

test('recording must stop before scoring and the closing q counts once', () => {
    const lesson: Lesson = {
        ...lessons[0], checkpoints: [{ label: 'change', text: 'Xbc', mode: 'NORMAL' }],
        completion: { requiredCommands: [] },
    };
    const recording = advance(lesson, startAttempt(lesson, {}), event(lesson, {
        text: 'Xbc', recording: 'a', keys: ['q', 'a', 'r', 'X'],
    }));
    assert.equal(recording.cleared, false);
    assert.equal(guideCue(lesson, recording), 'stopRecording');
    const stopped = advance(lesson, recording, event(lesson, { text: 'Xbc', keys: ['q'] }));
    assert.equal(stopped.cleared, true);
    assert.equal(stopped.keyHistory.join(''), 'qarXq');
    assert.equal(saveCompletion(lesson, stopped, {})[lesson.id].best, 5);
});

test('every checkpoint describes its own goal, including when hints are open', () => {
    for (const lesson of allLessons) {
        for (const point of lesson.checkpoints) {
            assert.ok(point.label.trim(), lesson.id);
            assert.doesNotMatch(point.label, /目標の(?:文章|コード)にして/, lesson.id);
        }
    }
});

test('touch instructions never require holding a modifier', () => {
    for (const lesson of allLessons) {
        const messages = [lesson.touchIntro ?? lesson.intro, ...lesson.hints.slice(0, 2), lesson.feedback];
        for (const { guidance } of lesson.checkpoints) {
            if (guidance) messages.push(guidance.intro ?? '', guidance.clue ?? '', guidance.touchTip ?? guidance.tip);
        }
        for (const message of messages) assert.doesNotMatch(message, /(?:Ctrl|Shift).*押しながら/i, lesson.id);
    }
});
