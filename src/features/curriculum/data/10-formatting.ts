import type { Lesson } from '../types.ts';

export const chapter10: Lesson[] = [
  {
    "id": "vim.indent",
    "revision": 1,
    "order": 44,
    "chapterId": 10,
    "chapter": "整えて繰り返す",
    "title": "複数行を字下げ",
    "kind": "guided",
    "prerequisites": [
      "vim.search-review"
    ],
    "objectives": "複数行を字下げ",
    "introducedCommands": [
      "V",
      ">"
    ],
    "initialState": {
      "text": "begin\nred\nblue\nend",
      "cursor": 6,
      "mode": "NORMAL",
      "selection": null
    },
    "checkpoints": [
      {
        "text": "begin\n  red\n  blue\nend",
        "mode": "NORMAL",
        "label": "目標の文章にして、Normalに戻る"
      }
    ],
    "completion": {
      "requiredCommands": [
        "V",
        ">"
      ]
    },
    "intro": "Vで行選択し、jで次の行も含めよう。>で2行を字下げするよ。",
    "hints": [
      "目標の文章にして、Normalに戻る",
      "この教材の字下げ幅は半角スペース2つ。",
      "Vj>"
    ],
    "feedback": "選んだ行をまとめて字下げできたね。",
    "referenceSolutions": [
      "Vj>"
    ],
    "scoringPolicy": "practice"
  },
  {
    "id": "vim.outdent",
    "revision": 1,
    "order": 45,
    "chapterId": 10,
    "chapter": "整えて繰り返す",
    "title": "字下げを戻す",
    "kind": "guided",
    "prerequisites": [
      "vim.indent"
    ],
    "objectives": "字下げを戻す",
    "introducedCommands": [
      "V",
      "<"
    ],
    "initialState": {
      "text": "  red\n  blue",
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
        "V",
        "<"
      ]
    },
    "intro": "複数行を選び、<で字下げを一段戻そう。",
    "hints": [
      "目標の文章にして、Normalに戻る",
      "V → j → <。",
      "Vj<"
    ],
    "feedback": "選んだ行の字下げを戻せたね。",
    "referenceSolutions": [
      "Vj<"
    ],
    "scoringPolicy": "practice"
  },
  {
    "id": "vim.join",
    "revision": 1,
    "order": 46,
    "chapterId": 10,
    "chapter": "整えて繰り返す",
    "title": "行をつなぐ",
    "kind": "guided",
    "prerequisites": [
      "vim.outdent"
    ],
    "objectives": "行をつなぐ",
    "introducedCommands": [
      "J"
    ],
    "initialState": {
      "text": "hello\nworld",
      "cursor": 0,
      "mode": "NORMAL",
      "selection": null
    },
    "checkpoints": [
      {
        "text": "hello world",
        "mode": "NORMAL",
        "label": "目標の文章にして、Normalに戻る"
      }
    ],
    "completion": {
      "requiredCommands": [
        "J"
      ]
    },
    "intro": "Jで次の行をつなぐよ。この例では間にスペースが一つ入る。",
    "hints": [
      "目標の文章にして、Normalに戻る",
      "改行を一文字削除する操作とは違う。",
      "J"
    ],
    "feedback": "二つの行を一つにつなげられたね。",
    "referenceSolutions": [
      "J"
    ],
    "scoringPolicy": "practice"
  },
  {
    "id": "vim.repeat",
    "revision": 1,
    "order": 47,
    "chapterId": 10,
    "chapter": "整えて繰り返す",
    "title": "変更を繰り返す",
    "kind": "guided",
    "prerequisites": [
      "vim.join"
    ],
    "objectives": "変更を繰り返す",
    "introducedCommands": [
      "ciw",
      "."
    ],
    "initialState": {
      "text": "old old",
      "cursor": 0,
      "mode": "NORMAL",
      "selection": null
    },
    "checkpoints": [
      {
        "text": "new new",
        "mode": "NORMAL",
        "label": "目標の文章にして、Normalに戻る"
      }
    ],
    "completion": {
      "requiredCommands": [
        "ciw",
        "."
      ]
    },
    "intro": "一つ目を書き換えたら、次の単語へ移動して.で変更を繰り返そう。",
    "hints": [
      "目標の文章にして、Normalに戻る",
      "ドットは直前の変更を繰り返す。移動は繰り返さない。",
      "ciwnew<Esc>w."
    ],
    "feedback": "直前の変更を別の単語にも繰り返せたね。",
    "referenceSolutions": [
      "ciwnew<Esc>w."
    ],
    "scoringPolicy": "practice"
  },
  {
    "id": "vim.format-review",
    "revision": 1,
    "order": 48,
    "chapterId": 10,
    "chapter": "整えて繰り返す",
    "title": "整形の確認",
    "kind": "review",
    "prerequisites": [
      "vim.repeat"
    ],
    "objectives": "整形の確認",
    "introducedCommands": [],
    "initialState": {
      "text": "begin\na\nb\nend",
      "cursor": 0,
      "mode": "NORMAL",
      "selection": null
    },
    "checkpoints": [
      {
        "text": "begin\n  a b\nend",
        "mode": "NORMAL",
        "label": "目標の文章にして、Normalに戻る"
      }
    ],
    "completion": {
      "requiredCommands": []
    },
    "intro": "aとbを一行にして、その行だけ字下げしよう。",
    "hints": [
      "目標の文章にして、Normalに戻る",
      "jでaへ。Jで結合してV>で字下げ。",
      "jJV>"
    ],
    "feedback": "行をつなぎ、字下げして読みやすく整えられたね。",
    "referenceSolutions": [
      "jJV>"
    ],
    "scoringPolicy": "practice"
  }
];
