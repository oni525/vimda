import { test } from 'node:test';
import assert from 'node:assert/strict';
import { allLessons } from '../src/features/curriculum/lessons.ts';
import { solutionKeys } from '../src/features/curriculum/shortest.ts';
import { ctrlLetters, keyEnabled, letterRows, symbolRows, touchLayout } from '../src/features/curriculum/touchKeys.ts';

test('both fixed layouts cover every letter and the symbol panel covers all printable punctuation', () => {
    for (const rows of Object.values(letterRows)) {
        const letters = rows.join('');
        assert.equal([...letters].sort().join(''), 'abcdefghijklmnopqrstuvwxyz');
        const keys = letters + letters.toUpperCase() + symbolRows.join('') + ' ';
        assert.equal(keys.length, 95);
        assert.equal(new Set(keys).size, 95);
        for (let i = 32; i <= 126; i++) assert.ok(keys.includes(String.fromCharCode(i)));
    }
    for (const key of ['q', '@', ':', '"']) assert.ok(keyEnabled(key, 'NORMAL'));
    for (const key of ['Q']) {
        assert.equal(keyEnabled(key, 'NORMAL'), false);
        assert.equal(keyEnabled(key, 'INSERT'), true);
    }
});

test('the mobile keypad covers both published routes and fits the available slots', () => {
    for (const lesson of allLessons) {
        const available = new Set(['<Esc>']);
        for (const mode of ['NORMAL', 'PENDING', 'INSERT', 'VISUAL', 'VISUAL LINE', 'VISUAL BLOCK', 'SEARCH', 'COMMAND'] as const) {
            const { main, compact } = touchLayout(lesson, mode);
            const keys = main;
            assert.equal(new Set(keys).size, keys.length, lesson.id);
            if (!compact) {
                assert.ok(main.length + Number(main.includes('Backspace')) <= 13, lesson.id);
                if (mode === 'INSERT' || mode === 'SEARCH' || mode === 'COMMAND') assert.deepEqual(main.slice(-3), [' ', 'Backspace', 'Enter']);
                if (mode === 'NORMAL') assert.ok(!keys.some(key => ['Q'].includes(key)));
            }
            const letters = letterRows.abc.join('');
            const expanded = [...letters, ...letters.toUpperCase(), ...symbolRows.join(''), ' ', ...ctrlLetters.map(letter => 'Ctrl+' + letter), 'Enter'];
            for (const key of [...main, ...expanded.filter(key => keyEnabled(key, mode))]) available.add(key.startsWith('Ctrl+') ? '<C-' + key.slice(5) + '>' : key === 'Enter' ? '<Enter>' : key);
        }
        const { reference, shortest } = solutionKeys(lesson);
        for (const key of [...reference, ...shortest]) assert.ok(available.has(key), lesson.id + ' ' + key);
    }
});
