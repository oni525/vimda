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
    "intro": "今は移動や編集を指示するNormalモードだよ。iで文字を入力するInsertモードに入り、aとスペースを入力して、Escで戻ろう。",
    "hints": [
      "目標の文章にして、Normalに戻る",
      "i → a → Space → Esc",
      "ia <Esc>"
    ],
    "feedback": "入力を終えてNormalに戻れたね。",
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
    "intro": "今度は自分で、先頭にaとスペースを足してみよう。最後はNormalに戻ろう。",
    "hints": [
      "目標の文章にして、Normalに戻る",
      "入力を始めるキーはi。終わったらEsc。",
      "ia <Esc>"
    ],
    "feedback": "自分で入力の開始と終了を選べたね。",
    "referenceSolutions": [
      "ia <Esc>"
    ],
    "scoringPolicy": "practice"
  }
];
