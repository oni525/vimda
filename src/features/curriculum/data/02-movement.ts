import type { Lesson } from '../types.ts';

export const chapter02: Lesson[] = [
  {
    "id": "vim.move-horizontal",
    "revision": 1,
    "order": 3,
    "chapterId": 2,
    "chapter": "カーソルを動かす",
    "title": "左右へ移動",
    "kind": "guided",
    "prerequisites": [
      "vim.insert-review"
    ],
    "objectives": "左右へ移動",
    "introducedCommands": [
      "l",
      "h"
    ],
    "initialState": {
      "text": "a.b.c",
      "cursor": 2,
      "mode": "NORMAL",
      "selection": null
    },
    "checkpoints": [
      {
        "text": "a.b.c",
        "cursor": 4,
        "mode": "NORMAL",
        "label": "右端の c へ移動",
        "guidance": {"tip": "b から `l` を2回押そう。", "keys": "ll"}
      },
      {
        "text": "a.b.c",
        "cursor": 0,
        "mode": "NORMAL",
        "label": "左端の a へ移動",
        "guidance": {"tip": "c から `h` を4回押そう。", "keys": "hhhh"}
      }
    ],
    "completion": {
      "requiredCommands": [
        "l",
        "h"
      ]
    },
    "intro": "`l`（小文字のエル）で右へ、`h` で左へ動くよ。右端の c に着いたら、左端の a に戻ろう。",
    "hints": [
      "まずは右端の c を目指そう。",
      "最初の位置から `l` を2回、そのあと `h` を4回押そう。",
      "llhhhh"
    ],
    "feedback": "右端の c と左端の a、両方に着いたね。",
    "referenceSolutions": [
      "llhhhh"
    ],
    "scoringPolicy": "practice"
  },
  {
    "id": "vim.move-vertical",
    "revision": 1,
    "order": 4,
    "chapterId": 2,
    "chapter": "カーソルを動かす",
    "title": "上下へ移動",
    "kind": "guided",
    "prerequisites": [
      "vim.move-horizontal"
    ],
    "objectives": "上下へ移動",
    "introducedCommands": [
      "j",
      "k"
    ],
    "initialState": {
      "text": "A\nB\nC",
      "cursor": 0,
      "mode": "NORMAL",
      "selection": null
    },
    "checkpoints": [
      {
        "text": "A\nB\nC",
        "cursor": 4,
        "mode": "NORMAL",
        "label": "C の行へ移動",
        "guidance": {"tip": "A から `j` を2回押そう。", "keys": "jj"}
      },
      {
        "text": "A\nB\nC",
        "cursor": 0,
        "mode": "NORMAL",
        "label": "A の行へ移動",
        "guidance": {"tip": "C から `k` を2回押そう。", "keys": "kk"}
      }
    ],
    "completion": {
      "requiredCommands": [
        "j",
        "k"
      ]
    },
    "intro": "`j` で下へ、`k` で上へ動くよ。C の行まで下りてから、A の行に戻ろう。",
    "hints": [
      "まずは一番下の C を目指そう。",
      "A から `j` を2回、そのあと `k` を2回押そう。",
      "jjkk"
    ],
    "feedback": "一番下の行まで進んで、元の行に戻れたね。",
    "referenceSolutions": [
      "jjkk"
    ],
    "scoringPolicy": "practice"
  },
  {
    "id": "vim.move-tour",
    "revision": 1,
    "order": 5,
    "chapterId": 2,
    "chapter": "カーソルを動かす",
    "title": "目印を巡る",
    "kind": "review",
    "prerequisites": [
      "vim.move-vertical"
    ],
    "objectives": "目印を巡る",
    "introducedCommands": [],
    "initialState": {
      "text": "abc\ndef\nghi",
      "cursor": 0,
      "mode": "NORMAL",
      "selection": null
    },
    "checkpoints": [
      {
        "text": "abc\ndef\nghi",
        "cursor": 10,
        "mode": "NORMAL",
        "label": "右下の i へ移動",
        "guidance": {"tip": "`j` で下へ2行、`l` で右へ2文字進んでみよう。", "keys": "jjll"}
      },
      {
        "text": "abc\ndef\nghi",
        "cursor": 5,
        "mode": "NORMAL",
        "label": "真ん中の e へ移動",
        "guidance": {"tip": "右下から `k` で上へ、`h` で左へ1つずつ進もう。", "keys": "kh"}
      }
    ],
    "completion": {
      "requiredCommands": []
    },
    "intro": "右下の i に着いたら、真ん中の e に移動しよう。どんな道順でもいいよ。",
    "hints": [
      "右下まで、縦と横に2つずつ進もう。",
      "上下は `j` と `k`、左右は `h` と `l` で動けるよ。",
      "jjllkh"
    ],
    "feedback": "2つの目印を順番に回れたね。",
    "referenceSolutions": [
      "jjllkh"
    ],
    "scoringPolicy": "practice"
  },
  {
    "id": "vim.move-insert",
    "revision": 2,
    "order": 6,
    "chapterId": 2,
    "chapter": "カーソルを動かす",
    "title": "移動して入力",
    "kind": "review",
    "prerequisites": [
      "vim.move-tour"
    ],
    "objectives": "移動して入力",
    "introducedCommands": [],
    "initialState": {
      "text": "red\nble",
      "cursor": 0,
      "mode": "NORMAL",
      "selection": null
    },
    "checkpoints": [
      {
        "text": "red\nblue",
        "mode": "NORMAL",
        "label": "2行目を blue にする"
      }
    ],
    "completion": {
      "requiredCommands": []
    },
    "intro": "2行目に1文字足して blue にしよう。どこで入力を始めればいいかな？",
    "hints": [
      "l と e の間に u が入るよ。",
      "`j` で下へ、`l` で e まで進もう。`i` で u を入力して、`Esc` で終わりだよ。",
      "jlliu<Esc>"
    ],
    "feedback": "1行目はそのまま、2行目を直せたね。",
    "referenceSolutions": [
      "jlliu<Esc>"
    ],
    "scoringPolicy": "practice"
  }
];
