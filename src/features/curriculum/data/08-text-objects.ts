import type { Lesson } from '../types.ts';

export const chapter08: Lesson[] = [
  {
    "id": "vim.change-inner-word",
    "revision": 1,
    "order": 39,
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
    "intro": "red の途中から書き換えてみよう。`c` に続けて、単語全体を指す `iw` を押すよ。",
    "hints": [
      "r まで戻らなくても、単語全体を指定できるよ。",
      "`ciw` を押して big と入力したら、`Esc` で戻ろう。",
      "ciwbig<Esc>"
    ],
    "feedback": "`iw` で今いる単語全体を指定できたね。",
    "referenceSolutions": [
      "ciwbig<Esc>"
    ],
    "scoringPolicy": "practice"
  },
  {
    "id": "vim.yank-inner-word",
    "revision": 1,
    "order": 40,
    "chapterId": 8,
    "chapter": "意味のあるまとまり",
    "title": "単語を丸ごとコピー",
    "kind": "guided",
    "discovery": true,
    "prerequisites": [
      "vim.change-inner-word"
    ],
    "objectives": "単語を丸ごとコピー",
    "introducedCommands": [
      "yiw"
    ],
    "initialState": {
      "text": "tea:",
      "cursor": 1,
      "mode": "NORMAL",
      "selection": null
    },
    "checkpoints": [
      {
        "text": "tea:tea",
        "mode": "NORMAL",
        "label": "目標の文章にして、Normalに戻る"
      }
    ],
    "completion": {
      "requiredCommands": [
        "yiw"
      ]
    },
    "intro": "`ciw` で単語を丸ごと書き換えたね。じゃあ、同じ範囲をコピーするには、どのキーを替えるといいかな？",
    "hints": [
      "単語全体を指す `iw` はそのまま。最初のキーを思い出そう。",
      "コピーの `y` と `iw` で `yiw`。`$` で行末まで進み、`p` で後ろに貼ろう。",
      "yiw$p"
    ],
    "feedback": "`ciw` は書き換え、`yiw` はコピー。最初のキーを替えて同じ範囲を使えたね！",
    "referenceSolutions": [
      "yiw$p"
    ],
    "scoringPolicy": "practice"
  },
  {
    "id": "vim.delete-a-word",
    "revision": 1,
    "order": 41,
    "chapterId": 8,
    "chapter": "意味のあるまとまり",
    "title": "単語と空白を扱う",
    "kind": "guided",
    "prerequisites": [
      "vim.yank-inner-word"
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
    "intro": "今度は red の後ろの空白も消そう。`d` に続けて、単語と隣の空白を指す `aw` を押すよ。",
    "explanation": "最初の `d` が「削除」、次の `aw` が「単語と隣の空白」。操作を決めてから、範囲を指定するよ。",
    "hints": [
      "blue の前に空白が残らないようにしよう。",
      "red の途中から `daw` で単語と空白をまとめて消せるよ。",
      "daw"
    ],
    "feedback": "単語と隣の空白をまとめて消せたね。",
    "referenceSolutions": [
      "daw"
    ],
    "scoringPolicy": "practice"
  },
  {
    "id": "vim.change-quotes",
    "revision": 2,
    "order": 42,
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
      "text": "say \"old name\"",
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
    "intro": "引用符を残して、内側の2語を new に変えよう。`c` に続けて `i` と `\"` を押すよ。",
    "explanation": "`c` は書き換え、`i` は内側。最後の `\"` でどの記号の内側かを指定するよ。",
    "hints": [
      "単語の途中からでも、引用符の内側をまとめて指定できるよ。",
      "`ci\"` で引用符の中身を消し、new と入力して `Esc` で戻ろう。",
      "ci\"new<Esc>"
    ],
    "feedback": "引用符を残して、中の2語だけを書き換えられたね。",
    "referenceSolutions": [
      "ci\"new<Esc>"
    ],
    "scoringPolicy": "practice"
  },
  {
    "id": "vim.change-parentheses",
    "revision": 2,
    "order": 43,
    "chapterId": 8,
    "chapter": "意味のあるまとまり",
    "title": "括弧の中だけ変更",
    "kind": "guided",
    "prerequisites": [
      "vim.change-quotes"
    ],
    "objectives": "括弧の中だけ変更",
    "introducedCommands": [
      "ci("
    ],
    "initialState": {
      "text": "sum(a, b)",
      "cursor": 4,
      "mode": "NORMAL",
      "selection": null
    },
    "checkpoints": [
      {
        "text": "sum(x)",
        "mode": "NORMAL",
        "label": "目標の文章にして、Normalに戻る"
      }
    ],
    "completion": {
      "requiredCommands": [
        "ci("
      ]
    },
    "intro": "丸括弧を残して、中を x にしよう。`c` の後に `i` と `(` を押すよ。",
    "hints": [
      "カンマも空白も丸括弧の中にあるね。",
      "`ci(` で括弧の中身を消し、x と入力して `Esc` で戻ろう。",
      "ci(x<Esc>"
    ],
    "feedback": "丸括弧の内側を一度に書き換えられたね。",
    "referenceSolutions": [
      "ci(x<Esc>"
    ],
    "scoringPolicy": "practice"
  },
  {
    "id": "vim.change-brackets",
    "revision": 1,
    "order": 44,
    "chapterId": 8,
    "chapter": "意味のあるまとまり",
    "title": "角括弧の中を書き換える",
    "kind": "guided",
    "discovery": true,
    "prerequisites": [
      "vim.change-parentheses"
    ],
    "objectives": "角括弧の中を書き換える",
    "introducedCommands": [
      "ci["
    ],
    "initialState": {
      "text": "item[12]",
      "cursor": 4,
      "mode": "NORMAL",
      "selection": null
    },
    "checkpoints": [
      {
        "text": "item[3]",
        "mode": "NORMAL",
        "label": "目標の文章にして、Normalに戻る"
      }
    ],
    "completion": {
      "requiredCommands": [
        "ci["
      ]
    },
    "intro": "丸括弧の中なら `ci(` だったね。角括弧の中の 12 を 3 に変えるなら、最後はどのキーかな？",
    "hints": [
      "今カーソルがあるのは、左の角括弧だよ。",
      "`ci` の後に `[` を押して、3 と入力しよう。最後は `Esc` だよ。",
      "ci[3<Esc>"
    ],
    "feedback": "`ci` に続ける記号で、どの括弧の内側を書き換えるかを選べたね。",
    "referenceSolutions": [
      "ci[3<Esc>"
    ],
    "scoringPolicy": "practice"
  },
  {
    "id": "vim.objects-review",
    "revision": 1,
    "order": 45,
    "chapterId": 8,
    "chapter": "意味のあるまとまり",
    "title": "メッセージを書き換える",
    "kind": "review",
    "prerequisites": [
      "vim.change-brackets"
    ],
    "objectives": "メッセージを書き換える",
    "introducedCommands": [],
    "initialState": {
      "text": "print(\"hello world\")",
      "cursor": 8,
      "mode": "NORMAL",
      "selection": null
    },
    "checkpoints": [
      {
        "text": "print(\"hi\")",
        "mode": "NORMAL",
        "label": "目標の文章にして、Normalに戻る"
      }
    ],
    "completion": {
      "requiredCommands": []
    },
    "intro": "表示する言葉を hi に変えよう。",
    "hints": [
      "そのまま残したい記号はどれかな？",
      "`ci\"` なら引用符の中だけを変えられるよ。",
      "ci\"hi<Esc>"
    ],
    "feedback": "引用符も丸括弧も残せたね。",
    "referenceSolutions": [
      "ci\"hi<Esc>"
    ],
    "scoringPolicy": "practice"
  }
];
