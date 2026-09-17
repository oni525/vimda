import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createCurriculum, reduceCurriculum } from '../src/features/curriculum/state.ts';
import { lessons } from '../src/features/curriculum/lessons.ts';

test('curriculum resumes first unlocked incomplete lesson and rejects locked navigation', () => {
    const initial = createCurriculum();
    assert.equal(reduceCurriculum(initial, { type: 'select', index: 10 }), initial);
    assert.equal(reduceCurriculum(initial, { type: 'select', index: -1 }), initial);
    const progress = { [lessons[0].id]: { revision: 1, completed: true, best: 4, hintsUsed: false } };
    assert.equal(createCurriculum(progress).index, 1);
});
test('curriculum completion records hints and score; reset isolates the next attempt', () => {
    let state = createCurriculum();
    for (let i = 0; i < 5; i++) state = reduceCurriculum(state, { type: 'hint' });
    assert.equal(state.attempt.hint, 3);
    state = reduceCurriculum(state, { type: 'observe', event: {
        text: 'a cat', cursor: 1, mode: 'NORMAL', selection: null,
        commands: ['i', 'Esc'], keyCount: 4, externalInput: false,
    } });
    assert.equal(state.attempt.cleared, true);
    assert.deepEqual(state.progress[lessons[0].id], { revision: 1, completed: true, best: 4, hintsUsed: true });
    const reset = reduceCurriculum(state, { type: 'reset' });
    assert.equal(reset.session, state.session + 1);
    assert.equal(reset.attempt.keystrokes, 0);
    assert.equal(reset.attempt.hint, 0);
    assert.equal(reset.progress, state.progress);
    assert.equal(reduceCurriculum(reset, { type: 'select', index: 1 }).index, 1);
});
