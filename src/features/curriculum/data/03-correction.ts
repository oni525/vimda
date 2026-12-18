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
    "intro": "`x` を押すと、カーソルのある文字を消せるよ。",
    "hints": [
      "a が2つ並んでいるね。",
      "最初からカーソルが2つ目の a にあるよ。そのまま `x` を押そう。",
      "x"
    ],
    "feedback": "余分な a を1つ消せたね。",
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
        "guidance": {"tip": "先頭の c を `x` で消そう。", "keys": "x"}
      },
      {
        "text": "cat",
        "mode": "NORMAL",
        "label": "取り消して cat に戻す",
        "guidance": {"tip": "`u` を押すと、消した c が戻るよ。", "keys": "u"}
      }
    ],
    "completion": {
      "requiredCommands": [
        "x",
        "u"
      ]
    },
    "intro": "`x` で c を消してみよう。そのあと `u` を押すと、今の削除を取り消せるよ。",
    "hints": [
      "いったん at にしてから、cat に戻そう。",
      "`x` で c を消したら、`u` で元に戻そう。",
      "xu"
    ],
    "feedback": "消した c が戻ったね。`u` で直前の編集を取り消せるよ。",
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
        "guidance": {"tip": "先頭の c を `x` で消そう。", "keys": "x"}
      },
      {
        "text": "cat",
        "mode": "NORMAL",
        "label": "取り消して cat に戻す",
        "guidance": {"tip": "直前の削除を `u` で取り消そう。", "keys": "u"}
      },
      {
        "text": "at",
        "mode": "NORMAL",
        "label": "削除をやり直して at にする",
        "guidance": {"tip": "`Ctrl` を押しながら `r` を押そう。", "keys": "<C-r>"}
      }
    ],
    "completion": {
      "requiredCommands": [
        "x",
        "u",
        "Ctrl+r"
      ]
    },
    "intro": "c を消して `u` で戻そう。次に `Ctrl+r` を押すと、取り消した削除をやり直せるよ。",
    "hints": [
      "at → cat → at の順に変えてみよう。",
      "`x`、`u` の順に押したら、`Ctrl` を押しながら `r` を押そう。",
      "xu<C-r>"
    ],
    "feedback": "取り消した削除を `Ctrl+r` でやり直せたね。",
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
    "intro": "`r` を押してから a を押そう。カーソルのある o が a に変わるよ。",
    "hints": [
      "真ん中の1文字だけが違うね。",
      "`r` の次に押した文字で置き換わるよ。今回は a だね。",
      "ra"
    ],
    "feedback": "`r` なら NORMAL のまま1文字を置き換えられるね。",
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
    "intro": "`s` で ? を消すと、そのまま入力できるよ。ain を入れて `Esc` を押そう。",
    "hints": [
      "p と t を残して、真ん中に3文字入れよう。",
      "? にカーソルを合わせて `s` を押すと、入力モードに切り替わるよ。",
      "sain<Esc>"
    ],
    "feedback": "`r` は1文字だけ。`s` なら好きな長さの文字列に置き換えられるよ。",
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
    "intro": "coxt を cat に直そう。どこから手をつける？",
    "hints": [
      "真ん中の o と x に注目しよう。",
      "`r` で o を a に置き換えて、余分な x を `x` で消せるよ。",
      "lralx"
    ],
    "feedback": "cat に直せたね。どちらを先に直してもいいよ。",
    "referenceSolutions": [
      "lralx"
    ],
    "scoringPolicy": "practice"
  }
];
