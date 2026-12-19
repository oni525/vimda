import type { Lesson } from '../types.ts';

export const chapter07: Lesson[] = [
  {
    "id": "vim.delete-motion",
    "revision": 1,
    "order": 30,
    "chapterId": 7,
    "chapter": "操作を組み合わせる",
    "title": "削除と移動を組み合わせる",
    "kind": "guided",
    "prerequisites": [
      "vim.selection-review"
    ],
    "objectives": "削除と移動を組み合わせる",
    "introducedCommands": [
      "dw"
    ],
    "initialState": {
      "text": "red blue",
      "cursor": 0,
      "mode": "NORMAL",
      "selection": null
    },
    "checkpoints": [
      {
        "text": "blue",
        "mode": "NORMAL",
        "label": "目標の文章にして、Normalに戻る"
      }
    ],
    "completion": {
      "requiredCommands": [
        "dw"
      ]
    },
    "intro": "`d` のあとに `w` を押して、red と後ろの空白を消しましょう！",
    "hints": [
      "blue の b は残します。",
      "`d` のあと、`w` で次の単語の手前まで削除します。中止するには `Esc` です。",
      "dw"
    ],
    "feedback": "`d` で操作を、`w` で範囲を指定すれば、先に文字を選ぶ手間が省けます。",
    "referenceSolutions": [
      "dw"
    ],
    "scoringPolicy": "practice"
  },
  {
    "id": "vim.change-motion",
    "revision": 1,
    "order": 31,
    "chapterId": 7,
    "chapter": "操作を組み合わせる",
    "title": "末尾まで変更する",
    "kind": "guided",
    "discovery": true,
    "prerequisites": [
      "vim.delete-motion"
    ],
    "objectives": "末尾まで変更する",
    "introducedCommands": [
      "ce"
    ],
    "initialState": {
      "text": "red fox",
      "cursor": 0,
      "mode": "NORMAL",
      "selection": null
    },
    "checkpoints": [
      {
        "text": "big fox",
        "mode": "NORMAL",
        "label": "目標の文章にして、Normalに戻る"
      }
    ],
    "completion": {
      "requiredCommands": [
        "ce"
      ]
    },
    "intro": "今度は red を選択せずに big に変えましょう。`c` のあとにどのキーを押しますか？",
    "hints": [
      "単語の末尾まで移動するキーを思い出してください。",
      "`c` のあとに `e` を押し、big と入力して `Esc` で戻ります。",
      "cebig<Esc>"
    ],
    "feedback": "`ce` はカーソルから単語の末尾までを書き換えます。",
    "referenceSolutions": [
      "cebig<Esc>"
    ],
    "scoringPolicy": "practice"
  },
  {
    "id": "vim.line-operators",
    "revision": 1,
    "order": 32,
    "chapterId": 7,
    "chapter": "操作を組み合わせる",
    "title": "一行を操作する",
    "kind": "guided",
    "prerequisites": [
      "vim.change-motion"
    ],
    "objectives": "一行を操作する",
    "introducedCommands": [
      "dd",
      "yy"
    ],
    "initialState": {
      "text": "A\nX\nB",
      "cursor": 2,
      "mode": "NORMAL",
      "selection": null
    },
    "checkpoints": [
      {
        "text": "A\nB",
        "mode": "NORMAL",
        "label": "X の行を消して2行にする",
        "guidance": {
          "clue": "行を選択しなくても、今いる行を消せます。",
          "tip": "X の行で `d` を2回押します。",
          "keys": "dd"
        }
      },
      {
        "text": "A\nB\nB",
        "mode": "NORMAL",
        "label": "B の行をコピーして下に貼り付ける",
        "guidance": {
          "intro": "`yy` で B の行をコピーし、その下に貼り付けてください！",
          "clue": "行全体をコピーしたときは、今いる行の上か下に貼れます。",
          "tip": "B の行で `y` を2回押してコピーし、`p` で下に貼り付けます。",
          "keys": "yyp"
        }
      }
    ],
    "completion": {
      "requiredCommands": [
        "dd",
        "yy",
        "p"
      ]
    },
    "intro": "`d` を2回押して、X の行を丸ごと消しましょう！",
    "hints": [
      "行を選択する必要はありません。",
      "`d` も `y` も、2回続けて押すと今の行全体が対象になります。",
      "ddyyp"
    ],
    "feedback": "行ごと消すなら `dd`、コピーするなら `yy` です。",
    "referenceSolutions": [
      "ddyyp"
    ],
    "scoringPolicy": "practice"
  },
  {
    "id": "vim.move-deleted-line",
    "revision": 1,
    "order": 33,
    "chapterId": 7,
    "chapter": "操作を組み合わせる",
    "title": "消した行を別の場所へ",
    "kind": "review",
    "discovery": true,
    "prerequisites": [
      "vim.line-operators"
    ],
    "objectives": "消した行を別の場所へ",
    "introducedCommands": [],
    "initialState": {
      "text": "a\nc\nb\nd",
      "cursor": 2,
      "mode": "NORMAL",
      "selection": null
    },
    "checkpoints": [
      {
        "text": "a\nb\nc\nd",
        "mode": "NORMAL",
        "label": "目標の文章にして、Normalに戻る"
      }
    ],
    "completion": {
      "requiredCommands": []
    },
    "intro": "b と c の行を入れ替えてください！",
    "hints": [
      "c の行を消すと、カーソルは b の行に移ります。",
      "`dd` で切り取った行は `p` で今の行の下に貼り付けられます。",
      "ddp"
    ],
    "feedback": "行を消しても、すぐに貼り付ければ別の場所に移せます！",
    "referenceSolutions": [
      "ddp"
    ],
    "scoringPolicy": "practice"
  },
  {
    "id": "vim.change-line",
    "revision": 2,
    "order": 34,
    "chapterId": 7,
    "chapter": "操作を組み合わせる",
    "title": "一行を書き換える",
    "kind": "guided",
    "discovery": true,
    "prerequisites": [
      "vim.move-deleted-line"
    ],
    "objectives": "一行を書き換える",
    "introducedCommands": [
      "cc"
    ],
    "initialState": {
      "text": "old text",
      "cursor": 4,
      "mode": "NORMAL",
      "selection": null
    },
    "checkpoints": [
      {
        "text": "ok",
        "mode": "NORMAL",
        "label": "目標の文章にして、Normalに戻る"
      }
    ],
    "completion": {
      "requiredCommands": [
        "cc"
      ]
    },
    "intro": "1行消すなら `dd`、コピーなら `yy`。行全体を書き換えるには何を2回押しますか？",
    "hints": [
      "選んだ範囲を書き換えるキーを思い出してください。",
      "`c` を2回押すと、行の途中からでも1行丸ごと書き換えられます。",
      "ccok<Esc>"
    ],
    "feedback": "`cc` で行全体を書き換えられます！",
    "referenceSolutions": [
      "ccok<Esc>"
    ],
    "scoringPolicy": "practice"
  },
  {
    "id": "vim.counts",
    "revision": 1,
    "order": 35,
    "chapterId": 7,
    "chapter": "操作を組み合わせる",
    "title": "回数を付ける",
    "kind": "guided",
    "prerequisites": [
      "vim.change-line"
    ],
    "objectives": "回数を付ける",
    "introducedCommands": [
      "countMove",
      "countDelete"
    ],
    "initialState": {
      "text": "A\nX\nY\nB",
      "cursor": 0,
      "mode": "NORMAL",
      "selection": null
    },
    "checkpoints": [
      {
        "text": "A\nX\nY\nB",
        "cursor": 4,
        "mode": "NORMAL",
        "label": "3行目・1文字目へ移動",
        "guidance": {
          "clue": "目指すのは Y の行です。",
          "tip": "`2` に続けて `j` を押すと、2行下へ移動できます。",
          "keys": "2j"
        }
      },
      {
        "text": "A\nB",
        "mode": "NORMAL",
        "label": "X の行に戻り、2行まとめて削除",
        "guidance": {
          "intro": "X の行に戻り、X と Y をまとめて消しましょう！ `dd` にも回数を付けられます。",
          "clue": "上に1行戻るときは `k` を使います。",
          "tip": "`k` で X の行に戻り、`2dd` で X と Y をまとめて削除します。",
          "keys": "k2dd"
        }
      }
    ],
    "completion": {
      "requiredCommands": [
        "countMove",
        "countDelete"
      ]
    },
    "intro": "先に数字を押すと**回数**を指定できます。`2j` で2行下に移動しましょう！",
    "hints": [
      "最初の目標は Y の行です。",
      "移動も削除も、操作の前に回数を付けます。",
      "2jk2dd"
    ],
    "feedback": "`2j` は2行下に移動、`2dd` は今の行から2行削除です。",
    "referenceSolutions": [
      "2jk2dd"
    ],
    "scoringPolicy": "practice"
  },
  {
    "id": "vim.count-characters",
    "revision": 1,
    "order": 36,
    "chapterId": 7,
    "chapter": "操作を組み合わせる",
    "title": "文字数を指定する",
    "kind": "guided",
    "prerequisites": [
      "vim.counts"
    ],
    "objectives": "文字数を指定する",
    "introducedCommands": [
      "countX",
      "countReplace"
    ],
    "initialState": {
      "text": "XXa++",
      "cursor": 0,
      "mode": "NORMAL",
      "selection": null
    },
    "checkpoints": [
      {
        "text": "a++",
        "mode": "NORMAL",
        "label": "先頭の X を2文字まとめて消す",
        "guidance": {
          "tip": "`2x` で2文字まとめて消せます。",
          "keys": "2x",
          "clue": "1文字だけ消すときは `x` を使います。"
        }
      },
      {
        "text": "a--",
        "mode": "NORMAL",
        "label": "2つの + をまとめて - に置き換える",
        "guidance": {
          "tip": "`l` で最初の + に移り、`2r` に続けて `-` を1回押します。",
          "keys": "l2r-",
          "intro": "2つの + を - に変えましょう！ 置き換える文字数も指定できます。",
          "clue": "1文字を別の1文字にするには `r` を使います。"
        }
      }
    ],
    "completion": {
      "requiredCommands": [
        "countX",
        "countReplace"
      ]
    },
    "intro": "文字数を指定して、X を2つまとめて消しましょう！",
    "hints": [
      "同じ文字が2つずつ並んでいます。",
      "`x` と `r` の前に文字数を付けます。",
      "2xl2r-"
    ],
    "feedback": "`2r-` なら、ハイフンを1回打つだけで2文字とも変わります！",
    "referenceSolutions": [
      "2xl2r-"
    ],
    "scoringPolicy": "practice"
  },
  {
    "id": "vim.count-substitute",
    "revision": 1,
    "order": 37,
    "chapterId": 7,
    "chapter": "操作を組み合わせる",
    "title": "2文字を1文字に",
    "kind": "guided",
    "discovery": true,
    "prerequisites": [
      "vim.count-characters"
    ],
    "objectives": "2文字を1文字に",
    "introducedCommands": [
      "countSubstitute"
    ],
    "initialState": {
      "text": "a--b",
      "cursor": 1,
      "mode": "NORMAL",
      "selection": null
    },
    "checkpoints": [
      {
        "text": "a+b",
        "mode": "NORMAL",
        "label": "目標の文章にして、Normalに戻る"
      }
    ],
    "completion": {
      "requiredCommands": [
        "countSubstitute"
      ]
    },
    "intro": "2つのハイフンを1つのプラスに変えてください！",
    "hints": [
      "指定するのは、消す文字の数です。",
      "`2s` で2文字消し、+ を入力して `Esc` で戻ります。",
      "2s+<Esc>"
    ],
    "feedback": "`2s` で消すのは2文字。何文字入力しても構いません！",
    "referenceSolutions": [
      "2s+<Esc>"
    ],
    "scoringPolicy": "practice"
  },
  {
    "id": "vim.operators-review",
    "revision": 2,
    "order": 38,
    "chapterId": 7,
    "chapter": "操作を組み合わせる",
    "title": "組み合わせて修正",
    "kind": "review",
    "prerequisites": [
      "vim.count-substitute"
    ],
    "objectives": "組み合わせて修正",
    "introducedCommands": [],
    "initialState": {
      "text": "red fox\nX\nY\nend",
      "cursor": 0,
      "mode": "NORMAL",
      "selection": null
    },
    "checkpoints": [
      {
        "text": "big fox\nend",
        "mode": "NORMAL",
        "label": "目標の文章にして、Normalに戻る"
      }
    ],
    "completion": {
      "requiredCommands": []
    },
    "intro": "1行目を big fox に直し、2行目に end が来るようにしてください！",
    "hints": [
      "red と、その下の2行に注目です。",
      "`ce` で単語の末尾まで書き換え、`2dd` で2行消せます。",
      "cebig<Esc>j2dd"
    ],
    "feedback": "big fox と end の2行になりました！",
    "referenceSolutions": [
      "cebig<Esc>j2dd"
    ],
    "scoringPolicy": "practice"
  }
];
