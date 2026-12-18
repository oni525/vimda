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
    "intro": "`d` で「削除」、続く `w` で「次の単語の直前まで」。red と後ろの空白を消そう。",
    "hints": [
      "blue の先頭の b は残そう。",
      "`d` を押すと範囲の指定を待つよ。`w` で削除、`Esc` で中止できるよ。",
      "dw"
    ],
    "feedback": "何をするか、どこまでか。順番に伝えると、選択しなくても消せるね。",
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
    "intro": "前に選んで直した red fox だね。今度は `c` に「単語の末尾まで」の動きを組み合わせよう。",
    "hints": [
      "単語の最後の文字まで進むキーを覚えているかな？",
      "`c` の後に `e` を押して、big と入力しよう。最後に `Esc` で戻ろう。",
      "cebig<Esc>"
    ],
    "feedback": "`ce` で単語の末尾まで書き換えられたね。この r の位置なら `cw` でも同じように直せるよ。",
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
          "clue": "行を選択しなくても、今いる行を消せるよ。",
          "tip": "X の行で `d` を2回押そう。",
          "keys": "dd"
        }
      },
      {
        "text": "A\nB\nB",
        "mode": "NORMAL",
        "label": "B の行をコピーして下に貼り付ける",
        "guidance": {
          "intro": "`yy` で B の行をコピーしよう。下に貼り付けるキーは覚えているかな？",
          "clue": "行全体をコピーしたときは、今いる行の上か下に貼れるよ。",
          "tip": "B の行で `y` を2回押してコピーし、`p` で下に貼り付けよう。",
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
    "intro": "削除の `d` を2回押すと、1行まるごと消せるよ。X の行を消そう。",
    "hints": [
      "行を選択しなくても、今いる行を消せるよ。",
      "同じ操作キーを2回続けて押すと、今いる1行全体が対象になるよ。",
      "ddyyp"
    ],
    "feedback": "削除・コピー・貼り付けを行単位で使えたね。",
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
    "intro": "b と c を入れ替えよう。消した行も、コピーした行と同じように使えるよ。",
    "hints": [
      "c の行を消すと、すぐ下の b の行にカーソルが移るよ。",
      "`dd` で行を切り取ったら、`p` で今いる行の下に貼り付けられるよ。",
      "ddp"
    ],
    "feedback": "a から d まで順番に並んだね！",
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
    "intro": "行ごと消すなら `dd`、コピーなら `yy`。行ごと書き換えるには、どのキーを2回押すといいかな？",
    "hints": [
      "選んだ範囲を書き換えるときに使ったキーを思い出そう。",
      "`c` を2回押すと、行の途中からでも1行まるごと書き換えられるよ。",
      "ccok<Esc>"
    ],
    "feedback": "`cc` で行全体を書き換えられたね。",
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
          "clue": "目指すのは Y の行だよ。",
          "tip": "`2` に続けて `j` を押すと、2行下へ移動できるよ。",
          "keys": "2j"
        }
      },
      {
        "text": "A\nB",
        "mode": "NORMAL",
        "label": "X の行に戻り、2行まとめて削除",
        "guidance": {
          "intro": "1行上の X に戻って、X と Y の行を消そう。`dd` にも回数を付けられるよ。",
          "clue": "上に1行戻るときは `k` を使ったね。",
          "tip": "`k` で X の行に戻り、`2dd` で X と Y をまとめて削除しよう。",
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
    "intro": "数字を先に押すと回数を指定できるよ。`2j` で2行下へ進もう。",
    "hints": [
      "目指すのは Y の行だよ。",
      "数字は次の操作の回数だよ。移動にも削除にも付けられる。",
      "2jk2dd"
    ],
    "feedback": "回数を指定して、複数行の移動と削除をまとめられたね。",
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
          "tip": "1文字消す `x` に回数を付けよう。`2x` で2文字まとめて消せるよ。",
          "keys": "2x",
          "clue": "1文字だけ消すときは `x` を使ったね。"
        }
      },
      {
        "text": "a--",
        "mode": "NORMAL",
        "label": "2つの + をまとめて - に置き換える",
        "guidance": {
          "tip": "`l` で最初の + に移り、`2r` に続けて `-` を1回押そう。",
          "keys": "l2r-",
          "intro": "今度は2つの + を - に変えよう。置き換える文字数もまとめて指定できるよ。",
          "clue": "1文字を別の1文字にするには `r` を使うよ。"
        }
      }
    ],
    "completion": {
      "requiredCommands": [
        "countX",
        "countReplace"
      ]
    },
    "intro": "文字を消すときも、置き換えるときも、先に文字数を指定できるよ。まずは X を2つまとめて消そう。",
    "hints": [
      "同じ文字が2つずつ並んでいるね。",
      "`x` と `r` の前に、それぞれ文字数を付けよう。",
      "2xl2r-"
    ],
    "feedback": "`2r` で同じ記号を2文字分まとめて置き換えられたね。",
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
    "intro": "2つのハイフンを1つのプラスに変えよう。指定するのは、消したい文字の数だよ。",
    "hints": [
      "消した後で好きな長さの文字を入力できるキーは何だったかな？",
      "`s` の前に文字数を付けよう。`2s` で2文字消したら、`+` を入力して `Esc` で戻ろう。",
      "2s+<Esc>"
    ],
    "feedback": "`2s` なら2文字消した後、入力する文字数は自由だよ。",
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
    "intro": "先頭を big fox にして、次の行を end にしよう。",
    "hints": [
      "red と、その下の2行を見てね。",
      "`ce` で単語の末尾まで書き換え、`2dd` で2行まとめて消せるよ。",
      "cebig<Esc>j2dd"
    ],
    "feedback": "big fox と end が残ったね。",
    "referenceSolutions": [
      "cebig<Esc>j2dd"
    ],
    "scoringPolicy": "practice"
  }
];
