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
    "intro": "aはカーソルの後ろから入力を始めるよ。末尾にtを足そう。",
    "hints": [
      "目標の文章にして、Normalに戻る",
      "同じaでも、Normalでは命令、Insertでは入力文字になる。",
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
    "intro": "Iは本文の先頭、Aは行末から入力を始めるよ。",
    "hints": [
      "目標の文章にして、Normalに戻る",
      "Iでaと空白を追加し、Esc。Aで!を追加し、Esc。",
      "Ia <Esc>A!<Esc>"
    ],
    "feedback": "行頭と行末に必要な文字を追加できたね。",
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
    "intro": "oは現在行の下に新しい行を作って入力を始めるよ。",
    "hints": [
      "目標の文章にして、Normalに戻る",
      "Enterで既存行を割る必要はないよ。",
      "ogreen<Esc>"
    ],
    "feedback": "下に新しい行を作って入力できたね。",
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
    "intro": "大文字のOは現在行の上に新しい行を作るよ。",
    "hints": [
      "目標の文章にして、Normalに戻る",
      "Shift+oがO。",
      "Ored<Esc>"
    ],
    "feedback": "上に新しい行を作って入力できたね。",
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
      "Aとoを使える。新しい行に入力し終えたらEsc。",
      "A:<Esc>oread<Esc>"
    ],
    "feedback": "追記する位置を選んで、メモを書き足せたね。",
    "referenceSolutions": [
      "A:<Esc>oread<Esc>"
    ],
    "scoringPolicy": "practice"
  }
];
