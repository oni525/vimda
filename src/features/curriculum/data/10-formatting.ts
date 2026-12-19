import type { Lesson } from '../types.ts';

export const chapter10: Lesson[] = [
  {
    "id": "vim.indent",
    "revision": 1,
    "order": 53,
    "chapterId": 10,
    "chapter": "整えて繰り返す",
    "title": "複数行を字下げ",
    "kind": "guided",
    "prerequisites": [
      "vim.search-review"
    ],
    "objectives": "複数行を字下げ",
    "introducedCommands": [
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
    "intro": "`V` で行を選び、`j` で次の行まで広げます。`>` で2行まとめて**字下げ**しましょう！",
    "hints": [
      "選ぶのは red と blue の行だけです。",
      "red の行で `V` を押し、`j` で blue まで選んで `>` を押します。",
      "Vj>"
    ],
    "feedback": "複数行を選んでおけば、`>` は1回で済みます。",
    "referenceSolutions": [
      "Vj>"
    ],
    "scoringPolicy": "practice"
  },
  {
    "id": "vim.outdent",
    "revision": 1,
    "order": 54,
    "chapterId": 10,
    "chapter": "整えて繰り返す",
    "title": "字下げを戻す",
    "kind": "guided",
    "prerequisites": [
      "vim.indent"
    ],
    "objectives": "字下げを戻す",
    "introducedCommands": [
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
    "intro": "2行を選んで `<` で字下げを1段戻しましょう！",
    "hints": [
      "字下げしたときと同じ範囲を選びます。",
      "`V` と `j` で2行を選び、`<` を押します。",
      "Vj<"
    ],
    "feedback": "字下げは `>`、戻すときは `<` です！",
    "referenceSolutions": [
      "Vj<"
    ],
    "scoringPolicy": "practice"
  },
  {
    "id": "vim.join",
    "revision": 1,
    "order": 55,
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
    "intro": "大文字の `J` で hello と world を1行につなげましょう！",
    "hints": [
      "行末まで移動する必要はありません。",
      "hello の行で `Shift` を押しながら `j` を押します。",
      "J"
    ],
    "feedback": "hello と world の間に空白が1つ入りました！",
    "referenceSolutions": [
      "J"
    ],
    "scoringPolicy": "practice"
  },
  {
    "id": "vim.repeat",
    "revision": 1,
    "order": 56,
    "chapterId": 10,
    "chapter": "整えて繰り返す",
    "title": "変更を繰り返す",
    "kind": "guided",
    "prerequisites": [
      "vim.join"
    ],
    "objectives": "変更を繰り返す",
    "introducedCommands": [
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
    "intro": "`ciw` で最初の old を new に変え、次の old で `.` を押してみましょう！",
    "hints": [
      "最初の単語を直したら、次の old に移動します。",
      "new と入力して `Esc` で戻り、`w` で次の単語に移動して `.` を押します。",
      "ciwnew<Esc>w."
    ],
    "feedback": "`.` が繰り返すのは直前の編集です。途中で移動しても使えます！",
    "referenceSolutions": [
      "ciwnew<Esc>w."
    ],
    "scoringPolicy": "practice"
  },
  {
    "id": "vim.repeat-next-line",
    "revision": 1,
    "order": 57,
    "chapterId": 10,
    "chapter": "整えて繰り返す",
    "title": "次の行でも繰り返す",
    "kind": "guided",
    "prerequisites": [
      "vim.repeat"
    ],
    "objectives": "次の行でも繰り返す",
    "introducedCommands": [
      "cw",
      "+"
    ],
    "initialState": {
      "text": "old task\n  old owner",
      "cursor": 0,
      "mode": "NORMAL",
      "selection": null
    },
    "checkpoints": [
      {
        "text": "new task\n  new owner",
        "mode": "NORMAL",
        "label": "目標の文章にして、Normalに戻る"
      }
    ],
    "completion": {
      "requiredCommands": [
        "cw",
        "+",
        "."
      ]
    },
    "intro": "`cw` で最初の old を new に直し、`+` で次の行に移動して同じ編集を繰り返しましょう！",
    "hints": [
      "2行目の字下げは残します。",
      "new と入力して `Esc` で戻り、`+` で次の行の o に移動して `.` を押します。",
      "cwnew<Esc>+."
    ],
    "feedback": "`+` は行頭の空白を飛ばし、次の行の本文の先頭に移動します。",
    "referenceSolutions": [
      "cwnew<Esc>+."
    ],
    "scoringPolicy": "practice"
  },
  {
    "id": "vim.repeat-search",
    "revision": 1,
    "order": 58,
    "chapterId": 10,
    "chapter": "整えて繰り返す",
    "title": "同じ言葉を探して直す",
    "kind": "guided",
    "discovery": true,
    "prerequisites": [
      "vim.repeat-next-line"
    ],
    "objectives": "同じ言葉を探して直す",
    "introducedCommands": [
      "*"
    ],
    "initialState": {
      "text": "cat\ncat\ncat",
      "cursor": 0,
      "mode": "NORMAL",
      "selection": null
    },
    "checkpoints": [
      {
        "text": "cat\ndog\ndog",
        "mode": "NORMAL",
        "label": "目標の文章にして、Normalに戻る"
      }
    ],
    "completion": {
      "requiredCommands": [
        "*",
        "n",
        "."
      ]
    },
    "intro": "`*` でカーソルの位置の単語を検索できます。2つ目と3つ目の cat を dog に変えてください！",
    "hints": [
      "最初の cat は残します。`*` で2つ目に移動できます。",
      "`*` で移動し、`ciw` で dog に変えて `Esc`。`n` で次を探し、`.` で書き換えます。",
      "*ciwdog<Esc>n."
    ],
    "feedback": "`n` で検索、`.` で編集を繰り返せます！",
    "referenceSolutions": [
      "*ciwdog<Esc>n."
    ],
    "scoringPolicy": "practice"
  },
  {
    "id": "vim.format-review",
    "revision": 1,
    "order": 59,
    "chapterId": 10,
    "chapter": "整えて繰り返す",
    "title": "整形の確認",
    "kind": "review",
    "prerequisites": [
      "vim.repeat-search"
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
    "intro": "a と b を1行にまとめて、その行だけ字下げしてください！",
    "hints": [
      "a と b の間に空白が1つあります。",
      "a の行で `J` を押します。その行を `V` で選び、`>` で字下げします。",
      "jJV>"
    ],
    "feedback": "a と b が同じ行に並びました！",
    "referenceSolutions": [
      "jJV>"
    ],
    "scoringPolicy": "practice"
  },
  {
    "id": "vim.repeat-review",
    "revision": 1,
    "order": 60,
    "chapterId": 10,
    "chapter": "整えて繰り返す",
    "title": "未完了の行に印を付ける",
    "kind": "review",
    "prerequisites": [
      "vim.format-review"
    ],
    "objectives": "未完了の行に印を付ける",
    "introducedCommands": [],
    "initialState": {
      "text": "todo\ndone\ntodo",
      "cursor": 0,
      "mode": "NORMAL",
      "selection": null
    },
    "checkpoints": [
      {
        "text": "- todo\ndone\n- todo",
        "mode": "NORMAL",
        "label": "目標の文章にして、Normalに戻る"
      }
    ],
    "completion": {
      "requiredCommands": []
    },
    "intro": "todo の行だけ、先頭にハイフンと空白を付けてください！",
    "hints": [
      "1行目と3行目は同じ編集です。",
      "`I` で書き足し、`Esc` で戻ります。3行目で `.` を押すと同じ編集を繰り返せます。",
      "I- <Esc>jj."
    ],
    "feedback": "2つの todo に印が付き、done はそのままです！",
    "referenceSolutions": [
      "I- <Esc>jj."
    ],
    "scoringPolicy": "practice"
  }
];
