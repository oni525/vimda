import type { Exercise } from '../curriculum/practice/exercise.ts';

import { newYearWeek as week } from '../curriculum/practice/newYearWeek.ts';

// Preserve playtest IDs and original ratings independently of publication dates.
export const newYear: (Exercise & { stars: number })[] = [
    { ...week[0], id: 'A', stars: 1 },
    { ...week[1], id: 'B', stars: 2 },
    {
        id: 'C', stars: 2, title: 'カウントダウン', label: '3、2、1 の順に並べる',
        start: '1 second\n2 seconds\n3 seconds', goal: '3 seconds\n2 seconds\n1 second',
        task: '残り3秒から数えましょう！', clue: '先に 1 を一番下に移すと、残りは2行です。',
        hint: '`dd` で切り取り、`G` で最終行に移って `p` を押します。',
        takeaway: '隣り合う2行は、上の行で `ddp` を押すと入れ替わります。', keys: 'ddGpggddp',
    },
    { ...week[2], id: 'D', stars: 2 },
    { ...week[3], id: 'E', stars: 3 },
    {
        id: 'F', stars: 3, title: '初日の出ツアー', label: '行き先を出発時刻の右に並べる',
        start: '05:40\npier\nhill\n06:10\nbeach', goal: '05:40 pier hill\n06:10 beach',
        task: '最初の便は港と丘に寄ります！', clue: '行をつなぐと空白が1つ入ります。',
        hint: '最初の3行をつなぐには、`J` の前に行数を付けます。',
        takeaway: '`3J` は今の行を含む3行をつなぎます。', keys: '3JjJ',
    },
    { ...week[4], id: 'G', stars: 4 },
    {
        id: 'H', stars: 4, title: '回数券の残り', label: '月曜の9枚から毎日1枚ずつ減らす',
        start: 'Mon 10\nTue 10\nWed 10\nThu 10\nFri 10', goal: 'Mon 9\nTue 8\nWed 7\nThu 6\nFri 5',
        task: '月曜から毎日1枚ずつ使います！', clue: '上から順に 1、2、3…と引く量が増えます。',
        hint: '`V` と `G` で全行を選んでから `g` を押します。',
        takeaway: '行を選んで `g`、`<C-x>` と押すと、下の行ほど1つ多く引けます。', keys: 'VGg<C-x>',
    },
    { ...week[5], id: 'I', stars: 5 },
    { ...week[6], id: 'J', stars: 5 },
];
