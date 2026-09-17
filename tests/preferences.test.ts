import { test } from 'node:test';
import assert from 'node:assert/strict';
import { APP_STORAGE_KEYS, hasSeenIntro, INTRO_KEY, resetAppData } from '../src/features/settings/preferences.ts';

test('initialization removes all owned data, preserves unrelated data and restores first visit', () => {
    const data = new Map<string, string>(APP_STORAGE_KEYS.map(key => [key, '1']));
    data.set('another-app', 'keep');
    const storage = { getItem: (key: string) => data.get(key) ?? null, removeItem: (key: string) => { data.delete(key); } };
    assert.equal(hasSeenIntro(storage), true);
    resetAppData(storage);
    assert.equal(hasSeenIntro(storage), false);
    assert.deepEqual([...data], [['another-app', 'keep']]);
});

test('skipping/completing the introduction persists independently from scores', () => {
    const storage = { getItem: (key: string) => key === INTRO_KEY ? '1' : null };
    assert.equal(hasSeenIntro(storage), true);
    assert.equal(hasSeenIntro({ getItem: () => null }), false);
    assert.equal(hasSeenIntro({ getItem: () => { throw new Error('blocked'); } }), false);
});

test('deletion errors propagate so the UI cannot falsely report a reset', () => {
    assert.throws(() => resetAppData({ removeItem: () => { throw new Error('blocked'); } }), /blocked/);
});
