import type { Lesson } from '../types.ts';

export const chapter07: Lesson[] = [
  {
    "id": "vim.delete-motion",
    "revision": 1,
    "order": 29,
    "chapterId": 7,
    "chapter": "操作を組み合わせる",
    "title": "削除と移動を組み合わせる",
    "kind": "guided",
    "prerequisites": [
      "vim.selection-review"
    ],
    "objectives": "削除と移動を組み合わせる",
    "introducedCommands": [
      "dw"
    ],
    "initialState": {
      "text": "red blue",
      "cursor": 0,
      "mode": "NORMAL",
      "selection": null
    },
    "checkpoints": [
      {
        "text": "blue",
        "mode": "NORMAL",
        "label": "目標の文章にして、Normalに戻る"
      }
    ],
    "completion": {
      "requiredCommands": [
        "dw"
      ]
    },
    "intro": "`d` は削除の操作。続けて `w` を押すと、次の単語の先頭までを削除するよ。",
    "hints": [
      "目標の文章にして、Normalに戻る",
      "`d` を押しただけでは実行待ちの状態だよ。続けて `w` を押すと範囲が決まって削除される。やめたいときは `Esc` を押そう。",
      "dw"
    ],
    "feedback": "削除と単語移動を組み合わせて、空白ごと消せたね。",
    "referenceSolutions": [
      "dw"
    ],
    "scoringPolicy": "practice"
  },
  {
    "id": "vim.change-motion",
    "revision": 1,
    "order": 30,
    "chapterId": 7,
    "chapter": "操作を組み合わせる",
    "title": "末尾まで変更する",
    "kind": "guided",
    "prerequisites": [
      "vim.delete-motion"
    ],
    "objectives": "末尾まで変更する",
    "introducedCommands": [
      "ce"
    ],
    "initialState": {
      "text": "red fox",
      "cursor": 0,
      "mode": "NORMAL",
      "selection": null
    },
    "checkpoints": [
      {
        "text": "big fox",
        "mode": "NORMAL",
        "label": "目標の文章にして、Normalに戻る"
      }
    ],
    "completion": {
      "requiredCommands": [
        "ce"
      ]
    },
    "intro": "`c` と `e` を押すと、今いる位置から単語の末尾までを消して入力を始められるよ。",
    "hints": [
      "目標の文章にして、Normalに戻る",
      "`c` は変更、`e` は単語の末尾までを指すよ。`c`、`e` のあとbigを入力して `Esc` で戻ろう。",
      "cebig<Esc>"
    ],
    "feedback": "単語の末尾までを消して、新しい言葉に書き換えられたね。",
    "referenceSolutions": [
      "cebig<Esc>"
    ],
    "scoringPolicy": "practice"
  },
  {
    "id": "vim.line-operators",
    "revision": 1,
    "order": 31,
    "chapterId": 7,
    "chapter": "操作を組み合わせる",
    "title": "一行を操作する",
    "kind": "guided",
    "prerequisites": [
      "vim.change-motion"
    ],
    "objectives": "一行を操作する",
    "introducedCommands": [
      "dd",
      "yy",
      "p"
    ],
    "initialState": {
      "text": "A\nX\nB",
      "cursor": 2,
      "mode": "NORMAL",
      "selection": null
    },
    "checkpoints": [
      {
        "text": "A\nB",
        "mode": "NORMAL",
        "label": "Xの行を消して2行にする",
        "guidance": {"tip": "Xの行で `d` を2回押して、行ごと削除しよう。", "keys": "dd"}
      },
      {
        "text": "A\nB\nB",
        "mode": "NORMAL",
        "label": "Bの行を複製して3行にする",
        "guidance": {"tip": "今いるBの行で `y` を2回押してコピーし、`p` で下に貼り付けよう。", "keys": "yyp"}
      }
    ],
    "completion": {
      "requiredCommands": [
        "dd",
        "yy",
        "p"
      ]
    },
    "intro": "`d` を2回押してXの行を削除しよう。次に `y` を2回押してBの行をコピーし、`p` で複製しよう。",
    "hints": [
      "Xの行を消して2行にする",
      "同じ操作キーを2回続けて押すと、今いる1行全体が対象になるよ。",
      "ddyyp"
    ],
    "feedback": "削除・コピー・貼り付けを行単位で使えたね。",
    "referenceSolutions": [
      "ddyyp"
    ],
    "scoringPolicy": "practice"
  },
  {
    "id": "vim.change-line",
    "revision": 1,
    "order": 32,
    "chapterId": 7,
    "chapter": "操作を組み合わせる",
    "title": "一行を書き換える",
    "kind": "guided",
    "prerequisites": [
      "vim.line-operators"
    ],
    "objectives": "一行を書き換える",
    "introducedCommands": [
      "cc"
    ],
    "initialState": {
      "text": "old text",
      "cursor": 4,
      "mode": "NORMAL",
      "selection": null
    },
    "checkpoints": [
      {
        "text": "new text",
        "mode": "NORMAL",
        "label": "目標の文章にして、Normalに戻る"
      }
    ],
    "completion": {
      "requiredCommands": [
        "cc"
      ]
    },
    "intro": "`c` を2回押して、今いる行の内容を丸ごと書き換えよう。",
    "hints": [
      "目標の文章にして、Normalに戻る",
      "カーソルが行の途中にあっても、`c` を2回押せばその行全体を消して入力を始められるよ。",
      "ccnew text<Esc>"
    ],
    "feedback": "今いる行の内容をまとめて書き換えられたね。",
    "referenceSolutions": [
      "ccnew text<Esc>"
    ],
    "scoringPolicy": "practice"
  },
  {
    "id": "vim.counts",
    "revision": 1,
    "order": 33,
    "chapterId": 7,
    "chapter": "操作を組み合わせる",
    "title": "回数を付ける",
    "kind": "guided",
    "prerequisites": [
      "vim.change-line"
    ],
    "objectives": "回数を付ける",
    "introducedCommands": [
      "countMove",
      "countDelete"
    ],
    "initialState": {
      "text": "A\nX\nY\nB",
      "cursor": 0,
      "mode": "NORMAL",
      "selection": null
    },
    "checkpoints": [
      {
        "text": "A\nX\nY\nB",
        "cursor": 4,
        "mode": "NORMAL",
        "label": "3行目・1文字目へ移動",
        "guidance": {"tip": "数字を先に押してから `j` を押すと、その行数だけ下へ移動できるよ。", "keys": "2j"}
      },
      {
        "text": "A\nB",
        "mode": "NORMAL",
        "label": "XとYを消して2行にする",
        "guidance": {"tip": "`k` でXの行に戻り、`2`、`d`、`d` でXとYをまとめて削除しよう。", "keys": "k2dd"}
      }
    ],
    "completion": {
      "requiredCommands": [
        "countMove",
        "countDelete"
      ]
    },
    "intro": "`2`、`j` の順に押して2行下へ移動し、`k` でXへ戻ろう。`2`、`d`、`d` の順に押すと2行をまとめて削除できるよ。",
    "hints": [
      "3行目・1文字目へ移動",
      "数字は次の操作の回数だよ。移動にも削除にも付けられる。",
      "2jk2dd"
    ],
    "feedback": "回数を指定して、複数行の移動と削除をまとめられたね。",
    "referenceSolutions": [
      "2jk2dd"
    ],
    "scoringPolicy": "practice"
  },
  {
    "id": "vim.operators-review",
    "revision": 1,
    "order": 34,
    "chapterId": 7,
    "chapter": "操作を組み合わせる",
    "title": "組み合わせて修正",
    "kind": "review",
    "prerequisites": [
      "vim.counts"
    ],
    "objectives": "組み合わせて修正",
    "introducedCommands": [],
    "initialState": {
      "text": "red fox\nunused",
      "cursor": 0,
      "mode": "NORMAL",
      "selection": null
    },
    "checkpoints": [
      {
        "text": "big fox",
        "mode": "NORMAL",
        "label": "目標の文章にして、Normalに戻る"
      }
    ],
    "completion": {
      "requiredCommands": []
    },
    "intro": "先頭の単語を書き換え、不要な2行目を消そう。",
    "hints": [
      "目標の文章にして、Normalに戻る",
      "1行目の単語は変更と移動の組み合わせで書き換え、2行目は1行削除で消してみよう。",
      "cebig<Esc>jdd"
    ],
    "feedback": "単語の書き換えと行の削除を組み合わせて直せたね。",
    "referenceSolutions": [
      "cebig<Esc>jdd"
    ],
    "scoringPolicy": "practice"
  }
];
