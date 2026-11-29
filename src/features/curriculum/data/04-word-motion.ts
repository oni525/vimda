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
        "label": "1行目・5文字目へ移動",
        "guidance": {"tip": "greenの先頭へ進もう。", "keys": "w"}
      },
      {
        "text": "red green blue",
        "cursor": 10,
        "mode": "NORMAL",
        "label": "1行目・11文字目へ移動",
        "guidance": {"tip": "次はblueの先頭へ進もう。", "keys": "w"}
      },
      {
        "text": "red green blue",
        "cursor": 4,
        "mode": "NORMAL",
        "label": "1行目・5文字目へ移動",
        "guidance": {"tip": "一つ前の単語greenの先頭へ戻ろう。", "keys": "b"}
      }
    ],
    "completion": {
      "requiredCommands": [
        "w",
        "b"
      ]
    },
    "intro": "`w` で次の単語の先頭、`b` で前の単語の先頭へ移動するよ。green、blueの順に進んでから、greenへ戻ろう。",
    "hints": [
      "1行目・5文字目へ移動",
      "green → blue → green。単語移動の `w` と `b` を使おう。",
      "wwb"
    ],
    "feedback": "単語の先頭どうしを前後に行き来できたね。",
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
        "label": "1行目・3文字目へ移動",
        "guidance": {"tip": "redの末尾へ進もう。", "keys": "e"}
      },
      {
        "text": "red blue",
        "cursor": 7,
        "mode": "NORMAL",
        "label": "1行目・8文字目へ移動",
        "guidance": {"tip": "もう一度 `e` を押すと、blueの末尾へ進むよ。", "keys": "e"}
      }
    ],
    "completion": {
      "requiredCommands": [
        "e"
      ]
    },
    "intro": "`e` は単語の末尾に移動するよ。redの末尾、そのあとblueの末尾へ進もう。",
    "hints": [
      "1行目・3文字目へ移動",
      "単語の末尾にいるときに `e` を押すと、次の単語の末尾へ進むよ。",
      "ee"
    ],
    "feedback": "単語の末尾へ順に移動できたね。",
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
        "label": "1行目・1文字目へ移動",
        "guidance": {"tip": "空白も含めた行の先頭へ移動しよう。", "keys": "0"}
      },
      {
        "text": "  red blue",
        "cursor": 2,
        "mode": "NORMAL",
        "label": "1行目・3文字目へ移動",
        "guidance": {"tip": "先頭の空白を飛ばした、本文の先頭へ進もう。", "keys": "^"}
      },
      {
        "text": "  red blue",
        "cursor": 9,
        "mode": "NORMAL",
        "label": "1行目・10文字目へ移動",
        "guidance": {"tip": "行の最後の文字へ進もう。", "keys": "$"}
      }
    ],
    "completion": {
      "requiredCommands": [
        "0",
        "^",
        "$"
      ]
    },
    "intro": "`0` は行の先頭、`^` は空白を除いた先頭、`$` は行末へ移動するよ。この順に端から端へ動かしてみよう。",
    "hints": [
      "1行目・1文字目へ移動",
      "先頭の空白2文字も含むのが `0`、飛ばして文字の先頭に止まるのが `^` だよ。",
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
      "`w` で2つ目の単語の先頭へ移り、xの位置で `r`、`u` の順に押そう。",
      "wllru"
    ],
    "feedback": "離れた単語まで移動して、誤字の一文字を直せたね。",
    "referenceSolutions": [
      "wllru"
    ],
    "scoringPolicy": "practice"
  }
];
