import type { Lesson } from '../types.ts';

export const chapter03: Lesson[] = [
  {
    "id": "vim.delete-character",
    "revision": 1,
    "order": 7,
    "chapterId": 3,
    "chapter": "直して戻す",
    "title": "余分な一文字",
    "kind": "guided",
    "prerequisites": [
      "vim.move-insert"
    ],
    "objectives": "余分な一文字",
    "introducedCommands": [
      "x"
    ],
    "initialState": {
      "text": "caat",
      "cursor": 2,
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
      "requiredCommands": [
        "x"
      ]
    },
    "intro": "`x` でカーソル位置の一文字を消そう。",
    "hints": [
      "目標の文章にして、Normalに戻る",
      "今カーソルがある2つ目のaを `x` で消そう。",
      "x"
    ],
    "feedback": "カーソル位置の余分な一文字を消せたね。",
    "referenceSolutions": [
      "x"
    ],
    "scoringPolicy": "practice"
  },
  {
    "id": "vim.undo",
    "revision": 1,
    "order": 8,
    "chapterId": 3,
    "chapter": "直して戻す",
    "title": "消しすぎても戻せる",
    "kind": "guided",
    "prerequisites": [
      "vim.delete-character"
    ],
    "objectives": "消しすぎても戻せる",
    "introducedCommands": [
      "x",
      "u"
    ],
    "initialState": {
      "text": "cat",
      "cursor": 0,
      "mode": "NORMAL",
      "selection": null
    },
    "checkpoints": [
      {
        "text": "at",
        "mode": "NORMAL",
        "label": "文章を「at」にする",
        "guidance": {"tip": "カーソル位置のcを `x` で消そう。", "keys": "x"}
      },
      {
        "text": "cat",
        "mode": "NORMAL",
        "label": "文章を「cat」にする",
        "guidance": {"tip": "消したcを `u` で元に戻そう。", "keys": "u"}
      }
    ],
    "completion": {
      "requiredCommands": [
        "x",
        "u"
      ]
    },
    "intro": "まず `x` でcを消してみよう。そのあと `u` を押すと、今の削除を取り消せるよ。",
    "hints": [
      "文章を「at」にする",
      "先に `x` でcを消してから、`u` で元に戻そう。",
      "xu"
    ],
    "feedback": "消した文字を `u`（取り消し）で元に戻せたね。",
    "referenceSolutions": [
      "xu"
    ],
    "scoringPolicy": "practice"
  },
  {
    "id": "vim.redo",
    "revision": 1,
    "order": 9,
    "chapterId": 3,
    "chapter": "直して戻す",
    "title": "取り消した編集を復元",
    "kind": "guided",
    "prerequisites": [
      "vim.undo"
    ],
    "objectives": "取り消した編集を復元",
    "introducedCommands": [
      "x",
      "u",
      "Ctrl+r"
    ],
    "initialState": {
      "text": "cat",
      "cursor": 0,
      "mode": "NORMAL",
      "selection": null
    },
    "checkpoints": [
      {
        "text": "at",
        "mode": "NORMAL",
        "label": "cを消して「at」にする",
        "guidance": {"tip": "カーソル位置のcを `x` で消そう。", "keys": "x"}
      },
      {
        "text": "cat",
        "mode": "NORMAL",
        "label": "取り消して「cat」に戻す",
        "guidance": {"tip": "直前の削除を `u` で取り消そう。", "keys": "u"}
      },
      {
        "text": "at",
        "mode": "NORMAL",
        "label": "復元して「at」にする",
        "guidance": {"tip": "取り消した削除を `Ctrl+r` で復元しよう。", "keys": "<C-r>"}
      }
    ],
    "completion": {
      "requiredCommands": [
        "x",
        "u",
        "Ctrl+r"
      ]
    },
    "intro": "`u` で取り消した変更は、`Ctrl+r` で復元できるよ。cを消して取り消したあと、もう一度戻してみよう。",
    "hints": [
      "cを消して「at」にする",
      "`x` → `u` → `Ctrl+r`。`Ctrl+r` は `Ctrl` を押しながら `r` を押すよ。",
      "xu<C-r>"
    ],
    "feedback": "取り消した削除を `Ctrl+r` で復元できたね。",
    "referenceSolutions": [
      "xu<C-r>"
    ],
    "scoringPolicy": "practice"
  },
  {
    "id": "vim.edit-review",
    "revision": 1,
    "order": 10,
    "chapterId": 3,
    "chapter": "直して戻す",
    "title": "小さな修正",
    "kind": "review",
    "prerequisites": [
      "vim.redo"
    ],
    "objectives": "小さな修正",
    "introducedCommands": [],
    "initialState": {
      "text": "caat",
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
    "intro": "余分なaを1つ消そう。移動と削除を自分で選んでみてね。間違えたら `u` で戻せるよ。",
    "hints": [
      "目標の文章にして、Normalに戻る",
      "余分なaまで移動して `x` で消そう。2つのaのどちらを消しても同じ結果になるよ。",
      "llx"
    ],
    "feedback": "移動して、余分なaを1つ消せたね。",
    "referenceSolutions": [
      "llx"
    ],
    "scoringPolicy": "practice"
  },
  {
    "id": "vim.replace-character",
    "revision": 1,
    "order": 11,
    "chapterId": 3,
    "chapter": "直して戻す",
    "title": "一文字を置き換える",
    "kind": "guided",
    "prerequisites": [
      "vim.edit-review"
    ],
    "objectives": "一文字を置き換える",
    "introducedCommands": [
      "r"
    ],
    "initialState": {
      "text": "cot",
      "cursor": 1,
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
      "requiredCommands": [
        "r"
      ]
    },
    "intro": "`r` のあとに押した一文字で、カーソル位置の文字を置き換えられるよ。",
    "hints": [
      "目標の文章にして、Normalに戻る",
      "`r` を押したあと、続けて `a` を押そう。Insertモードには入らないよ。",
      "ra"
    ],
    "feedback": "Normalのまま、カーソル位置の一文字を置き換えられたね。",
    "referenceSolutions": [
      "ra"
    ],
    "scoringPolicy": "practice"
  }
];
