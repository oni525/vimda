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
    "intro": "`i` で**入力モード**に入ります。a と空白を入れたら、`Esc` を押してください！",
    "hints": [
      "a と cat の間に空白が1つ必要です。",
      "`i` のあとに a、`Space` の順で入力し、`Esc` で戻ります。",
      "ia <Esc>"
    ],
    "feedback": "a cat になりました！ `Esc` を押すと NORMAL に戻ります。",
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
    "intro": "ice の前に n を足しましょう！",
    "hints": [
      "先頭の i の前に入れます。",
      "`i` で入力を始め、n を打ったら `Esc` を押します。",
      "in<Esc>"
    ],
    "feedback": "nice になりました！",
    "referenceSolutions": [
      "in<Esc>"
    ],
    "scoringPolicy": "practice"
  }
];
