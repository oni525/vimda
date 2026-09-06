import type { Level } from './types';

export const exerciseLevels: Level[] = [
    {
        id: 4,
        title: '演習1：基礎の反復',
        description: '基本の移動、単語移動、コピー＆ペーストを組み合わせてコードを修正します。',
        startText: "Duplicate the good line.\nDelete this useless line.\nDelete this one too.",
        targetText: "Duplicate the good line.\nDuplicate the good line.",
        hints: [
            "【演習問題】ヒントはありません。",
            "・行をコピー＆ペーストするには？",
            "・不要な行を削除するには？"
        ],
        goal: "最初の行を複製し、不要な下の2行を削除しよう。",
        par: 6,
        dialogue: {
            start: "ここまで基礎を学んできたね！今回は僕からのヒントはなし。君の力だけでクリアしてみて！",
            success: "素晴らしい！基本操作はもうバッチリだね。",
            tips: {}
        },
        introDialogue: [
            "移動、削除、そしてコピー＆ペースト...",
            "Vimの最も基本的な動きを学んだね。",
            "ここらで一つ、実力テストといこうか！",
            "今回はヒントなしの演習だ。習った技術をフル活用してクリアを目指してね！"
        ]
    },
    {
        id: 8,
        title: '演習2：高速移動と置換',
        description: '行頭・行末への移動、文字検索ジャンプ、単語置換を駆使してコードを修正します。',
        startText: "    Clean up spaces.    \nFind and delete the Z character.\nThis is a BAD word.",
        targetText: "Clean up spaces.\nFind and delete the  character.\nThis is a good word.",
        hints: [
            "【演習問題】ヒントはありません。",
            "・行頭や行末に一気に移動するには？",
            "・「Z」へジャンプして消すには？",
            "・「BAD」を「good」に素早く書き換えるには？"
        ],
        goal: "不要なスペースと文字を消し、単語を書き換えよう。",
        par: 18,
        dialogue: {
            start: "中級編の集大成だ！行内の高速移動と置換を使いこなせるかな？",
            success: "お見事！！完璧にマスターしているね。君はもう立派なVimmerだ！",
            tips: {}
        },
        introDialogue: [
            "行頭・行末へのワープ、文字へのジャンプ、そして置換...",
            "カーソル移動が劇的に速くなったはずだ。",
            "これらのテクニックを流れるように使って、コードを綺麗にしてね！"
        ]
    },
    {
        id: 12,
        title: '演習3：高度な編集',
        description: 'カウント指定、行の挿入、行頭・行末の編集を活用してコードを完成させます。',
        startText: "function greet() {\n  return 'Hello'\nremove 1\nremove 2",
        targetText: "// greeting function\nfunction greet() {\n  return 'Hello';\n}",
        hints: [
            "【演習問題】ヒントはありません。",
            "・一番上の行に新しい行を追加してコメントを書くには？",
            "・行末にセミコロンを追加するには？",
            "・不要な2行を消して、代わりに '}' を入れるには？"
        ],
        goal: "コメントを追加し、構文を修正して、不要な行を削除しよう。",
        par: 34,
        dialogue: {
            start: "上級編の演習だ！今回は 'O' や 'A'、そしてカウント指定を組み合わせてみてね。",
            success: "ブラボー！！流れるようなキー捌きだったよ。もうVimの操作に迷いはないね！",
            tips: {}
        },
        introDialogue: [
            "さて、新しい魔法をいくつか覚えたね。",
            "行の挿入（o, O）、行端の入力（I, A）、そしてカウント指定。",
            "これらを組み合わせて、壊れたコードブロックを一気に直してみよう！",
            "もちろん、ヒントなしの真剣勝負だよ！"
        ]
    },
    {
        id: 16,
        title: '演習4：テキスト編集の達人',
        description: "'r', 'ciw', 'J' などのテクニックを駆使してテキストを整形します。",
        startText: "impoxt {\n  useState,\n  useEffect\n} from 'reect';",
        targetText: "import { useState, useEffect } from 'react';",
        hints: [
            "【演習問題】ヒントはありません。",
            "・タイポを1文字だけ直すには？",
            "・単語を丸ごと書き換えるには？",
            "・複数行を1行にまとめるには？"
        ],
        goal: "タイポを直し、複数行のインポート文を1行に美しくまとめよう。",
        par: 25,
        dialogue: {
            start: "今回はヒントなしの実戦テストだよ！これまでに学んだすべての魔法を思い出してね。",
            success: "素晴らしい！君はもう立派なVimエキスパートだ！",
            tips: {}
        },
        introDialogue: [
            "さあ、今回もヒントなしの演習問題だ！",
            "1文字置換、単語の書き換え、そして行の結合...",
            "学んだばかりのすべての魔法を駆使して、",
            "見栄えの悪いコードを美しく整形してくれ！"
        ]
    }
];
