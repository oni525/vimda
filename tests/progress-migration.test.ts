import { test } from 'node:test';
import assert from 'node:assert/strict';
import { LEGACY_PROGRESS_KEY, PROGRESS_KEY, isUnlocked, readCurriculum, saveCompletion, startAttempt } from '../src/features/curriculum/engine.ts';
import { allLessons, lessons, courses } from '../src/features/curriculum/lessons.ts';
import { createCurriculum } from '../src/features/curriculum/state.ts';

// Released order before the r lesson moved ahead of the chapter review.
const oldOrder = `
    insert-first insert-review move-horizontal move-vertical move-tour move-insert
    delete-character undo redo edit-review replace-character
    word-start word-end line-boundaries word-review append append-boundaries open-below open-above append-review
    select-characters delete-selection change-selection yank-characters review-character-selection move-line put-before selection-review
    delete-motion change-motion line-operators change-line counts operators-review
    change-inner-word delete-a-word change-quotes change-parentheses
    find-character till-character search document-boundaries search-review
    indent outdent join repeat format-review edit-document edit-settings golf-repeat golf-lines
`.trim().split(/\s+/).map(id => 'vim.' + id);

function migrate(count: number) {
    const records = Object.fromEntries([...oldOrder.slice(0, count), courses.practice.lessons[0].id].map(id => [
        id, { completed: true, revision: 1, best: 7, hintsUsed: true },
    ]));
    const storage = new Map([[LEGACY_PROGRESS_KEY, JSON.stringify({ schema: 1, records })]]);
    const load = () => readCurriculum({ getItem: key => storage.get(key) ?? null }, allLessons);
    const progress = load();
    storage.set(PROGRESS_KEY, JSON.stringify({ schema: 1, records: progress }));
    assert.deepEqual(load(), progress);
    assert.equal(progress[courses.practice.lessons[0].id].best, 7);
    assert.equal(lessons.filter(lesson => progress[lesson.id]?.completed).length, count);
    return progress;
}

test('carry over unlocked stages but only keep best scores for the same task', () => {
    const progress = migrate(10);
    assert.equal(progress['vim.insert-first'].best, 7);
    assert.equal(progress['vim.insert-review'].best, undefined);
    assert.equal(progress['vim.insert-review'].hintsUsed, true);
    assert.equal(lessons[createCurriculum(progress).index].id, 'vim.replace-character');
    assert.ok(!isUnlocked(lessons.find(l => l.id === 'vim.word-start')!, progress));
});

test('returning players resume the original course without credit for new exercises', () => {
    for (const count of [11, 31, 33, 38, 40, 47, 48, 50, 51]) {
        const progress = migrate(count);
        assert.equal(lessons[createCurriculum(progress).index].id, oldOrder[count]);
        if (count === 50) {
            for (const golf of lessons.filter(l => l.kind === 'golf')) assert.ok(isUnlocked(golf, progress));
        }
    }
});

test('after clearing both old Golf lessons, resume with the 12 newly added exercises', () => {
    const progress = migrate(52);
    const pending = lessons.filter(l => progress[l.id]?.reviewAdded);
    assert.equal(pending.length, 12);
    assert.ok(pending.every(l => isUnlocked(l, progress) && !progress[l.id].completed));
    const first = pending[0];
    assert.equal(lessons[createCurriculum(progress).index], first);
    const attempt = startAttempt(first, progress);
    assert.equal(attempt.firstClear, true);
    const updated = saveCompletion(first, { ...attempt, cleared: true, keystrokes: 5 }, progress);
    assert.equal(updated[first.id].reviewAdded, undefined);
    assert.equal(lessons[createCurriculum(updated).index], pending[1]);
});
