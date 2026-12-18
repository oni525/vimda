import { chapters, type CourseId } from './lessons.ts';
import type { Progress } from './engine.ts';
import type { Lesson } from './types.ts';

type Preview = { keys: string[]; recap?: string; message: string };
export const previews: Record<number, Preview> = {
    1: {
        keys: ['i', 'Esc'],
        message: '最初は文字の入力です。2つのキーで、入力の始め方と終わり方を覚えましょう！',
    },
    2: {
        keys: ['h', 'j', 'k', 'l'],
        recap: '文字の入力ができました！',
        message: '次は、矢印キーを使わずにカーソルを動かしてみましょう！',
    },
    3: {
        keys: ['x', 'u'],
        recap: '上下左右に動けるようになったね！',
        message: '次は文字を消したり、元に戻したりしてみよう。',
    },
    4: {
        keys: ['w', 'b', '$'],
        recap: '間違えた文字を直せたね！',
        message: '次は単語の先頭や行の端まで一気に移動しよう。',
    },
    5: {
        keys: ['a', 'A', 'o'],
        recap: '単語や行の端までひと押しで移動できたね！',
        message: '次は行の末尾や新しい行に書き足してみよう。',
    },
    6: {
        keys: ['v', 'y', 'p'],
        recap: '好きな場所に書き足せるようになったね！',
        message: '次は範囲を選んで、別の場所にコピーしよう。',
    },
    7: {
        keys: ['d', 'w'],
        recap: '範囲を選んで編集できたね！',
        message: '今度は範囲を選ばずに、次の単語まで消してみよう。',
    },
    8: {
        keys: ['c', 'i', 'w'],
        recap: '移動と編集を組み合わせられたね！',
        message: '次は単語の途中から、その単語を丸ごと書き換えよう。',
    },
    9: {
        keys: ['/', 'c', 'a', 't', 'Enter'],
        recap: '単語やかっこの中身を書き換えられたね！',
        message: '次は直したい言葉を検索して、そこへ移動しよう。',
    },
    10: {
        keys: ['.'],
        recap: '探していた言葉に移動できたね！',
        message: '次は行を整えたり、同じ変更を繰り返したりしよう。',
    },
    11: {
        keys: ['old', '→', 'new'],
        recap: '同じ変更をひと押しで繰り返せたね！',
        message: 'いよいよ最終章。覚えた操作を組み合わせてみよう！',
    },
};

export function chapterPreview(course: CourseId, lesson: Lesson, progress: Progress, seen: number[]) {
    const id = lesson.chapterId;
    if (course !== 'tutorial' || seen.includes(id) || !previews[id]) return;
    if (chapters[id - 1].some(item => progress[item.id]?.completed)) return;
    return previews[id];
}

export function nextChapterId(course: CourseId, lesson: Lesson, next?: Lesson) {
    if (course === 'tutorial' && next && next.chapterId !== lesson.chapterId) return next.chapterId;
}
