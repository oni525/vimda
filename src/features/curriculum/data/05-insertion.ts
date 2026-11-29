import type { Lesson } from '../types.ts';

export const chapter05: Lesson[] = [
  {
    "id": "vim.append",
    "revision": 1,
    "order": 16,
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
        "label": "目標の文章にして、Normalに戻る"
      }
    ],
    "completion": {
      "requiredCommands": [
        "a"
      ]
    },
    "intro": "`a` はカーソルの後ろから入力を始めるよ。末尾に `t` を入力してNormalに戻ろう。",
    "hints": [
      "目標の文章にして、Normalに戻る",
      "今はカーソルが末尾のaの上にあるよ。`a` を押すと後ろから入力できるから、`t` を入力して `Esc` で戻ろう。",
      "at<Esc>"
    ],
    "feedback": "カーソルの後ろに文字を追加できたね。",
    "referenceSolutions": [
      "at<Esc>"
    ],
    "scoringPolicy": "practice"
  },
  {
    "id": "vim.append-boundaries",
    "revision": 1,
    "order": 17,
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
        "label": "目標の文章にして、Normalに戻る"
      }
    ],
    "completion": {
      "requiredCommands": [
        "I",
        "A"
      ]
    },
    "intro": "`I` は本文の先頭、`A` は行末から入力を始めるよ。先頭にaと空白、行末に!を足そう。",
    "hints": [
      "目標の文章にして、Normalに戻る",
      "`I` で `a` と `Space` を入力して `Esc`。続けて `A` で `!` を入力して `Esc` で戻ろう。",
      "Ia <Esc>A!<Esc>"
    ],
    "feedback": "行頭と行末から、必要な文字を追加できたね。",
    "referenceSolutions": [
      "Ia <Esc>A!<Esc>"
    ],
    "scoringPolicy": "practice"
  },
  {
    "id": "vim.open-below",
    "revision": 1,
    "order": 18,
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
        "label": "目標の文章にして、Normalに戻る"
      }
    ],
    "completion": {
      "requiredCommands": [
        "o"
      ]
    },
    "intro": "`o` は今いる行の下に新しい行を作って入力を始めるよ。間にgreenの行を追加しよう。",
    "hints": [
      "目標の文章にして、Normalに戻る",
      "`o` を押すと、今いる行の下に空行ができてすぐ入力できるよ。greenを打ったら `Esc` で戻ろう。",
      "ogreen<Esc>"
    ],
    "feedback": "下に新しい行を作って文字を入力できたね。",
    "referenceSolutions": [
      "ogreen<Esc>"
    ],
    "scoringPolicy": "practice"
  },
  {
    "id": "vim.open-above",
    "revision": 1,
    "order": 19,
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
        "label": "目標の文章にして、Normalに戻る"
      }
    ],
    "completion": {
      "requiredCommands": [
        "O"
      ]
    },
    "intro": "大文字の `O` は今いる行の上に新しい行を作って入力を始めるよ。上にredの行を追加しよう。",
    "hints": [
      "目標の文章にして、Normalに戻る",
      "大文字の `O` は上、小文字の `o` は下に新しい行を作るよ。",
      "Ored<Esc>"
    ],
    "feedback": "上に新しい行を作って文字を入力できたね。",
    "referenceSolutions": [
      "Ored<Esc>"
    ],
    "scoringPolicy": "practice"
  },
  {
    "id": "vim.append-review",
    "revision": 1,
    "order": 20,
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
        "label": "目標の文章にして、Normalに戻る"
      }
    ],
    "completion": {
      "requiredCommands": []
    },
    "intro": "行末にコロンを足して、下にreadの行を追加しよう。",
    "hints": [
      "目標の文章にして、Normalに戻る",
      "行末への追記には `A`、下の新しい行の追加には `o` が使えるよ。入力し終えたら `Esc` で戻ろう。",
      "A:<Esc>oread<Esc>"
    ],
    "feedback": "追記する場所を選んで、2行目のメモまで書き足せたね。",
    "referenceSolutions": [
      "A:<Esc>oread<Esc>"
    ],
    "scoringPolicy": "practice"
  }
];
