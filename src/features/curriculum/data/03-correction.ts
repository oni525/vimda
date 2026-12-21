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
        "label": "余分な a を1つ消す"
      }
    ],
    "completion": {
      "requiredCommands": [
        "x"
      ]
    },
    "intro": "`x` でカーソルの位置の文字を消せます。余分な a を消しましょう！",
    "hints": [
      "a が2つ並んでいます。",
      "カーソルは2つ目の a にあります。そのまま `x` を押します。",
      "x"
    ],
    "feedback": "a が1つになりました！",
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
        "label": "c を消して at にする",
        "guidance": {"tip": "先頭の c を `x` で消します。", "keys": "x"}
      },
      {
        "text": "cat",
        "mode": "NORMAL",
        "label": "取り消して cat に戻す",
        "guidance": {"tip": "`u` を押すと、消した c が戻ります。", "keys": "u"}
      }
    ],
    "completion": {
      "requiredCommands": [
        "x",
        "u"
      ]
    },
    "intro": "`x` で c を消してから、`u` で**取り消し**てみましょう！",
    "hints": [
      "いったん at にしてから cat に戻します。",
      "`x` のあとに `u` を押します。",
      "xu"
    ],
    "feedback": "c が戻りました！ `u` で直前の編集を取り消せます。",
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
        "label": "c を消して at にする",
        "guidance": {"tip": "先頭の c を `x` で消します。", "keys": "x"}
      },
      {
        "text": "cat",
        "mode": "NORMAL",
        "label": "取り消して cat に戻す",
        "guidance": {"tip": "直前の削除を `u` で取り消します。", "keys": "u"}
      },
      {
        "text": "at",
        "mode": "NORMAL",
        "label": "削除をやり直して at にする",
        "guidance": {"tip": "`Ctrl` を押しながら `r` を押します。", "touchTip": "`Ctrl+r` をタップ！ 展開時は `Ctrl`、`r` の順です。", "keys": "<C-r>"}
      }
    ],
    "completion": {
      "requiredCommands": [
        "x",
        "u",
        "Ctrl+r"
      ]
    },
    "intro": "c を消して `u` で戻したら、`Ctrl+r` で削除をやり直しましょう！",
    "hints": [
      "at → cat → at の順です。",
      "`x`、`u`、`Ctrl+r` の順に押します。",
      "xu<C-r>"
    ],
    "feedback": "取り消しは `u`、やり直しは `Ctrl+r` です！",
    "referenceSolutions": [
      "xu<C-r>"
    ],
    "scoringPolicy": "practice"
  },
  {
    "id": "vim.replace-character",
    "revision": 1,
    "order": 10,
    "chapterId": 3,
    "chapter": "直して戻す",
    "title": "一文字を置き換える",
    "kind": "guided",
    "prerequisites": [
      "vim.redo"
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
        "label": "o を a に置き換える"
      }
    ],
    "completion": {
      "requiredCommands": [
        "r"
      ]
    },
    "intro": "`r` のあとに a を押して、o を a に変えましょう！",
    "hints": [
      "違うのは真ん中の1文字です。",
      "`r` の次に、新しい文字を打ちます。",
      "ra"
    ],
    "feedback": "`r` なら NORMAL のまま1文字を置き換えられます。",
    "referenceSolutions": [
      "ra"
    ],
    "scoringPolicy": "practice"
  },
  {
    "id": "vim.substitute-character",
    "revision": 1,
    "order": 11,
    "chapterId": 3,
    "chapter": "直して戻す",
    "title": "一文字を何文字かに変える",
    "kind": "guided",
    "prerequisites": [
      "vim.replace-character"
    ],
    "objectives": "一文字を何文字かに変える",
    "introducedCommands": [
      "s"
    ],
    "initialState": {
      "text": "p?t",
      "cursor": 1,
      "mode": "NORMAL",
      "selection": null
    },
    "checkpoints": [
      {
        "text": "paint",
        "mode": "NORMAL",
        "label": "? を ain に変える"
      }
    ],
    "completion": {
      "requiredCommands": [
        "s"
      ]
    },
    "intro": "`s` で ? を消すと、すぐに入力できます。ain を入れて `Esc` を押しましょう！",
    "hints": [
      "p と t の間に3文字入れます。",
      "? の位置で `s` を押すと INSERT に切り替わります。",
      "sain<Esc>"
    ],
    "feedback": "`r` で入力できるのは1文字。`s` なら何文字でも入力できます！",
    "referenceSolutions": [
      "sain<Esc>"
    ],
    "scoringPolicy": "practice"
  },
  {
    "id": "vim.edit-review",
    "revision": 2,
    "order": 12,
    "chapterId": 3,
    "chapter": "直して戻す",
    "title": "小さな修正",
    "kind": "review",
    "prerequisites": [
      "vim.substitute-character"
    ],
    "objectives": "小さな修正",
    "introducedCommands": [],
    "initialState": {
      "text": "coxt",
      "cursor": 0,
      "mode": "NORMAL",
      "selection": null
    },
    "checkpoints": [
      {
        "text": "cat",
        "mode": "NORMAL",
        "label": "coxt を cat に直す"
      }
    ],
    "completion": {
      "requiredCommands": []
    },
    "intro": "coxt を cat に直してください！",
    "hints": [
      "真ん中の o と x に注目です。",
      "`r` で o を a に変え、余分な x を `x` で消します。",
      "lralx"
    ],
    "feedback": "cat になりました！ 置き換えと削除はどちらが先でも構いません。",
    "referenceSolutions": [
      "lralx"
    ],
    "scoringPolicy": "practice"
  }
];
