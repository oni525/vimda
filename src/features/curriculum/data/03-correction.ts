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
    "intro": "xでカーソルが指している一文字を消そう。",
    "hints": [
      "目標の文章にして、Normalに戻る",
      "今いる2つ目のaが削除対象だよ。",
      "x"
    ],
    "feedback": "カーソルの一文字を削除できたね。",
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
        "label": "文章を「at」にする"
      },
      {
        "text": "cat",
        "mode": "NORMAL",
        "label": "文章を「cat」にする"
      }
    ],
    "completion": {
      "requiredCommands": [
        "x",
        "u"
      ]
    },
    "intro": "まずxでcを消してみよう。次にuでその編集を取り消そう。",
    "hints": [
      "文章を「at」にする",
      "削除を確認してからu。最初からcatでも完了にはならない。",
      "xu"
    ],
    "feedback": "削除した文字をUndoで取り戻せたね。",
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
        "label": "文章を「at」にする"
      },
      {
        "text": "cat",
        "mode": "NORMAL",
        "label": "文章を「cat」にする"
      },
      {
        "text": "at",
        "mode": "NORMAL",
        "label": "文章を「at」にする"
      }
    ],
    "completion": {
      "requiredCommands": [
        "x",
        "u",
        "Ctrl+r"
      ]
    },
    "intro": "uで戻した編集はCtrlを押しながらrで復元できるよ。",
    "hints": [
      "文章を「at」にする",
      "x → u → Ctrl+r。Ctrl単体は打鍵数に含めない。",
      "xu<C-r>"
    ],
    "feedback": "取り消した編集をRedoで復元できたね。",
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
    "intro": "余分なaを一つ消そう。移動と削除を自分で選んでね。間違えたらuで戻せるよ。",
    "hints": [
      "目標の文章にして、Normalに戻る",
      "余分なaへ移動してx。両方のaは同じなので別解も認める。",
      "llx"
    ],
    "feedback": "余分な文字を自分で見つけて直せたね。",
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
    "intro": "rの次に入力した一文字で、カーソルの文字を置き換えるよ。",
    "hints": [
      "目標の文章にして、Normalに戻る",
      "rを押したら置き換え先のa。Insertには入らない。",
      "ra"
    ],
    "feedback": "一文字をNormalのまま置き換えられたね。",
    "referenceSolutions": [
      "ra"
    ],
    "scoringPolicy": "practice"
  }
];
