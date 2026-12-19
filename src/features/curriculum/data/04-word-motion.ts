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
        "guidance": {"tip": "`w` で green の g まで進みます。", "keys": "w"}
      },
      {
        "text": "red green blue",
        "cursor": 10,
        "mode": "NORMAL",
        "label": "blue の先頭へ移動",
        "guidance": {"tip": "もう一度 `w` で blue の b まで進みます。", "keys": "w"}
      },
      {
        "text": "red green blue",
        "cursor": 4,
        "mode": "NORMAL",
        "label": "green の先頭へ戻る",
        "guidance": {"tip": "blue の b から `b` で前の単語に戻ります。", "keys": "b"}
      }
    ],
    "completion": {
      "requiredCommands": [
        "w",
        "b"
      ]
    },
    "intro": "`w` で次の単語の先頭に進みます。blue まで進んだら、`b` で green に戻ってください！",
    "hints": [
      "green、blue、green の順です。",
      "単語の先頭で `b` を押すと、前の単語の先頭に戻ります。",
      "wwb"
    ],
    "feedback": "green の先頭に戻りました！",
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
        "guidance": {"tip": "`e` で red の d まで進みます。", "keys": "e"}
      },
      {
        "text": "red blue",
        "cursor": 7,
        "mode": "NORMAL",
        "label": "blue の末尾へ移動",
        "guidance": {"tip": "もう一度 `e` で blue の e まで進みます。", "keys": "e"}
      }
    ],
    "completion": {
      "requiredCommands": [
        "e"
      ]
    },
    "intro": "`e` で**単語の末尾**に移動します。red、blue の順に試しましょう！",
    "hints": [
      "最初の目標は red の d です。",
      "単語の末尾で `e` を押すと、次の単語の末尾に進みます。",
      "ee"
    ],
    "feedback": "`w` は次の単語の先頭、`e` は単語の末尾に移動します。",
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
        "guidance": {"tip": "数字の `0` で最初の空白へ移動します。", "keys": "0"}
      },
      {
        "text": "  red blue",
        "cursor": 2,
        "mode": "NORMAL",
        "label": "本文の先頭へ移動",
        "guidance": {"tip": "`^` で空白を飛ばして r へ移動します。", "keys": "^"}
      },
      {
        "text": "  red blue",
        "cursor": 9,
        "mode": "NORMAL",
        "label": "行末へ移動",
        "guidance": {"tip": "`$` で最後の e に移動します。", "keys": "$"}
      }
    ],
    "completion": {
      "requiredCommands": [
        "0",
        "^",
        "$"
      ]
    },
    "intro": "`0` で行頭、`^` で本文の先頭、`$` で行末に移動しましょう！",
    "hints": [
      "行頭に空白が2つあります。",
      "`0` で最初の空白、`^` で r、`$` で最後の e に移動します。",
      "0^$"
    ],
    "feedback": "`0` は行頭の空白で止まり、`^` は空白を飛ばします。",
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
    "intro": "行頭の空白を残して、bat dox を cat dog に直してください！",
    "hints": [
      "本文の最初と最後の文字が違います。",
      "`^` と `$` で移動し、`r` で1文字ずつ直します。",
      "^rc$rg"
    ],
    "feedback": "先頭の空白も残っています！",
    "referenceSolutions": [
      "^rc$rg"
    ],
    "scoringPolicy": "practice"
  }
];
