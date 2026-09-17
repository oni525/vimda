import type { Lesson } from '../types.ts';

export const chapter04: Lesson[] = [
  {
    "id": "vim.word-start",
    "revision": 1,
    "order": 12,
    "chapterId": 4,
    "chapter": "単語と行を移動する",
    "title": "単語の先頭へ",
    "kind": "guided",
    "prerequisites": [
      "vim.replace-character"
    ],
    "objectives": "単語の先頭へ",
    "introducedCommands": [
      "w",
      "b"
    ],
    "initialState": {
      "text": "red green blue",
      "cursor": 0,
      "mode": "NORMAL",
      "selection": null
    },
    "checkpoints": [
      {
        "text": "red green blue",
        "cursor": 4,
        "mode": "NORMAL",
        "label": "1行目・5文字目へ移動"
      },
      {
        "text": "red green blue",
        "cursor": 10,
        "mode": "NORMAL",
        "label": "1行目・11文字目へ移動"
      },
      {
        "text": "red green blue",
        "cursor": 4,
        "mode": "NORMAL",
        "label": "1行目・5文字目へ移動"
      }
    ],
    "completion": {
      "requiredCommands": [
        "w",
        "b"
      ]
    },
    "intro": "wで次の単語の先頭、bで前の単語の先頭へ移動しよう。",
    "hints": [
      "1行目・5文字目へ移動",
      "green → blue → green。",
      "wwb"
    ],
    "feedback": "単語の先頭を行き来できたね。",
    "referenceSolutions": [
      "wwb"
    ],
    "scoringPolicy": "practice"
  },
  {
    "id": "vim.word-end",
    "revision": 1,
    "order": 13,
    "chapterId": 4,
    "chapter": "単語と行を移動する",
    "title": "単語の末尾へ",
    "kind": "guided",
    "prerequisites": [
      "vim.word-start"
    ],
    "objectives": "単語の末尾へ",
    "introducedCommands": [
      "e"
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
        "cursor": 2,
        "mode": "NORMAL",
        "label": "1行目・3文字目へ移動"
      },
      {
        "text": "red blue",
        "cursor": 7,
        "mode": "NORMAL",
        "label": "1行目・8文字目へ移動"
      }
    ],
    "completion": {
      "requiredCommands": [
        "e"
      ]
    },
    "intro": "eは単語の末尾に移動するよ。redの末尾、そのあとblueの末尾へ進もう。",
    "hints": [
      "1行目・3文字目へ移動",
      "末尾にいるときのeは次の単語の末尾へ進む。",
      "ee"
    ],
    "feedback": "単語の末尾を目印に移動できたね。",
    "referenceSolutions": [
      "ee"
    ],
    "scoringPolicy": "practice"
  },
  {
    "id": "vim.line-boundaries",
    "revision": 1,
    "order": 14,
    "chapterId": 4,
    "chapter": "単語と行を移動する",
    "title": "行の端と本文の先頭",
    "kind": "guided",
    "prerequisites": [
      "vim.word-end"
    ],
    "objectives": "行の端と本文の先頭",
    "introducedCommands": [
      "0",
      "^",
      "$"
    ],
    "initialState": {
      "text": "  red blue",
      "cursor": 5,
      "mode": "NORMAL",
      "selection": null
    },
    "checkpoints": [
      {
        "text": "  red blue",
        "cursor": 0,
        "mode": "NORMAL",
        "label": "1行目・1文字目へ移動"
      },
      {
        "text": "  red blue",
        "cursor": 2,
        "mode": "NORMAL",
        "label": "1行目・3文字目へ移動"
      },
      {
        "text": "  red blue",
        "cursor": 9,
        "mode": "NORMAL",
        "label": "1行目・10文字目へ移動"
      }
    ],
    "completion": {
      "requiredCommands": [
        "0",
        "^",
        "$"
      ]
    },
    "intro": "0は行の最初、^は空白を除いた最初、$は行の最後だよ。",
    "hints": [
      "1行目・1文字目へ移動",
      "空白2文字も行の一部。0と^の位置の違いを見よう。",
      "0^$"
    ],
    "feedback": "行頭・本文の先頭・行末を使い分けられたね。",
    "referenceSolutions": [
      "0^$"
    ],
    "scoringPolicy": "practice"
  },
  {
    "id": "vim.word-review",
    "revision": 1,
    "order": 15,
    "chapterId": 4,
    "chapter": "単語と行を移動する",
    "title": "離れた単語を修正",
    "kind": "review",
    "prerequisites": [
      "vim.line-boundaries"
    ],
    "objectives": "離れた単語を修正",
    "introducedCommands": [],
    "initialState": {
      "text": "red blxe",
      "cursor": 0,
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
      "requiredCommands": []
    },
    "intro": "2つ目の単語の誤字を直そう。単語移動と一文字置換を組み合わせられるよ。",
    "hints": [
      "目標の文章にして、Normalに戻る",
      "wでblueの先頭へ。xの位置まで移動してru。",
      "wllru"
    ],
    "feedback": "目的の単語まで移動して、一文字を直せたね。",
    "referenceSolutions": [
      "wllru"
    ],
    "scoringPolicy": "practice"
  }
];
