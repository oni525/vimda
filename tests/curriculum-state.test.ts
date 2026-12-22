import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createCurriculum, nextStage, reduceCurriculum, restoreCurriculum, resumePoint } from '../src/features/curriculum/state.ts';
import { allLessons, courses, lessons } from '../src/features/curriculum/lessons.ts';
import { PROGRESS_KEY, readCurriculum } from '../src/features/curriculum/engine.ts';

test('curriculum resumes first unlocked incomplete lesson and rejects locked navigation', () => {
    const initial = createCurriculum();
    const locked = lessons.findIndex(lesson => lesson.id === 'vim.move-horizontal');
    assert.ok(locked > 0);
    assert.equal(reduceCurriculum(initial, { type: 'select', index: locked }), initial);
    assert.equal(reduceCurriculum(initial, { type: 'select', index: -1 }), initial);
    const progress = { [lessons[0].id]: { revision: lessons[0].revision, completed: true as const, best: 4, hintsUsed: false } };
    assert.equal(createCurriculum(progress).index, 1);
});
test('curriculum completion records hints and score; reset isolates the next attempt', () => {
    let state = createCurriculum();
    for (let i = 0; i < 5; i++) state = reduceCurriculum(state, { type: 'hint' });
    assert.equal(state.attempt.hint, 3);
    state = reduceCurriculum(state, { type: 'observe', event: {
        text: 'a cat', cursor: 1, mode: 'NORMAL', selection: null,
        commands: ['i', 'Esc'], keys: ['i', 'a', ' ', 'Esc'], externalInput: false,
    } });
    assert.equal(state.attempt.cleared, true);
    assert.deepEqual(state.progress[lessons[0].id], { revision: lessons[0].revision, completed: true, best: 4, bestKeys: ['i', 'a', ' ', 'Esc'], hintsUsed: true });
    const reset = reduceCurriculum(state, { type: 'reset' });
    assert.equal(reset.session, state.session + 1);
    assert.equal(reset.attempt.keystrokes, 0);
    assert.deepEqual(reset.attempt.keyHistory, []);
    assert.equal(reset.attempt.hint, 3);
    assert.equal(reset.hintFor, 'intro');
    assert.equal(reset.progress, state.progress);
    const next = reduceCurriculum(reset, { type: 'select', index: 1 });
    assert.equal(next.index, 1);
    assert.equal(next.attempt.hint, 0);
    assert.equal(next.hintFor, null);
});

test('retry preserves open and hidden hints independently of temporary advice', () => {
    const start = createCurriculum();
    const hinted = reduceCurriculum(reduceCurriculum(start, { type: 'hint' }), { type: 'hint' });
    const insert = reduceCurriculum(hinted, { type: 'observe', event: {
        text: 'a cat', cursor: 2, mode: 'INSERT', selection: null, commands: ['i'], keys: ['i','a',' '], externalInput: false,
    } });
    const retry = reduceCurriculum(insert, { type: 'reset' });
    assert.equal(retry.hintFor, 'intro');
    assert.deepEqual(retry.attempt, { ...start.attempt, hint: 2 });
    const hidden = reduceCurriculum(reduceCurriculum(retry, { type: 'hideHint' }), { type: 'reset' });
    assert.equal(hidden.hintFor, null);
    assert.equal(reduceCurriculum(hidden, { type: 'hint' }).attempt.hint, 2);
});

test('the two courses have independent stage lists and Enter cannot cross their boundaries', () => {
    const lastTutorial = lessons[lessons.length - 1];
    const progress = { [lastTutorial.id]: { revision: lastTutorial.revision, completed: true, best: 4, hintsUsed: false } };
    const tutorial = reduceCurriculum(createCurriculum(progress), { type: 'select', index: lessons.length - 1 });
    assert.equal(nextStage(tutorial), undefined);
    const advanced = reduceCurriculum(tutorial, { type: 'switchCourse', course: 'advanced' });
    assert.equal(advanced.course, 'advanced');
    assert.equal(advanced.index, 0);
    assert.equal(advanced.progress, tutorial.progress);
    assert.equal(advanced.session, tutorial.session + 1);
    assert.equal(nextStage(advanced), 1);
    const lastAdvancedIndex = courses.advanced.lessons.length - 1;
    const lastAdvanced = reduceCurriculum(advanced, { type: 'select', index: lastAdvancedIndex });
    assert.equal(lastAdvanced.index, lastAdvancedIndex);
    assert.equal(nextStage(lastAdvanced), undefined);
});

