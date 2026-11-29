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
        "label": "1行目・5文字目へ移動",
        "guidance": {"tip": "右へ2文字進もう。", "keys": "ll"}
      },
      {
        "text": "a.b.c",
        "cursor": 0,
        "mode": "NORMAL",
        "label": "1行目・1文字目へ移動",
        "guidance": {"tip": "今いる右端から、左端まで戻ろう。", "keys": "hhhh"}
      }
    ],
    "completion": {
      "requiredCommands": [
        "l",
        "h"
      ]
    },
    "intro": "`l`（小文字のエル）は右、`h` は左へ動くよ。まず右端のcへ移動して、そのあと左端のaへ戻ろう。",
    "hints": [
      "1行目・5文字目へ移動",
      "右へ2回なら `l`、左へ4回なら `h` を使おう。",
      "llhhhh"
    ],
    "feedback": "左右の移動で、右端と左端の目印に着けたね。",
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
        "label": "3行目・1文字目へ移動",
        "guidance": {"tip": "下へ2行移動しよう。", "keys": "jj"}
      },
      {
        "text": "A\nB\nC",
        "cursor": 0,
        "mode": "NORMAL",
        "label": "1行目・1文字目へ移動",
        "guidance": {"tip": "Aの行まで上に戻ろう。", "keys": "kk"}
      }
    ],
    "completion": {
      "requiredCommands": [
        "j",
        "k"
      ]
    },
    "intro": "`j` は下、`k` は上へ動くよ。Cの行へ降りてから、Aの行へ戻ろう。",
    "hints": [
      "3行目・1文字目へ移動",
      "`j` を2回、そのあと `k` を2回押そう。",
      "jjkk"
    ],
    "feedback": "上下に移動して、元の行まで戻れたね。",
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
        "label": "3行目・3文字目へ移動",
        "guidance": {"tip": "下に2行移動してから、右へ2文字進もう。", "keys": "jjll"}
      },
      {
        "text": "abc\ndef\nghi",
        "cursor": 5,
        "mode": "NORMAL",
        "label": "2行目・2文字目へ移動",
        "guidance": {"tip": "上に1行、左に1文字移動しよう。", "keys": "kh"}
      }
    ],
    "completion": {
      "requiredCommands": []
    },
    "intro": "右下のiへ移動してから、真ん中のeへ行こう。まだ文字は変えないよ。",
    "hints": [
      "3行目・3文字目へ移動",
      "上下は `j` / `k`、左右は `h` / `l` で動かせるよ。まずは3行目のiを目指そう。",
      "jjllkh"
    ],
    "feedback": "上下左右の動きを組み合わせて、二つの目印へ移動できたね。",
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
      "`l` でtへ移動してから、`i` でaを入力して `Esc` で戻ろう。",
      "lia<Esc>"
    ],
    "feedback": "目標の位置へ移動して、必要な文字を入れられたね。",
    "referenceSolutions": [
      "lia<Esc>"
    ],
    "scoringPolicy": "practice"
  }
];
