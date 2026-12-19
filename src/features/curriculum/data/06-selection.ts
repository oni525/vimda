import type { Lesson } from '../types.ts';

export const chapter06: Lesson[] = [
  {
    "id": "vim.select-characters",
    "revision": 1,
    "order": 22,
    "chapterId": 6,
    "chapter": "選択して操作する",
    "title": "文字の範囲を選ぶ",
    "kind": "guided",
    "prerequisites": [
      "vim.append-review"
    ],
    "objectives": "文字の範囲を選ぶ",
    "introducedCommands": [
      "v"
    ],
    "initialState": {
      "text": "red blue",
      "cursor": 0,
      "mode": "NORMAL",
      "selection": null
    },
    "checkpoints": [
      {
        "text": "red blue",
        "selection": {
          "from": 0,
          "to": 3
        },
        "mode": "VISUAL",
        "label": "red の3文字を選択",
        "guidance": {"tip": "`v` で選び始めたら、`l` で d まで進みます。", "keys": "vll"}
      },
      {
        "text": "red blue",
        "selection": null,
        "mode": "NORMAL",
        "label": "選択を解除",
        "guidance": {"tip": "`Esc` で文字を残したまま選択を解除します。", "keys": "<Esc>"}
      }
    ],
    "completion": {
      "requiredCommands": [
        "v",
        "Esc"
      ]
    },
    "intro": "`v` で**範囲選択**を始めます。red を選んだら `Esc` で解除してください！",
    "hints": [
      "最初の r も選択範囲に入ります。",
      "`v` のあとに `l` を2回押すと3文字選べます。",
      "vll<Esc>"
    ],
    "feedback": "選択中は VISUAL、解除すると NORMAL に戻ります。",
    "referenceSolutions": [
      "vll<Esc>"
    ],
    "scoringPolicy": "practice"
  },
  {
    "id": "vim.delete-selection",
    "revision": 1,
    "order": 23,
    "chapterId": 6,
    "chapter": "選択して操作する",
    "title": "選んだ文字を消す",
    "kind": "guided",
    "prerequisites": [
      "vim.select-characters"
    ],
    "objectives": "選んだ文字を消す",
    "introducedCommands": [
      "d"
    ],
    "initialState": {
      "text": "redXX blue",
      "cursor": 3,
      "mode": "NORMAL",
      "selection": null
    },
    "checkpoints": [
      {
        "text": "red blue",
        "mode": "NORMAL",
        "label": "XX だけを消す"
      }
    ],
    "completion": {
      "requiredCommands": [
        "v",
        "d"
      ]
    },
    "intro": "余分な XX を選んで `d` で消しましょう！",
    "hints": [
      "後ろの空白は残します。",
      "`v` で最初の X を選び、`l` で次の X まで広げて `d` を押します。",
      "vld"
    ],
    "feedback": "XX だけが消えました！",
    "referenceSolutions": [
      "vld"
    ],
    "scoringPolicy": "practice"
  },
  {
    "id": "vim.change-selection",
    "revision": 1,
    "order": 24,
    "chapterId": 6,
    "chapter": "選択して操作する",
    "title": "選んだ文字を書き換える",
    "kind": "guided",
    "prerequisites": [
      "vim.delete-selection"
    ],
    "objectives": "選んだ文字を書き換える",
    "introducedCommands": [
      "c"
    ],
    "initialState": {
      "text": "red fox",
      "cursor": 0,
      "mode": "NORMAL",
      "selection": null
    },
    "checkpoints": [
      {
        "text": "big fox",
        "mode": "NORMAL",
        "label": "red を big に書き換える"
      }
    ],
    "completion": {
      "requiredCommands": [
        "v",
        "c"
      ]
    },
    "intro": "red を選んで `c` を押すと、選んだ部分を書き換えられます。big に変えましょう！",
    "hints": [
      "fox の前の空白は残します。",
      "`v` で選択を始め、d まで進みます。`c` を押して big と入力し、`Esc` で戻ります。",
      "vllcbig<Esc>"
    ],
    "feedback": "選択範囲を消すなら `d`、書き換えるなら `c` です！",
    "referenceSolutions": [
      "vllcbig<Esc>"
    ],
    "scoringPolicy": "practice"
  },
  {
    "id": "vim.yank-characters",
    "revision": 1,
    "order": 25,
    "chapterId": 6,
    "chapter": "選択して操作する",
    "title": "文字をコピーする",
    "kind": "guided",
    "prerequisites": [
      "vim.change-selection"
    ],
    "objectives": "文字をコピーする",
    "introducedCommands": [
      "y",
      "p"
    ],
    "initialState": {
      "text": "go:",
      "cursor": 0,
      "mode": "NORMAL",
      "selection": null
    },
    "checkpoints": [
      {
        "text": "go:go",
        "mode": "NORMAL",
        "label": "コロンの後ろにも go を置く"
      }
    ],
    "completion": {
      "requiredCommands": [
        "v",
        "y",
        "p"
      ]
    },
    "intro": "go を選んで `y` でコピーし、コロンの位置で `p` を押して貼り付けましょう！",
    "hints": [
      "コピーするのは最初の2文字です。",
      "`v` と `l` で go を選び、`y` でコピーします。`$` で行末に移動し、`p` を押します。",
      "vly$p"
    ],
    "feedback": "文字をコピーした場合、`p` でカーソルの後ろに貼り付けられます。",
    "referenceSolutions": [
      "vly$p"
    ],
    "scoringPolicy": "practice"
  },
  {
    "id": "vim.review-character-selection",
    "revision": 2,
    "order": 26,
    "chapterId": 6,
    "chapter": "選択して操作する",
    "title": "余分な文字と足りない文字",
    "kind": "review",
    "prerequisites": [
      "vim.yank-characters"
    ],
    "objectives": "余分な文字と足りない文字",
    "introducedCommands": [],
    "initialState": {
      "text": "XX red:",
      "cursor": 0,
      "mode": "NORMAL",
      "selection": null
    },
    "checkpoints": [
      {
        "text": "red:red",
        "mode": "NORMAL",
        "label": "コロンの両側を red にする"
      }
    ],
    "completion": {
      "requiredCommands": []
    },
    "intro": "先頭の XX と空白を消し、コロンの両側を red にしてください！",
    "hints": [
      "左の red を右にも使えます。",
      "`v` で選び、削除は `d`、コピーは `y` です。行末で `p` を押します。",
      "vlldvlly$p"
    ],
    "feedback": "コロンの両側が red でそろいました！",
    "referenceSolutions": [
      "vlldvlly$p"
    ],
    "scoringPolicy": "practice"
  },
  {
    "id": "vim.move-line",
    "revision": 1,
    "order": 27,
    "chapterId": 6,
    "chapter": "選択して操作する",
    "title": "行を移動する",
    "kind": "guided",
    "prerequisites": [
      "vim.review-character-selection"
    ],
    "objectives": "行を移動する",
    "introducedCommands": [
      "V"
    ],
    "initialState": {
      "text": "A\nB\nC",
      "cursor": 0,
      "mode": "NORMAL",
      "selection": null
    },
    "checkpoints": [
      {
        "text": "B\nA\nC",
        "mode": "NORMAL",
        "label": "A の行を B の下に移す"
      }
    ],
    "completion": {
      "requiredCommands": [
        "V",
        "d",
        "p"
      ]
    },
    "intro": "大文字の `V` で**行全体**を選びます。A の行を `d` で切り取り、`p` で B の下に貼り付けましょう！",
    "hints": [
      "A を切り取ると B が先頭に来ます。",
      "`V` と `d` で A の行を切り取り、その位置で `p` を押します。",
      "Vdp"
    ],
    "feedback": "行を切り取った場合、`p` で今の行の下に貼り付けられます。",
    "referenceSolutions": [
      "Vdp"
    ],
    "scoringPolicy": "practice"
  },
  {
    "id": "vim.put-before",
    "revision": 1,
    "order": 28,
    "chapterId": 6,
    "chapter": "選択して操作する",
    "title": "上に貼り付ける",
    "kind": "guided",
    "prerequisites": [
      "vim.move-line"
    ],
    "objectives": "上に貼り付ける",
    "introducedCommands": [
      "P"
    ],
    "initialState": {
      "text": "red\nblue",
      "cursor": 4,
      "mode": "NORMAL",
      "selection": null
    },
    "checkpoints": [
      {
        "text": "blue\nred\nblue",
        "mode": "NORMAL",
        "label": "red の上にも blue の行を置く"
      }
    ],
    "completion": {
      "requiredCommands": [
        "V",
        "y",
        "P"
      ]
    },
    "intro": "blue の行をコピーし、red の行で大文字の `P` を押してみましょう！",
    "hints": [
      "一番下の blue は残します。",
      "`V` と `y` で行をコピーし、`k` で上に移動して `P` を押します。",
      "VykP"
    ],
    "feedback": "行を貼る位置は `p` なら下、`P` なら上です！",
    "referenceSolutions": [
      "VykP"
    ],
    "scoringPolicy": "practice"
  },
  {
    "id": "vim.selection-review",
    "revision": 2,
    "order": 29,
    "chapterId": 6,
    "chapter": "選択して操作する",
    "title": "自分で並べ替える",
    "kind": "review",
    "prerequisites": [
      "vim.put-before"
    ],
    "objectives": "自分で並べ替える",
    "introducedCommands": [],
    "initialState": {
      "text": "one\nthree\ntwo\nfour",
      "cursor": 0,
      "mode": "NORMAL",
      "selection": null
    },
    "checkpoints": [
      {
        "text": "one\ntwo\nthree\nfour",
        "mode": "NORMAL",
        "label": "4行を順番に並べる"
      }
    ],
    "completion": {
      "requiredCommands": []
    },
    "intro": "one から four まで順番に並べてください！",
    "hints": [
      "入れ替えるのは真ん中の2行です。",
      "`V` と `d` で行を切り取り、`p` で下か `P` で上に貼り付けます。",
      "jVdp"
    ],
    "feedback": "隣り合う2行は、片方を切り取って貼り直すだけで入れ替えられます。",
    "referenceSolutions": [
      "jVdp"
    ],
    "scoringPolicy": "practice"
  }
];