test('saved tutorial scores survive clearing a advanced stage and both courses reload from the same key', () => {
    const firstTutorial = lessons[0];
    const firstAdvanced = courses.advanced.lessons[0];
    const previous = { revision: firstTutorial.revision, completed: true as const, best: 4, hintsUsed: false };
    const state = createCurriculum({ [firstTutorial.id]: previous }, 'advanced');
    const cleared = reduceCurriculum(state, { type: 'observe', event: {
        text: firstAdvanced.checkpoints[0].text!, cursor: 0, mode: 'NORMAL', selection: null,
        commands: [], keys: Array<string>(16).fill('.'), externalInput: false,
    } });
    const persisted = JSON.stringify({ schema: 1, records: cleared.progress });
    const loaded = readCurriculum({ getItem: key => key === PROGRESS_KEY ? persisted : null }, allLessons);
    assert.deepEqual(loaded[firstTutorial.id], previous);
    assert.equal(loaded[firstAdvanced.id]?.best, 16);
    assert.equal(createCurriculum(loaded, 'advanced').index, 1);
    assert.equal(createCurriculum(loaded).index, 1);
});

test('resuming keeps each course position and advances cleared stages', () => {
    const advanced = reduceCurriculum(createCurriculum({}, 'advanced'), { type: 'select', index: 4 });
    const tutorial = reduceCurriculum(advanced, { type: 'switchCourse', course: 'tutorial' });
    const cleared = reduceCurriculum(tutorial, { type: 'observe', event: {
        text: 'a cat', cursor: 1, mode: 'NORMAL', selection: null,
        commands: ['i', 'Esc'], keys: ['i', 'a', ' ', 'Esc'], externalInput: false,
    } });
    const resumed = restoreCurriculum(cleared.progress, JSON.stringify(resumePoint(cleared)));
    assert.equal(resumed.course, 'tutorial');
    assert.equal(resumed.index, 1);
    assert.equal(reduceCurriculum(resumed, { type: 'switchCourse', course: 'advanced' }).index, 4);
    assert.equal(restoreCurriculum(cleared.progress, 'invalid').index, 1);
    for (const tutorial of ['unknown', 'vim.move-horizontal']) {
        const raw = JSON.stringify({ course: 'tutorial', bookmarks: { tutorial } });
        assert.equal(restoreCurriculum(cleared.progress, raw).index, 1);
    }
});

test('usage counts completed commands on successful attempts across retries and reloads', () => {
    let state = createCurriculum();
    const press = (commands: string[], time: number, text = 'cat') => {
        state = reduceCurriculum(state, { type: 'observe', event: {
            text, cursor: 0, mode: 'NORMAL', selection: null, keys: ['x'], externalInput: false, commands, time,
        } });
    };
    press(['x'], 1);
    state = reduceCurriculum(state, { type: 'reset' });
    press(['i'], 2);
    press(['rZ', 'r'], 3);
    press(['rA', 'r'], 4);
    press(['Esc'], 5, 'a cat');
    state = reduceCurriculum(state, { type: 'reset' });
    press(['i'], 6);
    press(['Esc'], 7, 'a cat');
    const data = JSON.stringify({ schema: 1, records: state.progress });
    const loaded = readCurriculum({ getItem: () => data }, allLessons);
    assert.deepEqual(loaded[lessons[0].id].usage, {
        i: { count: 2, last: 6 }, r: { count: 2, last: 4 }, Esc: { count: 2, last: 7 },
    });
});

test('a retired challenge bookmark falls back to the saved tutorial', () => {
    const progress = { [lessons[0].id]: { revision: 1, completed: true as const, hintsUsed: false } };
    const state = restoreCurriculum(progress, JSON.stringify({
        course: 'practice', bookmarks: { practice: 'practice.echo', tutorial: lessons[0].id },
    }));
    assert.equal(state.course, 'tutorial');
    assert.equal(state.index, 0);
    assert.ok(!('practice' in state.bookmarks));
});
