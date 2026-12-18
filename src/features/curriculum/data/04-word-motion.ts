import type { Lesson } from '../types.ts';

export const chapter04: Lesson[] = [
  {
    "id": "vim.word-start",
    "revision": 1,
    "order": 13,
    "chapterId": 4,
    "chapter": "単語と行を移動する",
    "title": "単語の先頭へ",
    "kind": "guided",
    "prerequisites": [
      "vim.edit-review",
      "vim.replace-character",
      "vim.substitute-character"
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
        "label": "green の先頭へ移動",
        "guidance": {"tip": "`w` で green の g まで進もう。", "keys": "w"}
      },
      {
        "text": "red green blue",
        "cursor": 10,
        "mode": "NORMAL",
        "label": "blue の先頭へ移動",
        "guidance": {"tip": "もう一度 `w` で blue の b まで進もう。", "keys": "w"}
      },
      {
        "text": "red green blue",
        "cursor": 4,
        "mode": "NORMAL",
        "label": "green の先頭へ戻る",
        "guidance": {"tip": "blue の b から `b` で前の単語に戻ろう。", "keys": "b"}
      }
    ],
    "completion": {
      "requiredCommands": [
        "w",
        "b"
      ]
    },
    "intro": "`w` で次の単語の先頭へ進もう。blue の先頭に着いたら、`b` で green に戻ってね。",
    "hints": [
      "green、blue、green の順に先頭をたどろう。",
      "`w` で次の単語へ進み、単語の先頭で `b` を押すと1つ前の単語に戻れるよ。",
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
    "order": 14,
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
        "label": "red の末尾へ移動",
        "guidance": {"tip": "`e` で red の d まで進もう。", "keys": "e"}
      },
      {
        "text": "red blue",
        "cursor": 7,
        "mode": "NORMAL",
        "label": "blue の末尾へ移動",
        "guidance": {"tip": "もう一度 `e` で blue の e まで進もう。", "keys": "e"}
      }
    ],
    "completion": {
      "requiredCommands": [
        "e"
      ]
    },
    "intro": "`e` で単語の末尾に移動できるよ。red、blue の順に末尾をたどろう。",
    "hints": [
      "まずは red の d を目指そう。",
      "単語の末尾でもう一度 `e` を押すと、次の単語の末尾へ進むよ。",
      "ee"
    ],
    "feedback": "2つの単語の末尾に順番に着いたね。",
    "referenceSolutions": [
      "ee"
    ],
    "scoringPolicy": "practice"
  },
  {
    "id": "vim.line-boundaries",
    "revision": 1,
    "order": 15,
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
        "label": "行頭の空白へ移動",
        "guidance": {"tip": "数字の `0` で最初の空白へ移動しよう。", "keys": "0"}
      },
      {
        "text": "  red blue",
        "cursor": 2,
        "mode": "NORMAL",
        "label": "本文の先頭へ移動",
        "guidance": {"tip": "`^` で空白を飛ばして r へ移動しよう。", "keys": "^"}
      },
      {
        "text": "  red blue",
        "cursor": 9,
        "mode": "NORMAL",
        "label": "行末へ移動",
        "guidance": {"tip": "`$` で最後の e に移動しよう。", "keys": "$"}
      }
    ],
    "completion": {
      "requiredCommands": [
        "0",
        "^",
        "$"
      ]
    },
    "intro": "`0` は行頭、`^` は空白を飛ばした本文の先頭、`$` は行末だよ。順番に試そう。",
    "hints": [
      "この行は空白2つで始まるよ。",
      "`0` で最初の空白に、`^` で r に、`$` で最後の e に移動しよう。",
      "0^$"
    ],
    "feedback": "行頭と本文の先頭は、空白の分だけ離れているね。",
    "referenceSolutions": [
      "0^$"
    ],
    "scoringPolicy": "practice"
  },
  {
    "id": "vim.word-review",
    "revision": 2,
    "order": 16,
    "chapterId": 4,
    "chapter": "単語と行を移動する",
    "title": "離れた2文字を直す",
    "kind": "review",
    "prerequisites": [
      "vim.line-boundaries"
    ],
    "objectives": "離れた2文字を直す",
    "introducedCommands": [],
    "initialState": {
      "text": "  bat dox",
      "cursor": 3,
      "mode": "NORMAL",
      "selection": null
    },
    "checkpoints": [
      {
        "text": "  cat dog",
        "mode": "NORMAL",
        "label": "空白を残して cat dog にする"
      }
    ],
    "completion": {
      "requiredCommands": []
    },
    "intro": "先頭の空白はそのまま。動物の名前を2つ直そう。",
    "hints": [
      "本文の最初と最後を見てね。",
      "`^` と `$` で移動して、`r` で1文字ずつ直せるよ。",
      "^rc$rg"
    ],
    "feedback": "空白を残して、両方の名前を直せたね。",
    "referenceSolutions": [
      "^rc$rg"
    ],
    "scoringPolicy": "practice"
  }
];
