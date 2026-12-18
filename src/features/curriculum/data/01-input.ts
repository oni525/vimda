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
        "label": "cat の前に a と空白を入れる"
      }
    ],
    "completion": {
      "requiredCommands": [
        "i",
        "Esc"
      ]
    },
    "intro": "`i` で入力を始めよう。a と空白を入れたら、`Esc` で入力を終えてね。",
    "hints": [
      "a と cat の間に空白が1つあるよ。",
      "`i` で入力モード（INSERT）に入るよ。a と `Space` を押して、`Esc` で NORMAL に戻ろう。",
      "ia <Esc>"
    ],
    "feedback": "先頭に a と空白を足せたね！",
    "referenceSolutions": [
      "ia <Esc>"
    ],
    "scoringPolicy": "practice"
  },
  {
    "id": "vim.insert-review",
    "revision": 2,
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
      "text": "ice",
      "cursor": 0,
      "mode": "NORMAL",
      "selection": null
    },
    "checkpoints": [
      {
        "text": "nice",
        "mode": "NORMAL",
        "label": "ice を nice にする"
      }
    ],
    "completion": {
      "requiredCommands": []
    },
    "intro": "先頭に n を足して、nice にしよう。",
    "hints": [
      "最初の i の前に1文字入るよ。",
      "`i` で入力を始めて、n を入れたら `Esc` を押そう。",
      "in<Esc>"
    ],
    "feedback": "nice ができたね！",
    "referenceSolutions": [
      "in<Esc>"
    ],
    "scoringPolicy": "practice"
  }
];
