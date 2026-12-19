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
        "guidance": {"tip": "b から `l` を2回押します。", "keys": "ll"}
      },
      {
        "text": "a.b.c",
        "cursor": 0,
        "mode": "NORMAL",
        "label": "左端の a へ移動",
        "guidance": {"tip": "c から `h` を4回押します。", "keys": "hhhh"}
      }
    ],
    "completion": {
      "requiredCommands": [
        "l",
        "h"
      ]
    },
    "intro": "`l`（小文字のエル）で右、`h` で左に動きます。右端の c まで進み、左端の a に戻ってください！",
    "hints": [
      "まずは右端の c まで進みます。",
      "b から `l` を2回、c から `h` を4回押します。",
      "llhhhh"
    ],
    "feedback": "左右に動くキーは、キーボードでも `h` が左、`l` が右です！",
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
        "guidance": {"tip": "A から `j` を2回押します。", "keys": "jj"}
      },
      {
        "text": "A\nB\nC",
        "cursor": 0,
        "mode": "NORMAL",
        "label": "A の行へ移動",
        "guidance": {"tip": "C から `k` を2回押します。", "keys": "kk"}
      }
    ],
    "completion": {
      "requiredCommands": [
        "j",
        "k"
      ]
    },
    "intro": "`j` で下、`k` で上に動きます。C の行まで下りて、A の行に戻りましょう！",
    "hints": [
      "C は A の2行下です。",
      "`j` を2回、次に `k` を2回押します。",
      "jjkk"
    ],
    "feedback": "A の行に戻りました！",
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
        "guidance": {"tip": "`j` で下へ2行、`l` で右へ2文字進みます。", "keys": "jjll"}
      },
      {
        "text": "abc\ndef\nghi",
        "cursor": 5,
        "mode": "NORMAL",
        "label": "真ん中の e へ移動",
        "guidance": {"tip": "右下から `k` で上へ、`h` で左へ1つずつ進みます。", "keys": "kh"}
      }
    ],
    "completion": {
      "requiredCommands": []
    },
    "intro": "右下の i を通って、真ん中の e に移動してください！",
    "hints": [
      "右下までは縦に2つ、横に2つです。",
      "上下の移動は `j` と `k`、左右は `h` と `l` です。",
      "jjllkh"
    ],
    "feedback": "i から e までは、上からでも左からでも2打鍵です！",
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
    "intro": "2行目に1文字足して blue にしましょう！",
    "hints": [
      "l と e の間に u を入れます。",
      "`j` で下へ、`l` で e まで進みます。`i` で u を入れたら `Esc` を押します。",
      "jlliu<Esc>"
    ],
    "feedback": "`i` で入力した文字は、カーソルの左に入ります。",
    "referenceSolutions": [
      "jlliu<Esc>"
    ],
    "scoringPolicy": "practice"
  }
];
