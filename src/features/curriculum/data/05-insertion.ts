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
    "intro": "`a` でカーソルの後ろに文字を足せます。t を入力したら `Esc` を押しましょう！",
    "hints": [
      "最後の a の後ろに t を入れます。",
      "カーソルの前に入れるなら `i`、後ろなら `a` です。",
      "at<Esc>"
    ],
    "feedback": "ca の後ろに t が入りました！",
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
    "intro": "先頭には `I`、行末には `A` で書き足します。大文字は `Shift` を押しながら打ちます。",
    "touchIntro": "先頭は `I`、行末は `A` をタップ！ 展開時は先に `⇧` をタップします。",
    "hints": [
      "cat の前に a と空白、後ろに ! を入れます。",
      "`I` で a と空白を入れて `Esc`。次に `A` で ! を入れて `Esc` を押します。",
      "Ia <Esc>A!<Esc>"
    ],
    "feedback": "`I` と `A` なら、行の途中からでも両端に書き足せます。",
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
    "intro": "`o` で今の行の下に新しい行を作り、green と入力しましょう！",
    "hints": [
      "red のすぐ下に1行足します。",
      "red の行で `o` を押し、green と入力したら `Esc` を押します。",
      "ogreen<Esc>"
    ],
    "feedback": "`o` で行を作ると、そのまま入力できます。",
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
    "intro": "大文字の `O`（オー）で上に行を作り、red と入力しましょう！",
    "hints": [
      "数字のゼロとアルファベットのオーに注意してください。",
      "小文字の `o` は下、大文字の `O` は上に行を作ります。",
      "Ored<Esc>"
    ],
    "feedback": "blue の上に red の行ができました！",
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
    "intro": "todo の末尾にコロンを付け、下に read と書き足してください！",
    "hints": [
      "見出しとメモは別の行に書きます。",
      "`A` でコロンを足して `Esc` で戻り、`o` で下に行を作ります。",
      "A:<Esc>oread<Esc>"
    ],
    "feedback": "見出しとメモが2行に分かれました！",
    "referenceSolutions": [
      "A:<Esc>oread<Esc>"
    ],
    "scoringPolicy": "practice"
  }
];
