import type { Lesson } from '../types.ts';

export const chapter11: Lesson[] = [
  {
    "id": "vim.edit-document",
    "revision": 1,
    "order": 49,
    "chapterId": 11,
    "chapter": "総合編集とGolf",
    "title": "文章の仕上げ",
    "kind": "review",
    "prerequisites": [
      "vim.format-review"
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
    "intro": "タイトルの末尾に!を足し、本文を一行にして不要行を削除しよう。",
    "hints": [
      "目標の文章にして、Normalに戻る",
      "行末入力、結合、行削除の組み合わせ。別解でもよい。",
      "A!<Esc>jJjdd"
    ],
    "feedback": "追記・行の結合・削除で文章を仕上げられたね。",
    "referenceSolutions": [
      "A!<Esc>jJjdd"
    ],
    "scoringPolicy": "practice"
  },
  {
    "id": "vim.edit-settings",
    "revision": 1,
    "order": 50,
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
    "intro": "引用符の中身と最後の数字を変更しよう。構文の知識は不要だよ。",
    "hints": [
      "目標の文章にして、Normalに戻る",
      "引用符の内側へ入りci\"。2行目の末尾はr2。各キーは順に押す。",
      "f\"lci\"new<Esc>j$r2"
    ],
    "feedback": "目的の場所を選び、設定の値を更新できたね。",
    "referenceSolutions": [
      "f\"lci\"new<Esc>j$r2"
    ],
    "scoringPolicy": "practice"
  },
  {
    "id": "vim.golf-repeat",
    "revision": 1,
    "order": 51,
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
    "intro": "三つの単語を書き換えよう。解けたら、繰り返しを使って打鍵を減らしてみよう。",
    "hints": [
      "目標の文章にして、Normalに戻る",
      "ciwで最初を変更して、次の単語へw、変更を.。",
      "ciwnew<Esc>w.w."
    ],
    "feedback": "同じ変更を繰り返して、三つの単語を直せたね。",
    "referenceSolutions": [
      "ciwnew<Esc>w.w."
    ],
    "scoringPolicy": "golf",
    "par": 11
  },
  {
    "id": "vim.golf-lines",
    "revision": 1,
    "order": 52,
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
    "intro": "不要なXとYを消そう。選択して消す方法と回数を指定する方法を比べてみよう。",
    "hints": [
      "目標の文章にして、Normalに戻る",
      "Vで2行選択する方法も、2ddで消す方法も有効。",
      "j2dd"
    ],
    "feedback": "必要な行を残して文章を整理できたね。",
    "referenceSolutions": [
      "j2dd"
    ],
    "scoringPolicy": "golf",
    "par": 4
  }
];
