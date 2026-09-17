import type { Lesson } from '../types.ts';

export const chapter09: Lesson[] = [
  {
    "id": "vim.find-character",
    "revision": 1,
    "order": 39,
    "chapterId": 9,
    "chapter": "目的の場所を探す",
    "title": "文字まで進む",
    "kind": "guided",
    "prerequisites": [
      "vim.change-parentheses"
    ],
    "objectives": "文字まで進む",
    "introducedCommands": [
      "f",
      ";"
    ],
    "initialState": {
      "text": "a,b,c",
      "cursor": 0,
      "mode": "NORMAL",
      "selection": null
    },
    "checkpoints": [
      {
        "text": "a,b,c",
        "cursor": 1,
        "mode": "NORMAL",
        "label": "1行目・2文字目へ移動"
      },
      {
        "text": "a,b,c",
        "cursor": 3,
        "mode": "NORMAL",
        "label": "1行目・4文字目へ移動"
      }
    ],
    "completion": {
      "requiredCommands": [
        "f",
        ";"
      ]
    },
    "intro": "fの後ろに文字を指定すると、その文字へ移動するよ。;で同じ方向に繰り返そう。",
    "hints": [
      "1行目・2文字目へ移動",
      "f → , → ;。",
      "f,;"
    ],
    "feedback": "目印の文字へ進み、次の同じ文字も探せたね。",
    "referenceSolutions": [
      "f,;"
    ],
    "scoringPolicy": "practice"
  },
  {
    "id": "vim.till-character",
    "revision": 1,
    "order": 40,
    "chapterId": 9,
    "chapter": "目的の場所を探す",
    "title": "文字の手前まで",
    "kind": "guided",
    "prerequisites": [
      "vim.find-character"
    ],
    "objectives": "文字の手前まで",
    "introducedCommands": [
      "t"
    ],
    "initialState": {
      "text": "red:blue",
      "cursor": 0,
      "mode": "NORMAL",
      "selection": null
    },
    "checkpoints": [
      {
        "text": "red:blue",
        "cursor": 2,
        "mode": "NORMAL",
        "label": "1行目・3文字目へ移動"
      }
    ],
    "completion": {
      "requiredCommands": [
        "t"
      ]
    },
    "intro": "tは指定文字の一つ手前まで進むよ。コロンの直前へ移動しよう。",
    "hints": [
      "1行目・3文字目へ移動",
      "f:ならコロン上、t:ならその左のd。",
      "t:"
    ],
    "feedback": "目印の文字の一つ手前に移動できたね。",
    "referenceSolutions": [
      "t:"
    ],
    "scoringPolicy": "practice"
  },
  {
    "id": "vim.search",
    "revision": 1,
    "order": 41,
    "chapterId": 9,
    "chapter": "目的の場所を探す",
    "title": "語句を検索する",
    "kind": "guided",
    "prerequisites": [
      "vim.till-character"
    ],
    "objectives": "語句を検索する",
    "introducedCommands": [
      "search",
      "n",
      "N"
    ],
    "initialState": {
      "text": "cat\ndog\ncat\ncat",
      "cursor": 0,
      "mode": "NORMAL",
      "selection": null
    },
    "checkpoints": [
      {
        "text": "cat\ndog\ncat\ncat",
        "cursor": 8,
        "mode": "NORMAL",
        "label": "3行目・1文字目へ移動"
      },
      {
        "text": "cat\ndog\ncat\ncat",
        "cursor": 12,
        "mode": "NORMAL",
        "label": "4行目・1文字目へ移動"
      },
      {
        "text": "cat\ndog\ncat\ncat",
        "cursor": 8,
        "mode": "NORMAL",
        "label": "3行目・1文字目へ移動"
      }
    ],
    "completion": {
      "requiredCommands": [
        "search",
        "n",
        "N"
      ]
    },
    "intro": "/で語句を入力し、Enterで検索。nで次、Nで反対方向へ進もう。",
    "hints": [
      "3行目・1文字目へ移動",
      "最初の検索は今の位置より先の一致へ進む。",
      "/cat<Enter>nN"
    ],
    "feedback": "語句を検索して、次と前の候補へ移動できたね。",
    "referenceSolutions": [
      "/cat<Enter>nN"
    ],
    "scoringPolicy": "practice"
  },
  {
    "id": "vim.document-boundaries",
    "revision": 1,
    "order": 42,
    "chapterId": 9,
    "chapter": "目的の場所を探す",
    "title": "文章の端へ移動",
    "kind": "guided",
    "prerequisites": [
      "vim.search"
    ],
    "objectives": "文章の端へ移動",
    "introducedCommands": [
      "gg",
      "G"
    ],
    "initialState": {
      "text": "top\nmiddle\nbottom",
      "cursor": 4,
      "mode": "NORMAL",
      "selection": null
    },
    "checkpoints": [
      {
        "text": "top\nmiddle\nbottom",
        "cursor": 0,
        "mode": "NORMAL",
        "label": "1行目・1文字目へ移動"
      },
      {
        "text": "top\nmiddle\nbottom",
        "cursor": 11,
        "mode": "NORMAL",
        "label": "3行目・1文字目へ移動"
      }
    ],
    "completion": {
      "requiredCommands": [
        "gg",
        "G"
      ]
    },
    "intro": "ggで文章の最初へ、Gで最後へ移動しよう。",
    "hints": [
      "1行目・1文字目へ移動",
      "この課題は短いけれど、長い文章でも使える。",
      "ggG"
    ],
    "feedback": "文章の先頭と末尾へ移動できたね。",
    "referenceSolutions": [
      "ggG"
    ],
    "scoringPolicy": "practice"
  },
  {
    "id": "vim.search-review",
    "revision": 1,
    "order": 43,
    "chapterId": 9,
    "chapter": "目的の場所を探す",
    "title": "探して直す",
    "kind": "review",
    "prerequisites": [
      "vim.document-boundaries"
    ],
    "objectives": "探して直す",
    "introducedCommands": [],
    "initialState": {
      "text": "keep\nstatus: old\nkeep",
      "cursor": 0,
      "mode": "NORMAL",
      "selection": null
    },
    "checkpoints": [
      {
        "text": "keep\nstatus: new\nkeep",
        "mode": "NORMAL",
        "label": "目標の文章にして、Normalに戻る"
      }
    ],
    "completion": {
      "requiredCommands": []
    },
    "intro": "oldを検索し、単語全体をnewへ変更しよう。",
    "hints": [
      "目標の文章にして、Normalに戻る",
      "検索の入力はInsertとは別の入力欄。Enterで確定してからciw。",
      "/old<Enter>ciwnew<Esc>"
    ],
    "feedback": "検索で見つけた言葉を書き換えられたね。",
    "referenceSolutions": [
      "/old<Enter>ciwnew<Esc>"
    ],
    "scoringPolicy": "practice"
  }
];
