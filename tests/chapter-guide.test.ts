import { test } from 'node:test';
import assert from 'node:assert/strict';
import { chapters, lessons } from '../src/features/curriculum/lessons.ts';
import { chapterPreview, nextChapterId } from '../src/features/curriculum/chapterGuide.ts';
import { readSeenChapters } from '../src/features/settings/preferences.ts';

test('only first visits to tutorial chapters have a preview', () => {
    for (const [first, second] of chapters) {
        const preview = chapterPreview('tutorial', first, {}, []);
        assert.ok(preview?.message);
        assert.equal(Boolean(preview.recap), first.chapterId > 1);
        assert.equal(chapterPreview('practice', first, {}, []), undefined);
        assert.equal(chapterPreview('tutorial', first, {}, [first.chapterId]), undefined);
        const progress = { [first.id]: { revision: first.revision, completed: true, hintsUsed: false } };
        assert.equal(chapterPreview('tutorial', second, progress, []), undefined);
    }
});

test('chapter transitions exclude practice, ordinary steps and the final lesson', () => {
    assert.deepEqual(lessons.map((lesson, i) => nextChapterId('tutorial', lesson, lessons[i + 1])).filter(Boolean),
        [2,3,4,5,6,7,8,9,10,11]);
    assert.equal(nextChapterId('practice', lessons[1], lessons[2]), undefined);
});

test('chapter history tolerates unreadable or malformed data', () => {
    assert.deepEqual(readSeenChapters({ getItem: () => '[2,"3",null,4]' }), [2,4]);
    assert.deepEqual(readSeenChapters({ getItem: () => '{' }), []);
    assert.deepEqual(readSeenChapters({ getItem: () => { throw new Error('blocked'); } }), []);
});
