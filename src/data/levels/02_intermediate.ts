import type { Level } from './types';

export const intermediateLevels: Level[] = [
    {
        id: 5,
        title: '行の先頭と末尾',
        description: '行頭(0, ^)や行末($)へ一瞬で移動します。',
        startText: "    Remove spaces at the start and end.    ",
        targetText: "Remove spaces at the start and end.",
        hints: [
            "'0': 行の先頭（空白含む）に移動",
            "'^': 行の最初の文字に移動",
            "'$': 行の末尾に移動"
        ],
        goal: '行頭と行末の不要なスペースを削除しよう。',
        par: 12,
        dialogue: {
            start: "行の端から端まで 'l' や 'h' で移動してない？ '$' で行末、'0' で行頭に一瞬でワープできるよ！",
            success: "素晴らしい！これで長い行も怖くないね。",
            tips: {
                '$': "シュワッチ！行末にワープしたね。",
                '0': "行頭にピタッと移動！",
                '^': "文字の始まりに移動したね、通な使い方だ！"
            }
        },
        introDialogue: [
            "長い行を編集する時、ずっと 'l' を押しっぱなしにするのはクールじゃないよね。",
            "'$' を押せば行の末尾に、'0' を押せば行の先頭に一瞬で飛べるんだ。",
            "これを使って、両端の余分なスペースを素早く掃除してみて！"
        ]
    },
    {
        id: 6,
        title: '行内の高速ジャンプ',
        description: "'f' や 't' を使って、行内の特定の文字へ一気に移動します。",
        startText: "I want to delete the X character.",
        targetText: "I want to delete the  character.",
        hints: [
            "'f' + 文字: その文字の上に移動 (find)",
            "'t' + 文字: その文字の直前に移動 (till)",
            "';': 次の同じ文字へ移動"
        ],
        goal: "'X' を見つけて削除しよう。",
        par: 3,
        dialogue: {
            start: "特定の文字を狙い撃ちしたい時は 'f' (find) の出番だ！「fX」と打てば 'X' までひとっ飛びさ。",
            success: "スナイパーみたいだね！命中率100%！",
            tips: {
                'f': "ターゲットを狙って...！",
                't': "ターゲットの直前で寸止め！"
            }
        },
        introDialogue: [
            "同じ行の中にある特定の文字まで移動したい時、どうする？",
            "'w' で単語ジャンプするのもいいけど、もっと早い方法があるんだ。",
            "'f' の後に探したい文字を打てば、そこへ直接ジャンプできるよ。",
            "例えば 'fX' で、大文字のXの場所に一気に移動だ！"
        ]
    },
    {
        id: 7,
        title: '単語の素早い置換',
        description: "'cw' (change word) を使って、単語を削除しつつすぐに文字を入力します。",
        startText: "Vim is very hard to learn.",
        targetText: "Vim is very easy to learn.",
        hints: [
            "'cw': カーソル位置から単語の末尾まで削除し、インサートモードに入る",
            "入力後は 'Esc' でノーマルモードに戻るのを忘れずに！"
        ],
        goal: "'hard' を 'easy' に書き換えよう。",
        par: 10,
        dialogue: {
            start: "単語を消して書き直す時、'dw' の後に 'i' を押してない？ 'cw' (change word) なら一発でできるよ！",
            success: "完璧！'c' (change) コマンドは 'd' (delete) と同じ感覚で使えるから超便利なんだ。",
            tips: {
                'c': "変更(change)の準備完了！",
                'w': "単語を消して入力モードになったね。"
            }
        },
        introDialogue: [
            "単語を別の単語に書き換えたい時、よくあるよね。",
            "そんな時は 'cw' (Change Word) が魔法のコマンドだよ。",
            "単語を消すと同時にインサートモードに入ってくれるんだ。",
            "これを使えば、修正作業が格段に早くなるよ！試してみて。"
        ]
    }
];
