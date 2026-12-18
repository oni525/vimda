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
    "intro": "タイトルの末尾に `!` を足し、本文を1行につなげて不要なremoveの行を削除しよう。",
    "hints": [
      "目標の文章にして、Normalに戻る",
      "行末への追記、2つの行をつなぐ操作、1行の削除を組み合わせよう。やり方は1つだけではないよ。",
      "A!<Esc>jJjdd"
    ],
    "feedback": "追記・行の結合・不要行の削除で文章を仕上げられたね。",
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
    "intro": "1行目の引用符の中身と、2行目の最後の数字を変更しよう。",
    "hints": [
      "目標の文章にして、Normalに戻る",
      "1行目は引用符の内側へ移って中身だけを書き換えよう。2行目は末尾へ移動して最後の数字を置き換えると早いよ。",
      "f\"lci\"new<Esc>j$r2"
    ],
    "feedback": "目的の場所へ移動して、設定の値を更新できたね。",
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
    "intro": "導入のデモで見せた編集だよ！ 三つの old を new に書き換えよう。今度は君の手で11打鍵に挑戦してみよう！",
    "hints": [
      "目標の文章にして、Normalに戻る",
      "1つ目の単語をまとめて書き換えて `Esc` で戻ったら、次の単語へ移動して `.` で同じ変更を繰り返せるよ。",
      "ciwnew<Esc>w.w."
    ],
    "feedback": "三つの単語をすべてnewに書き換えられたね。",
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
      "`V` で2行選んで消す方法も、`2`、`d`、`d` の順に押して消す方法もあるよ。",
      "j2dd"
    ],
    "feedback": "不要な2行を消して、必要な行だけを残せたね。",
    "referenceSolutions": [
      "j2dd"
    ],
    "scoringPolicy": "golf",
    "par": 4
  }
];
