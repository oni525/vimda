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
        "label": "redの3文字を選択",
        "guidance": {"tip": "文字選択を始め、右へ2文字動いてred全体を選ぼう。", "keys": "vll"}
      },
      {
        "text": "red blue",
        "selection": null,
        "mode": "NORMAL",
        "label": "`Esc` で選択を解除",
        "guidance": {"tip": "選択した文字を残して、選択だけ解除しよう。", "keys": "<Esc>"}
      }
    ],
    "completion": {
      "requiredCommands": [
        "v",
        "Esc"
      ]
    },
    "intro": "`v` で文字単位の選択（Visualモード）を始めよう。red全体を選んでから `Esc` で解除しよう。",
    "hints": [
      "redの3文字を選択",
      "選択には開始位置とカーソル位置の両端が含まれるよ。`v` のあと `l` を2回押すと3文字選べる。",
      "vll<Esc>"
    ],
    "feedback": "文字の範囲を選んでから、Normalに戻れたね。",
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
    "intro": "余分なXXを選んで `d` で消そう。",
    "hints": [
      "目標の文章にして、Normalに戻る",
      "`v` → `l` → `d`。選択中に `d` を押すと、選んだ範囲がすぐ消えてNormalに戻るよ。",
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
    "intro": "redを選んで `c` を押そう。選んだ文字を消して、そのまま新しい文字を入力できるよ。",
    "hints": [
      "目標の文章にして、Normalに戻る",
      "`v`、`l`、`l` の順に押して3文字を選び、`c` で書き換えを始めよう。",
      "vllcbig<Esc>"
    ],
    "feedback": "選んだ範囲を消して、新しい言葉に置き換えられたね。",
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
    "intro": "goを選んで `y` でコピーしよう。そのあと末尾のコロンの後ろに `p` で貼り付けよう。",
    "hints": [
      "目標の文章にして、Normalに戻る",
      "`v` と `l` でgoを選んで `y` でコピーし、`$` でコロンへ移動してから `p` で後ろに貼り付けよう。",
      "vly$p"
    ],
    "feedback": "選んだ文字をコピーして、コロンの後ろに貼り付けられたね。",
    "referenceSolutions": [
      "vly$p"
    ],
    "scoringPolicy": "practice"
  },
  {
    "id": "vim.review-character-selection",
    "revision": 1,
    "order": 25,
    "chapterId": 6,
    "chapter": "選択して操作する",
    "title": "文字の範囲を整理する",
    "kind": "review",
    "prerequisites": [
      "vim.yank-characters"
    ],
    "objectives": "文字の範囲ごとに、削除・変更・コピーを使い分ける",
    "introducedCommands": [],
    "initialState": {
      "text": "XX red:",
      "cursor": 0,
      "mode": "NORMAL",
      "selection": null
    },
    "checkpoints": [
      {
        "text": "blue:blue",
        "mode": "NORMAL",
        "label": "余分な文字を消し、blue:blueにする"
      }
    ],
    "completion": {
      "requiredCommands": []
    },
    "intro": "XXと後ろの空白を消し、redをblueに変えて、コロンの後ろにもblueを置こう。",
    "hints": [
      "余分な文字を消し、blue:blueにする",
      "範囲を選んだあと、消すなら `d`、書き換えるなら `c`、コピーするなら `y` を使えるよ。",
      "v2ldv2lcblue<Esc>0v3ly$p"
    ],
    "feedback": "削除・書き換え・コピーを組み合わせて、目標の形に整理できたね。",
    "referenceSolutions": [
      "v2ldv2lcblue<Esc>0v3ly$p"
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
      "vim.review-character-selection"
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
    "intro": "大文字の `V` でAの行全体を選び、`d` で切り取ろう。`p` を押すと、今いる行の下に貼り付けられるよ。",
    "hints": [
      "目標の文章にして、Normalに戻る",
      "`V` と `d` でAの行を切り取ると、Bの行が上に繰り上がるよ。そのまま `p` を押せばBの下に貼り付けられる。",
      "Vdp"
    ],
    "feedback": "1行を切り取って、別の行の下へ移動できたね。",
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
    "intro": "大文字の `V` でblueの行全体を選び、`y` でコピーしよう。redの行へ移ってから大文字の `P` を押すと、その行の上に貼り付けられるよ。",
    "hints": [
      "目標の文章にして、Normalに戻る",
      "`V` → `y` → `k` → `P`。",
      "VykP"
    ],
    "feedback": "コピーした行を、上の行のさらに前に貼り付けられたね。",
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
      "threeの行を切り取り、twoの下へ移してみよう。",
      "Vdp"
    ],
    "feedback": "行を並べ替えて、正しい順番に整理できたね。",
    "referenceSolutions": [
      "Vdp"
    ],
    "scoringPolicy": "practice"
  }
];
