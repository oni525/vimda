import { advancedChapters, advancedLessons } from './advanced.ts';
import { dailyLessons } from './daily.ts';
import type { Lesson } from './types.ts';
import { chapter01 } from './data/01-input.ts';
import { chapter02 } from './data/02-movement.ts';
import { chapter03 } from './data/03-correction.ts';
import { chapter04 } from './data/04-word-motion.ts';
import { chapter05 } from './data/05-insertion.ts';
import { chapter06 } from './data/06-selection.ts';
import { chapter07 } from './data/07-operators.ts';
import { chapter08 } from './data/08-text-objects.ts';
import { chapter09 } from './data/09-search.ts';
import { chapter10 } from './data/10-formatting.ts';
import { chapter11 } from './data/11-golf.ts';
import { everyday } from './practice/everyday.ts';
import { competitive } from './practice/competitive.ts';

export const chapters = [
    chapter01, chapter02, chapter03, chapter04, chapter05, chapter06,
    chapter07, chapter08, chapter09, chapter10, chapter11,
];

export const lessons: Lesson[] = chapters.flat();

// Golf is optional. The last required stage of each chapter is its challenge.
export const chapterChallenges = chapters.map(chapter => chapter.filter(item => item.kind !== 'golf').at(-1)!);
export const tutorialFinale = chapterChallenges.at(-1)!;

const practiceLessons = [...everyday, ...competitive];

export const tutorialLevel = (chapter: number) => chapter <= 5 ? '初級編' : '中級編';

export const courses = {
    tutorial: { title: 'チュートリアル', prefix: 'L', chapters, lessons },
    advanced: { title: '上級編', prefix: 'A', chapters: advancedChapters, lessons: advancedLessons },
    daily: { title: 'デイリーチャレンジ', prefix: 'D', chapters: [dailyLessons], lessons: dailyLessons },
    practice: { title: 'チャレンジ', prefix: 'P', chapters: [everyday, competitive], lessons: practiceLessons },
};

export type CourseId = keyof typeof courses;
export const standardLessons = [...lessons, ...practiceLessons, ...dailyLessons];
export const allLessons = [...standardLessons, ...advancedLessons];

export function stageNumber(course: CourseId, lesson: Lesson): string {
    if (course === 'daily') return dailyLessons[lesson.order - 1].date.slice(5).replace('-', '/');
    const prefix = course === 'practice' && lesson.chapterId === 1 ? 'E' : courses[course].prefix;
    return `${prefix}${String(lesson.order).padStart(2, '0')}`;
}
