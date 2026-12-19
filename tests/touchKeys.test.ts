import { test } from 'node:test';
import assert from 'node:assert/strict';
import { allLessons } from '../src/features/curriculum/lessons.ts';
import { solutionKeys } from '../src/features/curriculum/shortest.ts';
import { touchLayout } from '../src/features/curriculum/touchKeys.ts';

test('the mobile keypad covers both published routes and fits the available slots', () => {
    for (const lesson of allLessons) {
        const available = new Set(['<Esc>']);
        for (const mode of ['NORMAL', 'PENDING', 'INSERT', 'VISUAL', 'VISUAL LINE', 'SEARCH'] as const) {
            const { main, extra } = touchLayout(lesson, mode);
            const keys = [...main, ...extra];
            assert.equal(new Set(keys).size, keys.length, lesson.id);
            if (extra.length) {
                assert.ok(main.length + Number(main.includes('Backspace')) <= 13, lesson.id);
                if (mode === 'INSERT' || mode === 'SEARCH') assert.deepEqual(main.slice(-3), [' ', 'Backspace', 'Enter']);
                if (mode === 'NORMAL') assert.ok(!keys.some(key => ['q', 'Q', ':'].includes(key)));
            }
            for (const key of keys) available.add(key === 'Ctrl+r' ? '<C-r>' : key === 'Enter' ? '<Enter>' : key);
        }
        const { reference, shortest } = solutionKeys(lesson);
        for (const key of [...reference, ...shortest]) assert.ok(available.has(key), lesson.id + ' ' + key);
    }
});
