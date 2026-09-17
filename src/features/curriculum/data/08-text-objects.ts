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
    "intro": "単語の途中からでも、cとiwで単語全体を書き換えられるよ。",
    "hints": [
      "目標の文章にして、Normalに戻る",
      "iwは単語の中身。iはここでは入力開始の命令ではない。",
      "ciwbig<Esc>"
    ],
    "feedback": "単語の途中からでも、全体を書き換えられたね。",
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
    "intro": "awは単語と周囲の空白を対象にするよ。redとその後ろの空白を削除しよう。",
    "hints": [
      "目標の文章にして、Normalに戻る",
      "dとaw。空白の取り込みは文脈で変わるので、この例で境界を確認する。",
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
    "intro": "引用符を残して、中身だけを書き換えよう。",
    "hints": [
      "目標の文章にして、Normalに戻る",
      "c + i\"。カーソルは引用符の内側にあるよ。",
      "ci\"new<Esc>"
    ],
    "feedback": "引用符を残して、中身だけを変更できたね。",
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
    "introducedCommands": [],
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
    "intro": "今度は丸括弧の中身をnewに変えよう。",
    "hints": [
      "目標の文章にして、Normalに戻る",
      "中身はi(、変更はc。括弧は残す。",
      "ci(new<Esc>"
    ],
    "feedback": "括弧を残して、中身だけを変更できたね。",
    "referenceSolutions": [
      "ci(new<Esc>"
    ],
    "scoringPolicy": "practice"
  }
];
