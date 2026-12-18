import type { Lesson } from '../types.ts';

export const chapter05: Lesson[] = [
  {
    "id": "vim.append",
    "revision": 1,
    "order": 17,
    "chapterId": 5,
    "chapter": "入力する場所を選ぶ",
    "title": "カーソルの後ろへ",
    "kind": "guided",
    "prerequisites": [
      "vim.word-review"
    ],
    "objectives": "カーソルの後ろへ",
    "introducedCommands": [
      "a"
    ],
    "initialState": {
      "text": "ca",
      "cursor": 1,
      "mode": "NORMAL",
      "selection": null
    },
    "checkpoints": [
      {
        "text": "cat",
        "mode": "NORMAL",
        "label": "最後に t を足す"
      }
    ],
    "completion": {
      "requiredCommands": [
        "a"
      ]
    },
    "intro": "`a` でカーソルの後ろから入力を始めよう。t を足したら `Esc` を押してね。",
    "hints": [
      "末尾の a の後ろに t を入れよう。",
      "カーソルの前に入れるのは `i`、後ろに入れるのは `a` だよ。",
      "at<Esc>"
    ],
    "feedback": "カーソルの後ろに文字を足せたね。",
    "referenceSolutions": [
      "at<Esc>"
    ],
    "scoringPolicy": "practice"
  },
  {
    "id": "vim.append-boundaries",
    "revision": 1,
    "order": 18,
    "chapterId": 5,
    "chapter": "入力する場所を選ぶ",
    "title": "行頭と行末へ追記",
    "kind": "guided",
    "prerequisites": [
      "vim.append"
    ],
    "objectives": "行頭と行末へ追記",
    "introducedCommands": [
      "I",
      "A"
    ],
    "initialState": {
      "text": "cat",
      "cursor": 1,
      "mode": "NORMAL",
      "selection": null
    },
    "checkpoints": [
      {
        "text": "a cat!",
        "mode": "NORMAL",
        "label": "先頭に a と空白、末尾に ! を足す"
      }
    ],
    "completion": {
      "requiredCommands": [
        "I",
        "A"
      ]
    },
    "intro": "大文字の `I` で本文の先頭、`A` で行末に入力できるよ。大文字は Shift を押しながら打とう。",
    "hints": [
      "cat の前と後ろに1回ずつ書き足そう。",
      "`I` で a と空白を入れて `Esc`。次は `A` で ! を入れて `Esc` を押そう。",
      "Ia <Esc>A!<Esc>"
    ],
    "feedback": "行の途中からでも両端に書き足せたね。",
    "referenceSolutions": [
      "Ia <Esc>A!<Esc>"
    ],
    "scoringPolicy": "practice"
  },
  {
    "id": "vim.open-below",
    "revision": 1,
    "order": 19,
    "chapterId": 5,
    "chapter": "入力する場所を選ぶ",
    "title": "下に行を作る",
    "kind": "guided",
    "prerequisites": [
      "vim.append-boundaries"
    ],
    "objectives": "下に行を作る",
    "introducedCommands": [
      "o"
    ],
    "initialState": {
      "text": "red\nblue",
      "cursor": 0,
      "mode": "NORMAL",
      "selection": null
    },
    "checkpoints": [
      {
        "text": "red\ngreen\nblue",
        "mode": "NORMAL",
        "label": "間に green の行を足す"
      }
    ],
    "completion": {
      "requiredCommands": [
        "o"
      ]
    },
    "intro": "小文字の `o` で、今の行の下に新しい行を作ろう。そのまま green を入力できるよ。",
    "hints": [
      "red の下に1行足そう。",
      "red の行で `o` を押そう。green を入力したら `Esc` で戻ってね。",
      "ogreen<Esc>"
    ],
    "feedback": "red の下に新しい行ができたね。",
    "referenceSolutions": [
      "ogreen<Esc>"
    ],
    "scoringPolicy": "practice"
  },
  {
    "id": "vim.open-above",
    "revision": 1,
    "order": 20,
    "chapterId": 5,
    "chapter": "入力する場所を選ぶ",
    "title": "上に行を作る",
    "kind": "guided",
    "prerequisites": [
      "vim.open-below"
    ],
    "objectives": "上に行を作る",
    "introducedCommands": [
      "O"
    ],
    "initialState": {
      "text": "blue",
      "cursor": 0,
      "mode": "NORMAL",
      "selection": null
    },
    "checkpoints": [
      {
        "text": "red\nblue",
        "mode": "NORMAL",
        "label": "blue の上に red の行を足す"
      }
    ],
    "completion": {
      "requiredCommands": [
        "O"
      ]
    },
    "intro": "今度は上に行を作ろう。大文字の `O`（オー）を押して、red を入力してね。",
    "hints": [
      "数字のゼロは行頭への移動だよ。今回はアルファベットのオーを使おう。",
      "小文字の `o` は下、大文字の `O` は上に行を作るよ。",
      "Ored<Esc>"
    ],
    "feedback": "上に新しい行を作れたね。",
    "referenceSolutions": [
      "Ored<Esc>"
    ],
    "scoringPolicy": "practice"
  },
  {
    "id": "vim.append-review",
    "revision": 1,
    "order": 21,
    "chapterId": 5,
    "chapter": "入力する場所を選ぶ",
    "title": "メモを追記",
    "kind": "review",
    "prerequisites": [
      "vim.open-above"
    ],
    "objectives": "メモを追記",
    "introducedCommands": [],
    "initialState": {
      "text": "todo",
      "cursor": 1,
      "mode": "NORMAL",
      "selection": null
    },
    "checkpoints": [
      {
        "text": "todo:\nread",
        "mode": "NORMAL",
        "label": "見出しとメモの2行にする"
      }
    ],
    "completion": {
      "requiredCommands": []
    },
    "intro": "todo の下にメモを1行書き足そう。",
    "hints": [
      "todo の末尾のコロンも忘れずに。",
      "`A` で行末に追記して、`Esc` を押そう。`o` で下に行を作れるよ。",
      "A:<Esc>oread<Esc>"
    ],
    "feedback": "見出しとメモが2行に分かれたね。",
    "referenceSolutions": [
      "A:<Esc>oread<Esc>"
    ],
    "scoringPolicy": "practice"
  }
];
