import { test } from 'node:test';
import assert from 'node:assert/strict';
import { dailyStars, dailyIndex, dailyLessons, dailyUrl, japanDate } from '../src/features/curriculum/daily.ts';
import { createCurriculum, nextStage, reduceCurriculum, resumePoint } from '../src/features/curriculum/state.ts';
import { courses, allLessons } from '../src/features/curriculum/lessons.ts';

test('daily schedule uses Japan midnight, keeps archives and rejects future or invalid dates', () => {
    assert.equal(japanDate(Date.parse('2026-12-19T14:59:59Z')), '2026-12-19');
    assert.equal(japanDate(Date.parse('2026-12-19T15:00:00Z')), '2026-12-20');
    assert.ok(dailyLessons.length >= 9);
    assert.deepEqual(dailyLessons.slice(2, 9).map(l => dailyStars(l.date).split('★').length - 1), [1, 2, 2, 3, 3, 4, 5]);
    assert.equal(new Set(allLessons.map(l => l.id)).size, allLessons.length);
    for (const [i, lesson] of dailyLessons.entries()) {
        assert.equal(lesson.date, new Date(Date.UTC(2026, 11, 19 + i)).toISOString().slice(0, 10));
        assert.equal(dailyIndex(lesson.date, '2026-12-18'), -1);
        assert.equal(dailyIndex(lesson.date, lesson.date), i);
        assert.ok(lesson.par && lesson.par >= 5 && lesson.par <= 15);
    }
    assert.equal(dailyIndex('2026-12-28', '2026-12-27'), -1);
    assert.equal(dailyIndex(null, '2026-12-19'), -1);
    assert.equal(dailyUrl('https://example.com/vim/', dailyLessons[0].date), 'https://example.com/vim/?daily=2026-12-19');
});

test('daily progress is isolated from course bookmarks and cannot advance into tomorrow', () => {
    const normal = reduceCurriculum(createCurriculum({}, 'practice'), { type: 'select', index: 7 });
    const before = resumePoint(normal);
    const today = dailyLessons[0].date;
    const state = reduceCurriculum(normal, { type: 'daily', date: today, today });
    assert.equal(state.course, 'daily');
    assert.equal(nextStage(state), undefined);
    assert.equal(reduceCurriculum(state, { type: 'select', index: 1 }), state);
    assert.equal(reduceCurriculum(state, { type: 'daily', today, date: dailyLessons[1].date }), state);
    const cleared = reduceCurriculum(state, { type: 'observe', event: {
        ...dailyLessons[0].initialState, text: dailyLessons[0].checkpoints[0].text!, commands: [], keys: ['x'], externalInput: false,
    } });
    assert.equal(cleared.progress[dailyLessons[0].id].best, 1);
    assert.deepEqual(resumePoint(cleared), before);
    const back = reduceCurriculum(cleared, { type: 'switchCourse', course: cleared.returnCourse });
    assert.equal(back.index, 7);
    assert.equal(courses[back.course], courses.practice);
});
