import type { Level } from './types';

export const basicLevels: Level[] = [
    {
        id: 1,
        title: '基本の移動',
        description: 'h, j, k, l を使ってカーソルを移動させます。',
        startText: "The quick brown fox jumps over the lazy dog.\n\nREMOVE THIS LINE\n\nKeep this line.",
        targetText: 'The quick brown fox jumps over the lazy dog.\n\nKeep this line.',
        hints: [
            "'h': 左, 'j': 下, 'k': 上, 'l': 右",
            "'x': カーソル位置の文字を削除",
            "'dd': 現在の行を削除"
        ],
        goal: '余分な行と空白を削除しよう。',
        par: 15,
        dialogue: {
            start: "やあ！僕はVimmy。まずは基本から始めよう。'h', 'j', 'k', 'l' を使って移動してみて！",
            success: "よくできたね！その調子だよ！",
            tips: {
                'h': "その通り！'h' で左に移動するよ。",
                'j': "いいね！'j' で下に移動だ。",
                'k': "'k' で上に移動！",
                'l': "バッチリ！'l' で右に移動するよ。"
            }
        },
        introDialogue: [
            "やあ！Vim Golf道場へようこそ。",
            "僕はVimmy、君がVimマスターになるための案内役だよ。",
            "まずは最も基本となる「移動」から始めよう。",
            "Vimでは、カーソルの移動に 'h', 'j', 'k', 'l' を使うんだ。",
            "それと 'dd' で1行を削除できるよ。",
            "さっそく試してみようか？"
        ]
    },
    {
        id: 2,
        title: '単語ごとの移動',
        description: "'w', 'e', 'b' を使って単語単位で移動します。",
        startText: "Fix the  typos in this  sentence.",
        targetText: 'Fix the typos in this sentence.',
        hints: [
            "'w': 次の単語の先頭に移動",
            "'e': 現在の単語の末尾に移動",
            "'b': 前の単語の先頭に移動"
        ],
        goal: '余分なスペースを削除しよう。',
        par: 10,
        dialogue: {
            start: "1文字ずつの移動は遅いよね。単語単位の移動でスピードアップしよう！",
            success: "速いね！もうプロのような動きだよ。",
            tips: {
                'w': "'w' は次の単語の先頭にジャンプするよ。",
                'e': "'e' は単語の末尾にジャンプするよ。",
                'b': "'b' は前の単語の先頭に戻るよ。"
            }
        },
        introDialogue: [
            "1文字ずつの移動もいいけど...",
            "真のマスターは単語単位で移動するんだ！",
            "'w' で前にジャンプ、'b' で後ろにジャンプできるよ。",
            "ずっと速くなるはず。試してみて！"
        ]
    },
    {
        id: 3,
        title: 'コピー＆ペースト',
        description: 'テキストをヤンク（コピー）してプット（ペースト）します。',
        startText: "Duplicate this line.",
        targetText: "Duplicate this line.\nDuplicate this line.",
        hints: [
            "'yy': 現在の行をヤンク（コピー）",
            "'p': カーソルの後ろにプット（ペースト）"
        ],
        goal: "行を複製しよう。",
        par: 3,
        dialogue: {
            start: "コピー＆ペーストの時間だ。Vimではコピーを「ヤンク」('y')、ペーストを「プット」('p')と呼ぶよ。",
            success: "複製の達人だね！'yy' と 'p' は親友みたいなものさ。",
            tips: {
                "yy": "ヤンクしたね！行をコピーしたよ。",
                "p": "プット！テキストをペーストしたよ。"
            }
        },
        introDialogue: [
            "同じものがもっと必要な時もあるよね。",
            "Vimでは、コピーを「ヤンク」('y')、ペーストを「プット」('p')と呼ぶんだ。",
            "'yy' で行全体をコピーして、'p' でペーストしてみよう。",
            "さあ、複製を作ってみよう！"
        ]
    }
];
