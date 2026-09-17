import type { Level } from './types';

export const expertLevels: Level[] = [
    {
        id: 13,
        title: '1文字だけの修正',
        description: "'r' (Replace) を使うと、わざわざインサートモードに入らなくても1文字だけを即座に修正できます。",
        startText: "cnst message = 'Hello Wurld';",
        targetText: "const message = 'Hello World';",
        hints: [
            "'r' + 文字: カーソル位置の1文字を指定した文字に置き換える",
            "例) 'ro': カーソル下の文字を 'o' に変える"
        ],
        goal: "2箇所のスペルミスを 'r' を使って直そう。",
        par: 6,
        dialogue: {
            start: "少しの修正ならインサートモードは不要だよ。'r' を押してから文字を打つだけでパッと置き換えられるんだ！",
            success: "スマートな修正だね！これでタイポも怖くない！",
            tips: {
                'r': "置換モード発動！直したい文字を入力してね。"
            }
        },
        introDialogue: [
            "ちょっとしたタイポを直すために、いちいち 'i' でインサートモードに入ったり消したりしてないかい？",
            "Vimなら 'r' を押してから文字を打つだけで、",
            "カーソル位置の1文字だけをサクッと書き換えられるんだ！"
        ]
    },
    {
        id: 14,
        title: '単語を一瞬で書き換える',
        description: "'ciw' (Change Inner Word) を使うと、単語のどこにカーソルがあっても、その単語全体を一瞬で消してインサートモードに入ります。",
        startText: "let apple_count = 5;\nconsole.log(apple_count);",
        targetText: "let orange_count = 5;\nconsole.log(orange_count);",
        hints: [
            "'ciw': カーソルがある単語全体を削除してインサートモードへ",
            "'diw': カーソルがある単語全体を削除（インサートモードにはならない）"
        ],
        goal: "2つの 'apple_count' を 'orange_count' に書き換えよう。",
        par: 30, // Includes typing "orange_count"
        dialogue: {
            start: "単語の真ん中にカーソルを置いて 'ciw' を叩いてみて！一気に消えてすぐ入力できるから気持ちいいよ！",
            success: "テキストオブジェクトを使いこなしてるね！これがVimの真の力さ！",
            tips: {
                'c': "変更 (Change) コマンドの開始だ...",
                'i': "Inner...",
                'w': "Word！単語を丸ごと書き換えよう！"
            }
        },
        introDialogue: [
            "ここからVimの真骨頂、「テキストオブジェクト」の登場だ！",
            "単語を消すとき、わざわざ単語の端まで移動してない？",
            "単語の真ん中にカーソルがある状態で 'ciw' を叩いてみて。",
            "単語全体が一瞬で消えて、すぐに入力できる状態になるよ！"
        ]
    },
    {
        id: 15,
        title: '行の結合',
        description: "'J' (大文字) を使うと、下の行を現在の行の末尾に引っ張り上げて結合できます。",
        startText: "const message =\n'This is a '\n+ 'long message.';",
        targetText: "const message = 'This is a ' + 'long message.';",
        hints: [
            "'J' (Shift + j): 下の行を現在の行の末尾に結合し、間にスペースを1つ入れる"
        ],
        goal: "複数行に分かれたコードを 'J' を使って1行にまとめよう。",
        par: 4,
        dialogue: {
            start: "改行を消して繋げたい時は大文字の 'J' を押すんだ。下の行がピタッとくっついてくるよ！",
            success: "ナイス結合！コードがスッキリしたね！",
            tips: {
                'J': "行がくっついた！"
            }
        },
        introDialogue: [
            "コードを書いていて、改行を消して1行にまとめたい時ってあるよね。",
            "そんな時は大文字の 'J' だ！",
            "下の行を磁石みたいに自分の行にくっつけてくれるよ。"
        ]
    }
];
