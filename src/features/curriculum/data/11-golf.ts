import type { Lesson } from '../types.ts';

export const chapter11: Lesson[] = [
  {
    "id": "vim.edit-document",
    "revision": 1,
    "order": 61,
    "chapterId": 11,
    "chapter": "総合編集とGolf",
    "title": "文章の仕上げ",
    "kind": "review",
    "prerequisites": [
      "vim.repeat-review"
    ],
    "objectives": "文章の仕上げ",
    "introducedCommands": [],
    "initialState": {
      "text": "title\nhello\nworld\nremove",
      "cursor": 0,
      "mode": "NORMAL",
      "selection": null
    },
    "checkpoints": [
      {
        "text": "title!\nhello world",
        "mode": "NORMAL",
        "label": "目標の文章にして、Normalに戻る"
      }
    ],
    "completion": {
      "requiredCommands": []
    },
    "intro": "タイトルに感嘆符を付けて、本文は hello world の1行だけにしよう。",
    "hints": [
      "タイトルの末尾と、本文の改行、最後の remove の行に注目しよう。",
      "`A` で行末に追記し、本文の2行を `J` でつなごう。不要な行は `dd` で消せるよ。",
      "A!<Esc>jJjdd"
    ],
    "feedback": "タイトルと本文が1行ずつにまとまったね。",
    "referenceSolutions": [
      "A!<Esc>jJjdd"
    ],
    "scoringPolicy": "practice"
  },
  {
    "id": "vim.edit-settings",
    "revision": 1,
    "order": 62,
    "chapterId": 11,
    "chapter": "総合編集とGolf",
    "title": "設定文の更新",
    "kind": "review",
    "prerequisites": [
      "vim.edit-document"
    ],
    "objectives": "設定文の更新",
    "introducedCommands": [],
    "initialState": {
      "text": "name=\"old\"\ncount=1",
      "cursor": 0,
      "mode": "NORMAL",
      "selection": null
    },
    "checkpoints": [
      {
        "text": "name=\"new\"\ncount=2",
        "mode": "NORMAL",
        "label": "目標の文章にして、Normalに戻る"
      }
    ],
    "completion": {
      "requiredCommands": []
    },
    "intro": "name を new に、count を 2 にしよう。",
    "hints": [
      "引用符は残してね。",
      "`f\"` で引用符を探し、中に移って `ci\"`。次の行の末尾は `r` で直せるよ。",
      "f\"lci\"new<Esc>j$r2"
    ],
    "feedback": "2つの値を更新できたね。これで本編は修了だよ！",
    "referenceSolutions": [
      "f\"lci\"new<Esc>j$r2"
    ],
    "scoringPolicy": "practice"
  },
  {
    "id": "vim.golf-repeat",
    "revision": 1,
    "order": 63,
    "chapterId": 11,
    "chapter": "総合編集とGolf",
    "title": "同じ修正を繰り返す",
    "kind": "golf",
    "prerequisites": [
      "vim.edit-settings"
    ],
    "objectives": "同じ修正を繰り返す",
    "introducedCommands": [],
    "initialState": {
      "text": "old old old",
      "cursor": 0,
      "mode": "NORMAL",
      "selection": null
    },
    "checkpoints": [
      {
        "text": "new new new",
        "mode": "NORMAL",
        "label": "目標の文章にして、Normalに戻る"
      }
    ],
    "completion": {
      "requiredCommands": []
    },
    "intro": "導入のデモと同じ問題だよ。今度は君の手で、3つの old を new に変えてみよう！ 目安は11打鍵だよ。",
    "hints": [
      "同じ変更が3回続くね。最初の変更を次にも使えないかな？",
      "`ciw` で最初の単語を直したら、`w` で次の単語に移って `.` で繰り返せるよ。",
      "ciwnew<Esc>w.w."
    ],
    "feedback": "3つの単語をすべて new に変えられたね。",
    "referenceSolutions": [
      "ciwnew<Esc>w.w."
    ],
    "scoringPolicy": "golf",
    "par": 11
  },
  {
    "id": "vim.golf-lines",
    "revision": 1,
    "order": 64,
    "chapterId": 11,
    "chapter": "総合編集とGolf",
    "title": "自分の解き方を選ぶ",
    "kind": "golf",
    "prerequisites": [
      "vim.edit-settings"
    ],
    "objectives": "自分の解き方を選ぶ",
    "introducedCommands": [],
    "initialState": {
      "text": "A\nX\nY\nB",
      "cursor": 0,
      "mode": "NORMAL",
      "selection": null
    },
    "checkpoints": [
      {
        "text": "A\nB",
        "mode": "NORMAL",
        "label": "目標の文章にして、Normalに戻る"
      }
    ],
    "completion": {
      "requiredCommands": []
    },
    "intro": "X と Y の行を消そう。何通りの解き方を思いつくかな？",
    "hints": [
      "真ん中の2行をまとめて消す方法を考えてみよう。",
      "`V` で2行選んで消す方法も、`2dd` でまとめて消す方法もあるよ。",
      "j2dd"
    ],
    "feedback": "A と B だけが残ったね！ 別の手順でも同じ打鍵数で解けるかな？",
    "referenceSolutions": [
      "j2dd"
    ],
    "scoringPolicy": "golf",
    "par": 4
  }
];
