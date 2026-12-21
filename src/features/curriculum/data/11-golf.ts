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
        "label": "title に ! を付け、本文を hello world にする"
      }
    ],
    "completion": {
      "requiredCommands": []
    },
    "intro": "タイトルに ! を付け、本文は hello world の1行にしてください！",
    "hints": [
      "タイトルの末尾、本文の改行、最後の remove に注目です。",
      "`A` で追記し、`J` で本文をつなぎます。不要な行は `dd` で消せます。",
      "A!<Esc>jJjdd"
    ],
    "feedback": "タイトルと本文が1行ずつにまとまりました！",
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
        "label": "name を new に、count を 2 に変える"
      }
    ],
    "completion": {
      "requiredCommands": []
    },
    "intro": "name を new に、count を 2 に変えてください！",
    "hints": [
      "引用符は残します。",
      "`f\"` で引用符へ。`ci\"` で中を書き換え、次の行は `r` で直します。",
      "f\"lci\"new<Esc>j$r2"
    ],
    "feedback": "これで本編は修了です！ 全11章、お疲れさまでした！",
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
        "label": "3つの old を new に変える"
      }
    ],
    "completion": {
      "requiredCommands": []
    },
    "intro": "最初のデモと同じ問題です。3つの old を new に変えてください！",
    "hints": [
      "同じ編集が3回続きます。",
      "`ciw` で最初の単語を直し、`w` で移動して `.` で繰り返します。",
      "ciwnew<Esc>w.w."
    ],
    "feedback": "最初のデモは10打鍵でした。手順比較で見比べてみてください！",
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
        "label": "X と Y の行を消す"
      }
    ],
    "completion": {
      "requiredCommands": []
    },
    "intro": "X と Y の行を消してください！",
    "hints": [
      "真ん中の2行はまとめて消せます。",
      "`V` で2行選んで消す方法と、`2dd` でまとめて消す方法があります。",
      "j2dd"
    ],
    "feedback": "A と B が残りました！ 同じ打鍵数で解ける別の手順も探してみませんか？",
    "referenceSolutions": [
      "j2dd"
    ],
    "scoringPolicy": "golf",
    "par": 4
  }
];
