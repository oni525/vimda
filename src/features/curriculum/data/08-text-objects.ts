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
    "intro": "red の途中から、単語全体を big に変えましょう。`c` に続けて `iw` を押します！",
    "hints": [
      "先頭の r に戻る必要はありません。",
      "`ciw` を押し、big と入力して `Esc` で戻ります。",
      "ciwbig<Esc>"
    ],
    "feedback": "`iw` でカーソルのある単語全体を指定できます！",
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
    "intro": "`ciw` は単語の書き換えです。単語をコピーするには、どのキーを変えますか？",
    "hints": [
      "単語を指定する `iw` はそのままです。",
      "コピーは `y` なので `yiw` です。`$` で行末に移動し、`p` で貼り付けます。",
      "yiw$p"
    ],
    "feedback": "同じ `iw` でも、`ciw` なら書き換え、`yiw` ならコピーです！",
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
    "intro": "`d` に続けて `aw` を押し、red と後ろの空白を消しましょう！",
    "explanation": "最初の `d` が「削除」、次の `aw` が「単語と隣の空白」。操作を決めてから、範囲を指定します。",
    "hints": [
      "blue の前に空白が残らないようにします。",
      "red の途中からでも `daw` で単語と空白を消せます。",
      "daw"
    ],
    "feedback": "単語だけなら `iw`、隣の空白も含めるなら `aw` です。",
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
    "intro": "引用符の中だけを new に変えましょう。`c` に続けて `i` と `\"` を押します！",
    "explanation": "`c` は書き換え、`i` は内側。最後の `\"` でどの記号の内側かを指定します。",
    "hints": [
      "2つの単語をまとめて指定できます。",
      "`ci\"` で引用符の中を消し、new と入力して `Esc` で戻ります。",
      "ci\"new<Esc>"
    ],
    "feedback": "`ci\"` なら、中に何語あっても引用符を残して書き換えられます。",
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
    "intro": "丸括弧の中を x に変えましょう。`c` のあとに `i` と `(` を押します！",
    "hints": [
      "カンマも空白も括弧の内側です。",
      "`ci(` で括弧の中を消し、x と入力して `Esc` で戻ります。",
      "ci(x<Esc>"
    ],
    "feedback": "`ci(` なら、関数名と丸括弧はそのままで引数だけを変えられます。",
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
    "intro": "丸括弧の中なら `ci(` です。角括弧の中の 12 を 3 に変えるには、最後に何を押しますか？",
    "hints": [
      "カーソルは左の角括弧にあります。",
      "`ci` のあとに `[` を押し、3 と入力して `Esc` で戻ります。",
      "ci[3<Esc>"
    ],
    "feedback": "`ci` の次の記号で、どの括弧の中を書き換えるかが決まります！",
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
    "intro": "表示する文字を hi に変えてください！",
    "hints": [
      "丸括弧も引用符も残します。",
      "`ci\"` なら引用符の中だけを書き換えられます。",
      "ci\"hi<Esc>"
    ],
    "feedback": "引用符と丸括弧を残して、表示する文字だけが変わりました！",
    "referenceSolutions": [
      "ci\"hi<Esc>"
    ],
    "scoringPolicy": "practice"
  }
];
