import type { Lesson } from '../types.ts';

export const chapter11: Lesson[] = [
  {
    "id": "vim.edit-document",
    "revision": 1,
    "order": 61,
    "chapterId": 11,
    "chapter": "総合編集",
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
    "chapter": "総合編集",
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
  }
];
