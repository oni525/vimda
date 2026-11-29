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
        "label": "1行目・2文字目へ移動",
        "guidance": {"tip": "カーソルより右にある最初のカンマを探そう。", "keys": "f,"}
      },
      {
        "text": "a,b,c",
        "cursor": 3,
        "mode": "NORMAL",
        "label": "1行目・4文字目へ移動",
        "guidance": {"tip": "同じ文字を同じ方向にもう一度探そう。", "keys": ";"}
      }
    ],
    "completion": {
      "requiredCommands": [
        "f",
        ";"
      ]
    },
    "intro": "`f` のあとに1文字押すと、同じ行の右にあるその文字へ移動するよ。最初のカンマへ移ってから、`;` で次のカンマへ進もう。",
    "hints": [
      "1行目・2文字目へ移動",
      "`f` → `,` → `;`。",
      "f,;"
    ],
    "feedback": "目印の文字へ移動し、`;` で次の同じ文字も探せたね。",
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
    "intro": "`t` は指定した文字の一つ手前まで進むよ。コロンの直前にある文字へ移動しよう。",
    "hints": [
      "1行目・3文字目へ移動",
      "`f`、`:` ならコロンの上に止まるけれど、`t`、`:` ならその1つ左の文字dに止まるよ。",
      "t:"
    ],
    "feedback": "指定した文字の一つ手前へ移動できたね。",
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
        "label": "3行目・1文字目へ移動",
        "guidance": {"tip": "今いる場所の次に現れるcatを検索しよう。", "keys": "/cat<Enter>"}
      },
      {
        "text": "cat\ndog\ncat\ncat",
        "cursor": 12,
        "mode": "NORMAL",
        "label": "4行目・1文字目へ移動",
        "guidance": {"tip": "次のcatへ進もう。", "keys": "n"}
      },
      {
        "text": "cat\ndog\ncat\ncat",
        "cursor": 8,
        "mode": "NORMAL",
        "label": "3行目・1文字目へ移動",
        "guidance": {"tip": "反対方向へ進み、一つ前のcatへ戻ろう。", "keys": "N"}
      }
    ],
    "completion": {
      "requiredCommands": [
        "search",
        "n",
        "N"
      ]
    },
    "intro": "`/` に続けて語句を入力し、`Enter` で検索するよ。catを検索したあと、`n` で次へ進み、`N` で一つ前へ戻ろう。",
    "hints": [
      "3行目・1文字目へ移動",
      "`/` に続けてcatと打ち、`Enter` で最初の検索ができるよ。`n` で次、`N` で反対方向へ進もう。",
      "/cat<Enter>nN"
    ],
    "feedback": "語句を検索して、`n` と `N` で前後の候補へ移動できたね。",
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
        "label": "1行目・1文字目へ移動",
        "guidance": {"tip": "文章の先頭へ移動しよう。", "keys": "gg"}
      },
      {
        "text": "top\nmiddle\nbottom",
        "cursor": 11,
        "mode": "NORMAL",
        "label": "3行目・1文字目へ移動",
        "guidance": {"tip": "文章の末尾へ移動しよう。", "keys": "G"}
      }
    ],
    "completion": {
      "requiredCommands": [
        "gg",
        "G"
      ]
    },
    "intro": "`g` を2回押すと文章の最初の行へ、大文字の `G` を押すと最後の行へ移動できるよ。先頭へ行ってから末尾へ移ろう。",
    "hints": [
      "1行目・1文字目へ移動",
      "`g` を2回押すと文章の先頭、大文字の `G` を押すと文章の末尾へ移動できるよ。",
      "ggG"
    ],
    "feedback": "文章の先頭行と末尾行へ大きく移動できたね。",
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
      "検索の入力はInsertとは別の入力欄だよ。語句を打って `Enter` で移動できたら、単語全体を書き換える操作でnewに変えよう。",
      "/old<Enter>ciwnew<Esc>"
    ],
    "feedback": "検索で見つけた単語を、目標の言葉に書き換えられたね。",
    "referenceSolutions": [
      "/old<Enter>ciwnew<Esc>"
    ],
    "scoringPolicy": "practice"
  }
];
