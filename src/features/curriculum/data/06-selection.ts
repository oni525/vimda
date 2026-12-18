import type { Lesson } from '../types.ts';

export const chapter06: Lesson[] = [
  {
    "id": "vim.select-characters",
    "revision": 1,
    "order": 22,
    "chapterId": 6,
    "chapter": "選択して操作する",
    "title": "文字の範囲を選ぶ",
    "kind": "guided",
    "prerequisites": [
      "vim.append-review"
    ],
    "objectives": "文字の範囲を選ぶ",
    "introducedCommands": [
      "v"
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
        "label": "red の3文字を選択",
        "guidance": {"tip": "`v` で選び始めたら、`l` で d まで進もう。", "keys": "vll"}
      },
      {
        "text": "red blue",
        "selection": null,
        "mode": "NORMAL",
        "label": "選択を解除",
        "guidance": {"tip": "`Esc` で文字を残したまま選択を解除しよう。", "keys": "<Esc>"}
      }
    ],
    "completion": {
      "requiredCommands": [
        "v",
        "Esc"
      ]
    },
    "intro": "`v` で文字の選択を始めよう。red 全体を選んだら `Esc` で解除してね。",
    "hints": [
      "選択を始めた位置の文字も含まれるよ。",
      "`v` のあとに `l` を2回押すと3文字選べるよ。",
      "vll<Esc>"
    ],
    "feedback": "選択中は VISUAL、解除すると NORMAL に戻るよ。",
    "referenceSolutions": [
      "vll<Esc>"
    ],
    "scoringPolicy": "practice"
  },
  {
    "id": "vim.delete-selection",
    "revision": 1,
    "order": 23,
    "chapterId": 6,
    "chapter": "選択して操作する",
    "title": "選んだ文字を消す",
    "kind": "guided",
    "prerequisites": [
      "vim.select-characters"
    ],
    "objectives": "選んだ文字を消す",
    "introducedCommands": [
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
        "label": "XX だけを消す"
      }
    ],
    "completion": {
      "requiredCommands": [
        "v",
        "d"
      ]
    },
    "intro": "余分な XX を選んで `d` で消そう。",
    "hints": [
      "次の空白は残そう。",
      "`v` で1つ目の X を選び、`l` で次の X まで広げたら `d` を押そう。",
      "vld"
    ],
    "feedback": "選んだ2文字だけを消せたね。",
    "referenceSolutions": [
      "vld"
    ],
    "scoringPolicy": "practice"
  },
  {
    "id": "vim.change-selection",
    "revision": 1,
    "order": 24,
    "chapterId": 6,
    "chapter": "選択して操作する",
    "title": "選んだ文字を書き換える",
    "kind": "guided",
    "prerequisites": [
      "vim.delete-selection"
    ],
    "objectives": "選んだ文字を書き換える",
    "introducedCommands": [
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
        "label": "red を big に書き換える"
      }
    ],
    "completion": {
      "requiredCommands": [
        "v",
        "c"
      ]
    },
    "intro": "red を選んで `c` を押そう。選んだ文字が消えて、すぐに入力できるよ。",
    "hints": [
      "fox の前の空白は残そう。",
      "`v` で選び始めて d まで移動しよう。`c` で変更を始め、big を入力して `Esc` だよ。",
      "vllcbig<Esc>"
    ],
    "feedback": "選んだ部分を別の言葉に変えられたね。",
    "referenceSolutions": [
      "vllcbig<Esc>"
    ],
    "scoringPolicy": "practice"
  },
  {
    "id": "vim.yank-characters",
    "revision": 1,
    "order": 25,
    "chapterId": 6,
    "chapter": "選択して操作する",
    "title": "文字をコピーする",
    "kind": "guided",
    "prerequisites": [
      "vim.change-selection"
    ],
    "objectives": "文字をコピーする",
    "introducedCommands": [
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
        "label": "コロンの後ろにも go を置く"
      }
    ],
    "completion": {
      "requiredCommands": [
        "v",
        "y",
        "p"
      ]
    },
    "intro": "go を選んで `y` でコピーしよう。コロンまで移動したら、`p` でその後ろに貼り付けられるよ。",
    "hints": [
      "コピーするのは最初の2文字だけだよ。",
      "`v` と `l` で go を選び、`y` でコピー。`$` で行末へ進み、`p` を押そう。",
      "vly$p"
    ],
    "feedback": "コロンの前と後ろに go が並んだね。",
    "referenceSolutions": [
      "vly$p"
    ],
    "scoringPolicy": "practice"
  },
  {
    "id": "vim.review-character-selection",
    "revision": 2,
    "order": 26,
    "chapterId": 6,
    "chapter": "選択して操作する",
    "title": "余分な文字と足りない文字",
    "kind": "review",
    "prerequisites": [
      "vim.yank-characters"
    ],
    "objectives": "余分な文字と足りない文字",
    "introducedCommands": [],
    "initialState": {
      "text": "XX red:",
      "cursor": 0,
      "mode": "NORMAL",
      "selection": null
    },
    "checkpoints": [
      {
        "text": "red:red",
        "mode": "NORMAL",
        "label": "コロンの両側を red にする"
      }
    ],
    "completion": {
      "requiredCommands": []
    },
    "intro": "コロンの左右を同じ言葉にしよう。今ある red をもう一度使えるかな？",
    "hints": [
      "先頭の XX と空白を消したら、red を右にも置こう。",
      "`v` で範囲を選び、消すときは `d`、コピーするときは `y`。行末で `p` を押そう。",
      "vlldvlly$p"
    ],
    "feedback": "コロンの両側が red でそろったね。",
    "referenceSolutions": [
      "vlldvlly$p"
    ],
    "scoringPolicy": "practice"
  },
  {
    "id": "vim.move-line",
    "revision": 1,
    "order": 27,
    "chapterId": 6,
    "chapter": "選択して操作する",
    "title": "行を移動する",
    "kind": "guided",
    "prerequisites": [
      "vim.review-character-selection"
    ],
    "objectives": "行を移動する",
    "introducedCommands": [
      "V"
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
        "label": "A の行を B の下に移す"
      }
    ],
    "completion": {
      "requiredCommands": [
        "V",
        "d",
        "p"
      ]
    },
    "intro": "大文字の `V` で A の行を丸ごと選び、`d` で切り取ろう。`p` で今の行の下に貼れるよ。",
    "hints": [
      "A を切り取ると B が先頭に繰り上がるよ。",
      "`V` と `d` で A の行を切り取ったら、移動せずに `p` を押そう。",
      "Vdp"
    ],
    "feedback": "行を切り取ったときは、`p` で下の行に貼れるね。",
    "referenceSolutions": [
      "Vdp"
    ],
    "scoringPolicy": "practice"
  },
  {
    "id": "vim.put-before",
    "revision": 1,
    "order": 28,
    "chapterId": 6,
    "chapter": "選択して操作する",
    "title": "上に貼り付ける",
    "kind": "guided",
    "prerequisites": [
      "vim.move-line"
    ],
    "objectives": "上に貼り付ける",
    "introducedCommands": [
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
        "label": "red の上にも blue の行を置く"
      }
    ],
    "completion": {
      "requiredCommands": [
        "V",
        "y",
        "P"
      ]
    },
    "intro": "blue の行をコピーして、red の行に移動しよう。大文字の `P` でその上に貼れるよ。",
    "hints": [
      "一番下の blue は残そう。",
      "`V` と `y` で行をコピーして、`k` で上に移ろう。そこで `P` を押すよ。",
      "VykP"
    ],
    "feedback": "行を貼るときは、`p` で下、`P` で上に置けるね。",
    "referenceSolutions": [
      "VykP"
    ],
    "scoringPolicy": "practice"
  },
  {
    "id": "vim.selection-review",
    "revision": 2,
    "order": 29,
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
      "text": "one\nthree\ntwo\nfour",
      "cursor": 0,
      "mode": "NORMAL",
      "selection": null
    },
    "checkpoints": [
      {
        "text": "one\ntwo\nthree\nfour",
        "mode": "NORMAL",
        "label": "4行を順番に並べる"
      }
    ],
    "completion": {
      "requiredCommands": []
    },
    "intro": "one から four まで、順番に並べよう。どの行を動かす？",
    "hints": [
      "真ん中の2行を入れ替えよう。",
      "`V` と `d` で行を切り取って、`p` で下、`P` で上に貼れるよ。",
      "jVdp"
    ],
    "feedback": "4行が順番に並んだね！",
    "referenceSolutions": [
      "jVdp"
    ],
    "scoringPolicy": "practice"
  }
];
