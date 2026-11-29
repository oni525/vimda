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
    "intro": "`V` で行を選び、`j` で次の行も含めてから、`>` で2行まとめて字下げしよう。",
    "hints": [
      "目標の文章にして、Normalに戻る",
      "`V` でredの行を選び、`j` でblueの行まで広げよう。その状態で `>` を押すと、半角スペース2つぶん字下げされるよ。",
      "Vj>"
    ],
    "feedback": "選んだ複数行をまとめて字下げできたね。",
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
    "intro": "複数行を選び、`<` で字下げを一段戻そう。",
    "hints": [
      "目標の文章にして、Normalに戻る",
      "`V` → `j` → `<`。",
      "Vj<"
    ],
    "feedback": "選んだ複数行の字下げを一段戻せたね。",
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
    "intro": "大文字の `J` を押すと、次の行を今の行の後ろにつなげるよ。間にはスペースが1つ入る。",
    "hints": [
      "目標の文章にして、Normalに戻る",
      "1行目にカーソルを置いた状態で、大文字の `J`（Shift + `j`）を押してみよう。",
      "J"
    ],
    "feedback": "二つの行を、間にスペースを入れて一つにつなげられたね。",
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
    "intro": "一つ目のoldをnewに書き換えたら、次の単語へ移動して `.` で同じ変更を繰り返そう。",
    "hints": [
      "目標の文章にして、Normalに戻る",
      "`.` は直前の変更だけを繰り返すよ。1つ目の単語を書き換えて `Esc` で戻ったら、次の単語へ移動してから `.` を押そう。",
      "ciwnew<Esc>w."
    ],
    "feedback": "直前の変更を、次の単語にも繰り返せたね。",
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
    "intro": "aとbを1行につなげて、その行だけ字下げしよう。",
    "hints": [
      "目標の文章にして、Normalに戻る",
      "まずaの行へ移動して下の行とつなげよう。1行にまとまったら、その行を選んで字下げすると整うよ。",
      "jJV>"
    ],
    "feedback": "行をつないで字下げし、読みやすく整えられたね。",
    "referenceSolutions": [
      "jJV>"
    ],
    "scoringPolicy": "practice"
  }
];
