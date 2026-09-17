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
        "label": "1行目・5文字目へ移動"
      },
      {
        "text": "a.b.c",
        "cursor": 0,
        "mode": "NORMAL",
        "label": "1行目・1文字目へ移動"
      }
    ],
    "completion": {
      "requiredCommands": [
        "l",
        "h"
      ]
    },
    "intro": "lは右、hは左。まず右端のcへ、そのあと左端のaへ戻ろう。",
    "hints": [
      "1行目・5文字目へ移動",
      "右へ2回、左へ4回。目印は現在の課題だけを表示する。",
      "llhhhh"
    ],
    "feedback": "左右の目印へ移動できたね。",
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
        "label": "3行目・1文字目へ移動"
      },
      {
        "text": "A\nB\nC",
        "cursor": 0,
        "mode": "NORMAL",
        "label": "1行目・1文字目へ移動"
      }
    ],
    "completion": {
      "requiredCommands": [
        "j",
        "k"
      ]
    },
    "intro": "jは下、kは上。Cへ降りてからAへ戻ろう。",
    "hints": [
      "3行目・1文字目へ移動",
      "jを2回、そのあとkを2回。",
      "jjkk"
    ],
    "feedback": "上下に移動して元の場所に戻れたね。",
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
        "label": "3行目・3文字目へ移動"
      },
      {
        "text": "abc\ndef\nghi",
        "cursor": 5,
        "mode": "NORMAL",
        "label": "2行目・2文字目へ移動"
      }
    ],
    "completion": {
      "requiredCommands": []
    },
    "intro": "iの文字へ移動してから、真ん中のeへ行こう。まだ文字は変えないよ。",
    "hints": [
      "3行目・3文字目へ移動",
      "上下はj/k、左右はh/l。文字iと入力キーiは別だよ。",
      "jjllkh"
    ],
    "feedback": "方向を組み合わせて目印を巡れたね。",
    "referenceSolutions": [
      "jjllkh"
    ],
    "scoringPolicy": "practice"
  },
  {
    "id": "vim.move-insert",
    "revision": 1,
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
      "text": "ct",
      "cursor": 0,
      "mode": "NORMAL",
      "selection": null
    },
    "checkpoints": [
      {
        "text": "cat",
        "mode": "NORMAL",
        "label": "目標の文章にして、Normalに戻る"
      }
    ],
    "completion": {
      "requiredCommands": []
    },
    "intro": "tの前にaを入れて、catにしよう。",
    "hints": [
      "目標の文章にして、Normalに戻る",
      "lでtへ移動してからiで入力。",
      "lia<Esc>"
    ],
    "feedback": "移動して、必要な場所に入力できたね。",
    "referenceSolutions": [
      "lia<Esc>"
    ],
    "scoringPolicy": "practice"
  }
];
