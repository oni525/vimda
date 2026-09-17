import type { Lesson } from '../types.ts';

export const chapter06: Lesson[] = [
  {
    "id": "vim.select-characters",
    "revision": 1,
    "order": 21,
    "chapterId": 6,
    "chapter": "選択して操作する",
    "title": "文字の範囲を選ぶ",
    "kind": "guided",
    "prerequisites": [
      "vim.append-review"
    ],
    "objectives": "文字の範囲を選ぶ",
    "introducedCommands": [
      "v",
      "Esc"
    ],
    "initialState": {
      "text": "red blue",
      "cursor": 0,
      "mode": "NORMAL",
      "selection": null
    },
    "checkpoints": [
      {
        "text": "red blue",
        "selection": {
          "from": 0,
          "to": 3
        },
        "mode": "VISUAL",
        "label": "redの3文字を選択"
      },
      {
        "text": "red blue",
        "selection": null,
        "mode": "NORMAL",
        "label": "Escで選択を解除"
      }
    ],
    "completion": {
      "requiredCommands": [
        "v",
        "Esc"
      ]
    },
    "intro": "vで文字選択を始めよう。red全体を選んでからEscで解除しよう。",
    "hints": [
      "redの3文字を選択",
      "選択は両端の文字を含む。lを2回で3文字。",
      "vll<Esc>"
    ],
    "feedback": "文字の範囲を選んで、Normalに戻れたね。",
    "referenceSolutions": [
      "vll<Esc>"
    ],
    "scoringPolicy": "practice"
  },
  {
    "id": "vim.delete-selection",
    "revision": 1,
    "order": 22,
    "chapterId": 6,
    "chapter": "選択して操作する",
    "title": "選んだ文字を消す",
    "kind": "guided",
    "prerequisites": [
      "vim.select-characters"
    ],
    "objectives": "選んだ文字を消す",
    "introducedCommands": [
      "v",
      "d"
    ],
    "initialState": {
      "text": "redXX blue",
      "cursor": 3,
      "mode": "NORMAL",
      "selection": null
    },
    "checkpoints": [
      {
        "text": "red blue",
        "mode": "NORMAL",
        "label": "目標の文章にして、Normalに戻る"
      }
    ],
    "completion": {
      "requiredCommands": [
        "v",
        "d"
      ]
    },
    "intro": "余分なXXを選んでdで消そう。",
    "hints": [
      "目標の文章にして、Normalに戻る",
      "v → l → d。選択後のdはすぐに実行される。",
      "vld"
    ],
    "feedback": "選んだ文字だけを削除できたね。",
    "referenceSolutions": [
      "vld"
    ],
    "scoringPolicy": "practice"
  },
  {
    "id": "vim.change-selection",
    "revision": 1,
    "order": 23,
    "chapterId": 6,
    "chapter": "選択して操作する",
    "title": "選んだ文字を書き換える",
    "kind": "guided",
    "prerequisites": [
      "vim.delete-selection"
    ],
    "objectives": "選んだ文字を書き換える",
    "introducedCommands": [
      "v",
      "c"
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
        "v",
        "c"
      ]
    },
    "intro": "redを選んでc。選択部分を消して、そのまま新しい文字を入力できるよ。",
    "hints": [
      "目標の文章にして、Normalに戻る",
      "vllで3文字を選び、cで書き換えを始める。",
      "vllcbig<Esc>"
    ],
    "feedback": "選んだ範囲を新しい言葉に置き換えられたね。",
    "referenceSolutions": [
      "vllcbig<Esc>"
    ],
    "scoringPolicy": "practice"
  },
  {
    "id": "vim.yank-characters",
    "revision": 1,
    "order": 24,
    "chapterId": 6,
    "chapter": "選択して操作する",
    "title": "文字をコピーする",
    "kind": "guided",
    "prerequisites": [
      "vim.change-selection"
    ],
    "objectives": "文字をコピーする",
    "introducedCommands": [
      "v",
      "y",
      "p"
    ],
    "initialState": {
      "text": "go:",
      "cursor": 0,
      "mode": "NORMAL",
      "selection": null
    },
    "checkpoints": [
      {
        "text": "go:go",
        "mode": "NORMAL",
        "label": "目標の文章にして、Normalに戻る"
      }
    ],
    "completion": {
      "requiredCommands": [
        "v",
        "y",
        "p"
      ]
    },
    "intro": "goを選んでyでコピー。末尾のコロンの後ろにpで貼り付けよう。",
    "hints": [
      "目標の文章にして、Normalに戻る",
      "Vimの中のコピーだよ。OSのクリップボードとは別に扱う。",
      "vly$p"
    ],
    "feedback": "文字をコピーして、必要な場所に貼り付けられたね。",
    "referenceSolutions": [
      "vly$p"
    ],
    "scoringPolicy": "practice"
  },
  {
    "id": "vim.yank-line",
    "revision": 1,
    "order": 25,
    "chapterId": 6,
    "chapter": "選択して操作する",
    "title": "行を選んで複製",
    "kind": "guided",
    "prerequisites": [
      "vim.yank-characters"
    ],
    "objectives": "行を選んで複製",
    "introducedCommands": [
      "V",
      "y",
      "p"
    ],
    "initialState": {
      "text": "red\nblue",
      "cursor": 0,
      "mode": "NORMAL",
      "selection": null
    },
    "checkpoints": [
      {
        "text": "red\nred\nblue",
        "mode": "NORMAL",
        "label": "目標の文章にして、Normalに戻る"
      }
    ],
    "completion": {
      "requiredCommands": [
        "V",
        "y",
        "p"
      ]
    },
    "intro": "Vで行全体を選ぼう。yでコピーしてpで下に貼り付けよう。",
    "hints": [
      "目標の文章にして、Normalに戻る",
      "文字のコピーと違い、行のコピーは下の行に貼り付く。",
      "Vyp"
    ],
    "feedback": "一行をまとめてコピーできたね。",
    "referenceSolutions": [
      "Vyp"
    ],
    "scoringPolicy": "practice"
  },
  {
    "id": "vim.move-line",
    "revision": 1,
    "order": 26,
    "chapterId": 6,
    "chapter": "選択して操作する",
    "title": "行を移動する",
    "kind": "guided",
    "prerequisites": [
      "vim.yank-line"
    ],
    "objectives": "行を移動する",
    "introducedCommands": [
      "V",
      "d",
      "p"
    ],
    "initialState": {
      "text": "A\nB\nC",
      "cursor": 0,
      "mode": "NORMAL",
      "selection": null
    },
    "checkpoints": [
      {
        "text": "B\nA\nC",
        "mode": "NORMAL",
        "label": "目標の文章にして、Normalに戻る"
      }
    ],
    "completion": {
      "requiredCommands": [
        "V",
        "d",
        "p"
      ]
    },
    "intro": "Aの行を選んでdで切り取り、Bの下へpで移動しよう。",
    "hints": [
      "目標の文章にして、Normalに戻る",
      "削除した行をpで貼り付けられる。間に別の削除はしない。",
      "Vdp"
    ],
    "feedback": "一行を切り取って移動できたね。",
    "referenceSolutions": [
      "Vdp"
    ],
    "scoringPolicy": "practice"
  },
  {
    "id": "vim.put-before",
    "revision": 1,
    "order": 27,
    "chapterId": 6,
    "chapter": "選択して操作する",
    "title": "前に貼り付ける",
    "kind": "guided",
    "prerequisites": [
      "vim.move-line"
    ],
    "objectives": "前に貼り付ける",
    "introducedCommands": [
      "V",
      "y",
      "P"
    ],
    "initialState": {
      "text": "red\nblue",
      "cursor": 4,
      "mode": "NORMAL",
      "selection": null
    },
    "checkpoints": [
      {
        "text": "blue\nred\nblue",
        "mode": "NORMAL",
        "label": "目標の文章にして、Normalに戻る"
      }
    ],
    "completion": {
      "requiredCommands": [
        "V",
        "y",
        "P"
      ]
    },
    "intro": "blueをコピーして、redの上に置こう。Pは行を現在行の上に貼り付けるよ。",
    "hints": [
      "目標の文章にして、Normalに戻る",
      "V → y → k → P。",
      "VykP"
    ],
    "feedback": "行の前にコピーを貼り付けられたね。",
    "referenceSolutions": [
      "VykP"
    ],
    "scoringPolicy": "practice"
  },
  {
    "id": "vim.selection-review",
    "revision": 1,
    "order": 28,
    "chapterId": 6,
    "chapter": "選択して操作する",
    "title": "自分で並べ替える",
    "kind": "review",
    "prerequisites": [
      "vim.put-before"
    ],
    "objectives": "自分で並べ替える",
    "introducedCommands": [],
    "initialState": {
      "text": "one\nthree\ntwo",
      "cursor": 4,
      "mode": "NORMAL",
      "selection": null
    },
    "checkpoints": [
      {
        "text": "one\ntwo\nthree",
        "mode": "NORMAL",
        "label": "目標の文章にして、Normalに戻る"
      }
    ],
    "completion": {
      "requiredCommands": []
    },
    "intro": "順番をone、two、threeに直そう。",
    "hints": [
      "目標の文章にして、Normalに戻る",
      "threeの行を切り取り、twoの下へ。",
      "Vdp"
    ],
    "feedback": "行を並べ替えて、メモを整理できたね。",
    "referenceSolutions": [
      "Vdp"
    ],
    "scoringPolicy": "practice"
  }
];
