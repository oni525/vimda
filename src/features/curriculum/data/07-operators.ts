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
    "intro": "dは削除の操作。続けてwを押すと、次の単語の先頭までを削除するよ。",
    "hints": [
      "目標の文章にして、Normalに戻る",
      "dだけでは待機中。wで範囲が決まる。Escで待機をやめられる。",
      "dw"
    ],
    "feedback": "削除と単語移動を組み合わせられたね。",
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
    "intro": "cとeで、今いる位置から単語末尾までを書き換えよう。",
    "hints": [
      "目標の文章にして、Normalに戻る",
      "cは変更、eは末尾まで。cwの特殊な挙動はここでは持ち込まない。",
      "cebig<Esc>"
    ],
    "feedback": "単語の末尾までを新しい言葉に変更できたね。",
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
        "label": "文章を「A\nB」にする"
      },
      {
        "text": "A\nB\nB",
        "mode": "NORMAL",
        "label": "文章を「A\nB\nB」にする"
      }
    ],
    "completion": {
      "requiredCommands": [
        "dd",
        "yy",
        "p"
      ]
    },
    "intro": "ddでXの行を削除。次にyyでBの行をコピーし、pで複製しよう。",
    "hints": [
      "文章を「A\nB」にする",
      "同じ操作キーを2回押すと一行が対象になる。各キーは順に押す。",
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
    "intro": "ccで現在行の内容を書き換えよう。",
    "hints": [
      "目標の文章にして、Normalに戻る",
      "行の途中からでも一行を変更できる。",
      "ccnew text<Esc>"
    ],
    "feedback": "一行の内容をまとめて書き換えられたね。",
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
        "label": "3行目・1文字目へ移動"
      },
      {
        "text": "A\nB",
        "mode": "NORMAL",
        "label": "文章を「A\nB」にする"
      }
    ],
    "completion": {
      "requiredCommands": [
        "countMove",
        "countDelete"
      ]
    },
    "intro": "2jで2行下へ移動し、kでXへ戻ろう。2ddで2行をまとめて削除しよう。",
    "hints": [
      "3行目・1文字目へ移動",
      "数字は次の操作の回数。移動と編集の両方に付けられる。",
      "2jk2dd"
    ],
    "feedback": "回数を付けて、移動と削除をまとめられたね。",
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
      "ceで単語末尾まで変更し、jddで次の行を消す。",
      "cebig<Esc>jdd"
    ],
    "feedback": "単語の変更と行の削除を組み合わせられたね。",
    "referenceSolutions": [
      "cebig<Esc>jdd"
    ],
    "scoringPolicy": "practice"
  }
];
