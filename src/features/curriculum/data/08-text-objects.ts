import type { Lesson } from '../types.ts';

export const chapter08: Lesson[] = [
  {
    "id": "vim.change-inner-word",
    "revision": 1,
    "order": 35,
    "chapterId": 8,
    "chapter": "意味のあるまとまり",
    "title": "単語全体を書き換える",
    "kind": "guided",
    "prerequisites": [
      "vim.operators-review"
    ],
    "objectives": "単語全体を書き換える",
    "introducedCommands": [
      "ciw"
    ],
    "initialState": {
      "text": "red fox",
      "cursor": 1,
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
        "ciw"
      ]
    },
    "intro": "単語の途中からでも、`c`、`i`、`w` の順に押すと単語全体を書き換えられるよ。",
    "hints": [
      "目標の文章にして、Normalに戻る",
      "`i` と `w` を続けると、カーソルがある単語の内側全体を指すよ。",
      "ciwbig<Esc>"
    ],
    "feedback": "単語の途中からでも、単語全体を書き換えられたね。",
    "referenceSolutions": [
      "ciwbig<Esc>"
    ],
    "scoringPolicy": "practice"
  },
  {
    "id": "vim.delete-a-word",
    "revision": 1,
    "order": 36,
    "chapterId": 8,
    "chapter": "意味のあるまとまり",
    "title": "単語と空白を扱う",
    "kind": "guided",
    "prerequisites": [
      "vim.change-inner-word"
    ],
    "objectives": "単語と空白を扱う",
    "introducedCommands": [
      "daw"
    ],
    "initialState": {
      "text": "red blue",
      "cursor": 1,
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
        "daw"
      ]
    },
    "intro": "`d` で削除。続く `a`（around）と `w`（word）で、単語と隣の空白を指定しよう。",
    "explanation": "先に「何をするか（`d`）」を伝え、そのあと「どこを（`a` と `w`）」を指定する順番だからだよ。`d` を押すとVimは範囲を待ち、続く `a` と `w` でカーソルがある単語と隣の空白が選ばれるため、redの途中からでも後ろの空白ごと消せるよ。",
    "hints": [
      "目標の文章にして、Normalに戻る",
      "カーソルはredの途中にあるね。`d` で削除、`a` と `w` で単語と隣の空白を指定しよう。",
      "daw"
    ],
    "feedback": "単語と隣の空白をまとめて削除できたね。",
    "referenceSolutions": [
      "daw"
    ],
    "scoringPolicy": "practice"
  },
  {
    "id": "vim.change-quotes",
    "revision": 1,
    "order": 37,
    "chapterId": 8,
    "chapter": "意味のあるまとまり",
    "title": "引用符の中だけ変更",
    "kind": "guided",
    "prerequisites": [
      "vim.delete-a-word"
    ],
    "objectives": "引用符の中だけ変更",
    "introducedCommands": [
      "ci\""
    ],
    "initialState": {
      "text": "say \"old\"",
      "cursor": 6,
      "mode": "NORMAL",
      "selection": null
    },
    "checkpoints": [
      {
        "text": "say \"new\"",
        "mode": "NORMAL",
        "label": "目標の文章にして、Normalに戻る"
      }
    ],
    "completion": {
      "requiredCommands": [
        "ci\""
      ]
    },
    "intro": "`c` で書き換え。続く `i`（inside）と `\"` で、引用符（`\"`）の内側を指定しよう。",
    "explanation": "先に「何をするか（`c`）」を決め、そのあと「どこを（`i` と `\"`）」で囲まれた範囲を伝える順番だからだよ。`i` は内側、`\"` は境界の記号を表し、引用符の内側だけが消えてInsertに入るため、引用符を残したまま入力できるよ。",
    "hints": [
      "目標の文章にして、Normalに戻る",
      "カーソルは引用符の内側にあるね。`c`、`i`、`\"` で中身を消し、newを入力して `Esc` で戻ろう。",
      "ci\"new<Esc>"
    ],
    "feedback": "引用符を残して、中身だけを書き換えられたね。",
    "referenceSolutions": [
      "ci\"new<Esc>"
    ],
    "scoringPolicy": "practice"
  },
  {
    "id": "vim.change-parentheses",
    "revision": 1,
    "order": 38,
    "chapterId": 8,
    "chapter": "意味のあるまとまり",
    "title": "括弧の中だけ変更",
    "kind": "review",
    "prerequisites": [
      "vim.change-quotes"
    ],
    "objectives": "括弧の中だけ変更",
    "introducedCommands": ["i("],
    "initialState": {
      "text": "sum(old)",
      "cursor": 5,
      "mode": "NORMAL",
      "selection": null
    },
    "checkpoints": [
      {
        "text": "sum(new)",
        "mode": "NORMAL",
        "label": "目標の文章にして、Normalに戻る"
      }
    ],
    "completion": {
      "requiredCommands": []
    },
    "intro": "`i` と `(` を続けると、丸括弧の内側を指すよ。`c` と組み合わせて、括弧を残したまま中身をnewに変えよう。",
    "hints": [
      "目標の文章にして、Normalに戻る",
      "カーソルはすでに括弧の内側にあるよ。書き換えのコマンドと、丸括弧の内側を表す `i`、`(` を組み合わせてみよう。",
      "ci(new<Esc>"
    ],
    "feedback": "括弧を残して、中身だけを書き換えられたね。",
    "referenceSolutions": [
      "ci(new<Esc>"
    ],
    "scoringPolicy": "practice"
  }
];
