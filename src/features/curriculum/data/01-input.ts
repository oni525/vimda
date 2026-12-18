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
    "intro": "`i` を押すと文字を入力できます。a と空白を入れたら、`Esc` で入力を終えましょう！",
    "hints": [
      "a と cat の間に空白が1つあります！",
      "`i` で入力モード（INSERT）に入ります。a と `Space` を押して、`Esc` で NORMAL に戻りましょう！",
      "ia <Esc>"
    ],
    "feedback": "a と cat の間に空白も入りました！",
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
    "intro": "先頭に n を足して、nice にしましょう！",
    "hints": [
      "最初の i の前に1文字入ります。",
      "`i` で入力を始めて、n を入れたら `Esc` を押しましょう！",
      "in<Esc>"
    ],
    "feedback": "nice になりました！",
    "referenceSolutions": [
      "in<Esc>"
    ],
    "scoringPolicy": "practice"
  }
];
