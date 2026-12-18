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
    "intro": "`V` で行を選び、`j` で次の行も含めてから、`>` で2行まとめて字下げしよう。",
    "hints": [
      "red と blue の行だけを選ぼう。",
      "`V` で red の行を選び、`j` で blue の行まで広げよう。`>` で2行まとめて字下げできるよ。",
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
    "intro": "複数行を選び、`<` で字下げを一段戻そう。",
    "hints": [
      "字下げしたときと同じように2行選ぼう。",
      "`V` と `j` で2行選んだら、今度は左向きの `<` を押してみよう。",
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
    "intro": "大文字の `J` を押すと、次の行を今の行の後ろにつなげるよ。間にはスペースが1つ入る。",
    "hints": [
      "hello の行にいれば、行末まで移動しなくてもつなげられるよ。",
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
    "intro": "`ciw` で最初の old を new に変えよう。次の単語で `.` を押すと、直前の変更を繰り返せるよ。",
    "hints": [
      "最初の単語を直したら、次の old に移ろう。",
      "new と入力して `Esc` で戻ったら、`w` で次の単語へ。そこで `.` を押そう。",
      "ciwnew<Esc>w."
    ],
    "feedback": "`.` で同じ変更を繰り返せたね。移動は自分で選べるよ。",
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
    "intro": "`cw` で最初の old を new に変えよう。`+` で次の行の空白を飛ばして、同じ変更を繰り返そう。",
    "hints": [
      "次の行は字下げされているよ。先頭の空白はそのままにしよう。",
      "new と入力して `Esc` で戻ったら、`+` で次の行の o へ。そこで `.` を押そう。",
      "cwnew<Esc>+."
    ],
    "feedback": "`+` なら字下げがあっても、次の行の本文の先頭に移れるね。",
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
    "intro": "`*` で今いる単語と同じ言葉を探せるよ。2つ目の cat を dog に変えたら、検索と反復で3つ目も直せるかな？",
    "hints": [
      "最初の cat は残そう。`*` を押せば2つ目に移れるよ。",
      "`*` で移り、`ciw` で dog に変えて `Esc`。`n` で次の cat を探し、`.` で同じ変更を繰り返そう。",
      "*ciwdog<Esc>n."
    ],
    "feedback": "`n` で次の候補へ、`.` で変更。2つのキーで検索と編集を繰り返せるね！",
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
    "intro": "a と b を1行にまとめて、その行だけ字下げしよう。",
    "hints": [
      "a と b の間には空白が1つあるね。",
      "a の行で `J` を押そう。つないだ行を `V` で選ぶと、`>` で字下げできるよ。",
      "jJV>"
    ],
    "feedback": "a と b が同じ行に並んで、字下げもそろったね。",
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
    "intro": "todo の行の先頭にだけ、ハイフンと空白を付けよう。",
    "hints": [
      "1行目と3行目は同じ直し方だね。",
      "`I` で書き足し、`Esc` で戻ろう。3行目で `.` を押すと繰り返せるよ。",
      "I- <Esc>jj."
    ],
    "feedback": "未完了の2行にだけ印が付いたね。",
    "referenceSolutions": [
      "I- <Esc>jj."
    ],
    "scoringPolicy": "practice"
  }
];
