import { chapters, type CourseId } from './lessons.ts';
import type { Progress } from './engine.ts';
import type { Lesson } from './types.ts';

type Preview = { keys: string[]; recap?: string; message: string };
export const previews: Record<number, Preview> = {
    1: {
        keys: ['i', 'Esc'],
        message: 'Vimではモードを切り替えて操作します。文字を入力するときは INSERT に切り替えましょう！',
    },
    2: {
        keys: ['h', 'j', 'k', 'l'],
        recap: '文字の入力を練習しました！',
        message: '次は矢印キーを使わずにカーソルを動かしてみましょう！',
    },
    3: {
        keys: ['x', 'u'],
        recap: '上下左右にカーソルを動かしました！',
        message: '次は文字を消したり、消した文字を元に戻したりします！',
    },
    4: {
        keys: ['w', 'b', '$'],
        recap: '文字の間違いを直しました！',
        message: '次は単語の先頭や行末まで、一気に移動してみましょう！',
    },
    5: {
        keys: ['a', 'A', 'o'],
        recap: '単語や行の端まで移動しました！',
        message: '行末に文字を足したり、新しい行を作ったりしてみましょう！',
    },
    6: {
        keys: ['v', 'y', 'p'],
        recap: '好きな位置に文字を書き足しました！',
        message: '文字を選ぶときは VISUAL です！ カーソルを動かすと、選択範囲が広がります。',
    },
    7: {
        keys: ['d', 'w'],
        recap: '範囲を選んで編集しました！',
        message: '今度は範囲を選ばずに、単語を消してみましょう！',
    },
    8: {
        keys: ['c', 'i', 'w'],
        recap: '削除や書き換えに移動の操作を組み合わせました！',
        message: '単語の途中からでも、丸ごと書き換えられます。試してみましょう！',
    },
    9: {
        keys: ['/', 'c', 'a', 't', 'Enter'],
        recap: '単語や括弧の中身を書き換えました！',
        message: '次は直したい言葉を検索して、そこまで移動しましょう！',
    },
    10: {
        keys: ['.'],
        recap: '検索で目的の言葉を見つけました！',
        message: '次は行の字下げと、同じ編集を繰り返す方法を練習します！',
    },
    11: {
        keys: ['old', '→', 'new'],
        recap: '字下げや編集の繰り返しを練習しました！',
        message: 'いよいよ最終章です！ 覚えた操作を組み合わせて解いてください！',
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
