import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createGame, readProgress, reduceGame } from '../src/game/state.ts';

const levels = [1, 2].map(id => ({
    id, title: `Level ${id}`, description: '', startText: `start ${id}`, targetText: `target ${id}`,
    hints: [], goal: '', par: 3, introDialogue: ['Hello'],
    dialogue: { start: 'Hello', success: 'Done', tips: { j: 'Down' } },
}));
const initial = () => createGame(levels, { bestScores: {}, unlockedLevels: [1] });

test('counts the final key before clearing and unlocks only the next level', () => {
    let state = reduceGame(initial(), { type: 'start' }, levels);
    state = reduceGame(state, { type: 'key', value: 'd' }, levels);
    state = reduceGame(state, { type: 'key', value: 'd' }, levels);
    state = reduceGame(state, { type: 'edit', value: 'target 1' }, levels);
    assert.equal(state.gameState, 'CLEARED');
    assert.equal(state.bestScores[1], 2);
    assert.deepEqual(state.unlockedLevels, [1, 2]);
    assert.equal(reduceGame(state, { type: 'key', value: 'x' }, levels), state);
    assert.equal(reduceGame(state, { type: 'edit', value: 'broken' }, levels), state);
});

test('reset creates a new editor session without losing progress', () => {
    const state = { ...initial(), bestScores: { 1: 2 }, unlockedLevels: [1, 2], keystrokes: 8, editorContent: 'edited' };
    const reset = reduceGame(state, { type: 'reset' }, levels);
    assert.equal(reset.editorContent, levels[0].startText);
    assert.equal(reset.keystrokes, 0);
    assert.equal(reset.editorSession, state.editorSession + 1);
    assert.equal(reset.gameState, 'PLAYING');
    assert.deepEqual(reset.bestScores, { 1: 2 });
});

test('rejects locked levels and invalid indices', () => {
    const state = initial();
    for (const index of [-1, 1, 200]) assert.equal(reduceGame(state, { type: 'select', index }, levels), state);
});

test('replaying a completed level preserves the better score', () => {
    let state = createGame(levels, { bestScores: { 1: 1 }, unlockedLevels: [1, 2] });
    assert.equal(state.gameState, 'PLAYING');
    state = reduceGame(state, { type: 'key', value: 'x' }, levels);
    state = reduceGame(state, { type: 'key', value: 'x' }, levels);
    state = reduceGame(state, { type: 'edit', value: 'target 1' }, levels);
    assert.equal(state.bestScores[1], 1);
    const next = reduceGame(state, { type: 'select', index: 1 }, levels);
    assert.equal(next.gameState, 'DIALOGUE');
    assert.equal(next.editorContent, 'start 2');
    assert.equal(next.keystrokes, 0);
});

test('instructions do not count keys or modify content', () => {
    const state = initial();
    assert.equal(reduceGame(state, { type: 'key', value: 'Enter' }, levels), state);
    assert.equal(reduceGame(state, { type: 'edit', value: 'target 1' }, levels), state);
});

test('loads valid progress and filters unknown or invalid values', () => {
    const storage = { getItem: (key: string) => key === 'vimGolfBestScores' ? '{"1":6,"2":-1,"999":0}' : '[2,2,999,"1"]' };
    assert.deepEqual(readProgress(storage, levels), { bestScores: { 1: 6 }, unlockedLevels: [1, 2] });
});

test('malformed or inaccessible storage cannot prevent starting', () => {
    for (const storage of [{ getItem: () => '{broken' }, { getItem: () => { throw new Error('denied'); } }]) {
        assert.deepEqual(readProgress(storage, levels), { bestScores: {}, unlockedLevels: [1] });
    }
});
