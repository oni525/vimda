import { test } from 'node:test';
import assert from 'node:assert/strict';
import { dailyStars, dailyIndex, dailyLessons, dailyUrl, japanDate } from '../src/features/curriculum/daily.ts';
import { createCurriculum, nextStage, reduceCurriculum, resumePoint } from '../src/features/curriculum/state.ts';
import { solutionKeys } from '../src/features/curriculum/shortest.ts';
import { courses, allLessons } from '../src/features/curriculum/lessons.ts';

test('daily schedule uses Japan midnight, keeps archives and rejects future or invalid dates', () => {
    assert.equal(japanDate(Date.parse('2026-12-19T14:59:59Z')), '2026-12-19');
    assert.equal(japanDate(Date.parse('2026-12-19T15:00:00Z')), '2026-12-20');
    assert.ok(dailyLessons.length >= 32);
    assert.deepEqual(dailyLessons.slice(18, 25).map(l => dailyStars(l.date).split('★').length - 1), [1, 2, 2, 3, 3, 4, 5]);
    assert.equal(new Set(allLessons.map(l => l.id)).size, allLessons.length);
    for (const [i, lesson] of dailyLessons.entries()) {
        assert.equal(lesson.date, new Date(Date.UTC(2026, 11, 3 + i)).toISOString().slice(0, 10));
        assert.equal(dailyIndex(lesson.date, '2026-12-02'), -1);
        assert.equal(dailyIndex(lesson.date, lesson.date), i);
        if (i < 14) {
            assert.ok(lesson.initialState.text.split('\n').length <= 5);
            assert.ok(solutionKeys(lesson).shortest.length <= 15);
        } else if (i < 16) {
            assert.equal(lesson.par, [11, 4][i - 14]);
            assert.equal(solutionKeys(lesson).shortest.length, [10, 3][i - 14]);
        } else if (lesson.date === '2026-12-28') {
            assert.equal(lesson.par, 4); // The punctuation is a single word.
        } else if (lesson.date === '2027-01-01' || lesson.date === '2027-01-03') {
            // The introductory route repeats a row edit. The alternative handles all five rows.
            assert.equal(lesson.par, lesson.date === '2027-01-01' ? 19 : 29);
            assert.ok(solutionKeys(lesson).shortest.length <= 15);
        } else assert.ok(lesson.par && lesson.par >= 5 && lesson.par <= 15);
    }
    assert.equal(dailyIndex('2026-12-28', '2026-12-27'), -1);
    assert.equal(dailyIndex(null, '2026-12-19'), -1);
    assert.equal(dailyUrl('https://example.com/vim/', dailyLessons[0].date), 'https://example.com/vim/?daily=2026-12-03');
});

test('daily progress is isolated from course bookmarks and cannot advance into tomorrow', () => {
    const normal = reduceCurriculum(createCurriculum({}, 'advanced'), { type: 'select', index: 7 });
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
    assert.equal(courses[back.course], courses.advanced);
});

test('the year change keeps both the basic route and the three-key discovery', () => {
    const day = dailyLessons[dailyIndex('2026-12-30', '2026-12-30')];
    const { reference, shortest } = solutionKeys(day);
    assert.equal(reference.join(''), 'f6r7$.');
    assert.deepEqual(shortest, ['<C-a>', '$', '<C-a>']);
});
