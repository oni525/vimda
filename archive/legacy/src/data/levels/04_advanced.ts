import type { Level } from './types';

export const advancedLevels: Level[] = [
    {
        id: 9,
        title: 'カウント指定のコマンド',
        description: "コマンドの前に数字をつけることで、そのコマンドを複数回繰り返すことができます。",
        startText: "Keep this line.\nDelete this line 1.\nDelete this line 2.\nDelete this line 3.\nKeep this line.",
        targetText: "Keep this line.\nKeep this line.",
        hints: [
            "数字 + コマンド: コマンドを数字の回数だけ繰り返す",
            "例) '3dd': 3行まとめて削除"
        ],
        goal: "不要な3行を一度のコマンドでまとめて削除しよう。",
        par: 4,
        dialogue: {
            start: "同じコマンドを何度も叩くのは疲れるよね。コマンドの前に数字を打てば、その回数だけ繰り返してくれるよ！",
            success: "圧倒的効率！Vimの真の力を見たね！",
            tips: {
                '3': "3回繰り返す準備だね...",
                'd': "まとめて消し去れ！"
            }
        },
        introDialogue: [
            "もし100行消したい時、'dd' を100回叩く？",
            "Vimなら、コマンドの前に数字をつけるだけでいいんだ。",
            "'3dd' と打てば、今いる行から3行を一気に消してくれるよ。",
            "数字＋コマンド、この組み合わせを覚えれば最強だよ！"
        ]
    },
    {
        id: 10,
        title: '行の挿入',
        description: "'o' または 'O' を使って、現在行の上下に新しい行を追加し、インサートモードに入ります。",
        startText: "Line 1\nLine 3",
        targetText: "Line 1\nLine 2\nLine 3",
        hints: [
            "'o': 現在の行の下に新しい行を追加して入力モードへ",
            "'O': 現在の行のの上に新しい行を追加して入力モードへ"
        ],
        goal: "間に 'Line 2' という行を挿入しよう。",
        par: 10, // o, L, i, n, e, space, 2, Esc
        dialogue: {
            start: "行と行の間にテキストを入れたい？ 'o' を押せば、改行してすぐに入力できるよ！",
            success: "スムーズな行追加だね！'O' (大文字) なら上に追加できるから覚えておいてね。",
            tips: {
                'o': "下に新しい行が開いたね！",
                'O': "上に新しい行が開いた！"
            }
        },
        introDialogue: [
            "コードを書いていて、今の行の「下」に新しい行を作りたいことって多いよね。",
            "わざわざ行末まで移動して Enter を押す必要はないんだ。",
            "'o' を押すだけで、下に空行を作ってすぐに入力モードになれるよ！"
        ]
    },
    {
        id: 11,
        title: '行頭・行末からの入力',
        description: "'I' または 'A' を使って、一瞬で行の先頭や末尾に移動し、インサートモードに入ります。",
        startText: "console.log('Hello'",
        targetText: "// console.log('Hello');",
        hints: [
            "'I' (大文字のi): 行の先頭に移動して入力モードへ",
            "'A' (大文字のa): 行の末尾に移動して入力モードへ"
        ],
        goal: "行頭に '// ' を付け、行末に ');' を追加しよう。",
        par: 10, // I, /, /, space, Esc, A, ), ;, Esc
        dialogue: {
            start: "行頭の編集は 'I'、行末の編集は 'A' だ！わざわざ移動してから 'i' や 'a' を押す手間が省けるよ。",
            success: "完璧！これでどんな行の編集も爆速になるね。",
            tips: {
                'I': "行頭にワープして入力開始！",
                'A': "行末にワープして入力開始！"
            }
        },
        introDialogue: [
            "行の最後にセミコロンを付け忘れたり、行の先頭をコメントアウトしたり...",
            "そういう作業には 'I' (行頭挿入) と 'A' (行末追加) が便利だよ。",
            "移動と入力開始を1回のキー操作でやってくれる魔法のショートカットさ！"
        ]
    }
];
