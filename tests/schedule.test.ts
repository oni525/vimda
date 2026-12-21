import { test } from 'node:test';
import assert from 'node:assert/strict';
import { firstGap, weekDates } from '../src/features/tester/schedule.ts';

test('週の境界は月曜日。日曜日からも年をまたいで同じ7日を表示する', () => {
    const week = ['2026-12-28','2026-12-29','2026-12-30','2026-12-31','2027-01-01','2027-01-02','2027-01-03'];
    for (const date of week) assert.deepEqual(weekDates(date), week);
});

test('今日を含めて途中の空き日を優先する', () => {
    const dates = new Set(['2028-02-28','2028-03-01']);
    assert.equal(firstGap('2028-02-28', dates), '2028-02-29');
    assert.equal(firstGap('2028-02-27', dates), '2028-02-27');
});
