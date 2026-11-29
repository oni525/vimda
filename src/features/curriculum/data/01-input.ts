import type { Lesson } from '../types.ts';

export const chapter01: Lesson[] = [
  {
    "id": "vim.insert-first",
    "revision": 1,
    "order": 1,
    "chapterId": 1,
    "chapter": "入力する",
    "title": "最初の入力",
    "kind": "guided",
    "prerequisites": [],
    "objectives": "最初の入力",
    "introducedCommands": [
      "i",
      "Esc"
    ],
    "initialState": {
      "text": "cat",
      "cursor": 0,
      "mode": "NORMAL",
      "selection": null
    },
    "checkpoints": [
      {
        "text": "a cat",
        "mode": "NORMAL",
        "label": "目標の文章にして、Normalに戻る"
      }
    ],
    "completion": {
      "requiredCommands": [
        "i",
        "Esc"
      ]
    },
    "intro": "`i` で文字を入力するInsertモードに切り替えよう。`a` と `Space` を入力したら、`Esc` でNormalに戻ろう。",
    "hints": [
      "目標の文章にして、Normalに戻る",
      "`i` → `a` → `Space` → `Esc`",
      "ia <Esc>"
    ],
    "feedback": "先頭に文字を入力して、Normalに戻れたね。",
    "referenceSolutions": [
      "ia <Esc>"
    ],
    "scoringPolicy": "practice"
  },
  {
    "id": "vim.insert-review",
    "revision": 1,
    "order": 2,
    "chapterId": 1,
    "chapter": "入力する",
    "title": "自分で入力する",
    "kind": "review",
    "prerequisites": [
      "vim.insert-first"
    ],
    "objectives": "自分で入力する",
    "introducedCommands": [],
    "initialState": {
      "text": "dog",
      "cursor": 0,
      "mode": "NORMAL",
      "selection": null
    },
    "checkpoints": [
      {
        "text": "a dog",
        "mode": "NORMAL",
        "label": "目標の文章にして、Normalに戻る"
      }
    ],
    "completion": {
      "requiredCommands": []
    },
    "intro": "今度は自分で、先頭にaとスペースを足してみよう。終わったらNormalに戻ろう。",
    "hints": [
      "目標の文章にして、Normalに戻る",
      "入力を始めるキーは `i`。入力し終えたら `Esc` で戻ろう。",
      "ia <Esc>"
    ],
    "feedback": "自分の操作で文字を入力し、Normalに戻れたね。",
    "referenceSolutions": [
      "ia <Esc>"
    ],
    "scoringPolicy": "practice"
  }
];
