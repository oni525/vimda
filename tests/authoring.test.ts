import { test } from 'node:test';
import assert from 'node:assert/strict';
import { decodeDraft, editDraft, encodeKeys, exportPuzzle, makeTrial, newDraft } from '../src/features/tester/authoring.ts';
import { splitKeystrokes } from '../src/features/curriculum/keystrokes.ts';
import { advance, startAttempt } from '../src/features/curriculum/engine.ts';

const draft = {
    ...newDraft('2026-12-28'), title: '色を変える', start: 'red fox', goal: 'big fox',
    reference: 'ciwbig<Esc>', shortest: 'cwbig<Esc>', explanation: '語頭なら cw',
};

test('author draft survives reload and discards solutions only when the puzzle changes', () => {
    assert.deepEqual(decodeDraft(JSON.stringify(draft), ''), draft);
    assert.throws(() => decodeDraft('{"start":123}', ''));
    assert.equal(editDraft(draft, 'title', '別名').reference, draft.reference);
    assert.equal(editDraft(draft, 'start', draft.start).shortest, draft.shortest);
    for (const key of ['start', 'goal'] as const) {
        const changed = editDraft(draft, key, '  x\n');
        assert.equal(changed[key], '  x\n');
        assert.equal(changed.reference + changed.shortest + changed.explanation, '');
    }
});

test('export preserves the game key notation and rejects ambiguous or unsupported input', () => {
    const keys = ['Ctrl+v', 'G', 'I', ' ', 'Esc', 'Enter', 'Ctrl+a', 'Ctrl+x', 'Ctrl+r'];
    const encoded = encodeKeys(keys)!;
    assert.equal(encoded, '<C-v>GI <Esc><Enter><C-a><C-x><C-r>');
    assert.equal(splitKeystrokes(encoded).length, keys.length);
    for (const invalid of [[], ['Backspace'], ['ArrowLeft'], [...'<Esc>']]) assert.equal(encodeKeys(invalid), undefined);
});

test('author trial needs a matching document in NORMAL and does not depend on a saved solution', () => {
    const lesson = makeTrial({ ...draft, reference: '', shortest: '' });
    const event = { text: draft.goal, cursor: 2, selection: null, commands: [], externalInput: false };
    const typing = advance(lesson, startAttempt(lesson, {}), { ...event, mode: 'INSERT', keys: [...'cwbig'] });
    assert.equal(typing.cleared, false);
    const cleared = advance(lesson, typing, { ...event, mode: 'NORMAL', keys: ['Esc'] });
    assert.equal(cleared.cleared, true);
    assert.equal(cleared.keystrokes, 6);
    assert.equal(encodeKeys(cleared.keyHistory), draft.shortest);
});

test('export keeps the date, reference and optional shorter route in separate game data structures', () => {
    const { exercise, shorterRoutes } = JSON.parse(exportPuzzle(draft));
    assert.equal(exercise.keys, draft.reference);
    assert.equal(exercise.label, draft.title);
    assert.equal(exercise.id, draft.id);
    assert.deepEqual(shorterRoutes['daily.' + draft.id], { steps: [draft.shortest], explanation: draft.explanation });
    assert.deepEqual(JSON.parse(exportPuzzle({ ...draft, shortest: '' })).shorterRoutes, {});
});
