import type { Lesson } from '../types.ts';

export const chapter09: Lesson[] = [
  {
    "id": "vim.find-character",
    "revision": 1,
    "order": 46,
    "chapterId": 9,
    "chapter": "目的の場所を探す",
    "title": "文字まで進む",
    "kind": "guided",
    "prerequisites": [
      "vim.objects-review"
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
        "guidance": {
          "clue": "a と b の間にある記号を探します。",
          "tip": "`f` の後にカンマを押します。",
          "keys": "f,"
        }
      },
      {
        "text": "a,b,c",
        "cursor": 3,
        "mode": "NORMAL",
        "label": "1行目・4文字目へ移動",
        "guidance": {
          "intro": "`;` で次のカンマに移動しましょう！",
          "clue": "今度は b と c の間にある記号です。",
          "tip": "セミコロンの `;` だけを押せば、次のカンマに移動できます。",
          "keys": ";"
        }
      }
    ],
    "completion": {
      "requiredCommands": [
        "f",
        ";"
      ]
    },
    "intro": "右にあるカンマへ移るには、`f` の後に `,` を押します！",
    "hints": [
      "a と b の間の記号を探します。",
      "`f` のあとに `,` を押し、`;` で次のカンマに進みます。",
      "f,;"
    ],
    "feedback": "`;` で直前の `f` と同じ文字をもう一度探せます。",
    "referenceSolutions": [
      "f,;"
    ],
    "scoringPolicy": "practice"
  },
  {
    "id": "vim.till-character",
    "revision": 1,
    "order": 47,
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
    "intro": "`t` は指定した文字の1つ手前で止まります。コロンの直前に移動しましょう！",
    "hints": [
      "目標は red の d です。",
      "`f:` はコロンの上、`t:` はコロンの1つ手前で止まります。",
      "t:"
    ],
    "feedback": "`t:` ならコロンの手前で止まります。区切りを残したいときに使えます！",
    "referenceSolutions": [
      "t:"
    ],
    "scoringPolicy": "practice"
  },
  {
    "id": "vim.change-field",
    "revision": 1,
    "order": 48,
    "chapterId": 9,
    "chapter": "目的の場所を探す",
    "title": "区切りを残して書き換える",
    "kind": "guided",
    "discovery": true,
    "prerequisites": [
      "vim.till-character"
    ],
    "objectives": "区切りを残して書き換える",
    "introducedCommands": [
      "countFind",
      "ct,"
    ],
    "initialState": {
      "text": "id,v1,old name,Tokyo",
      "cursor": 0,
      "mode": "NORMAL",
      "selection": null
    },
    "checkpoints": [
      {
        "text": "id,v1,old name,Tokyo",
        "cursor": 5,
        "mode": "NORMAL",
        "label": "2つ目のカンマに移動",
        "guidance": {
          "tip": "`2`、`f`、`,` の順に押すと、2つ目のカンマに移動できます。",
          "keys": "2f,",
          "clue": "`f` で探す文字にも回数を指定できます。"
        }
      },
      {
        "text": "id,v1,Ana,Tokyo",
        "mode": "NORMAL",
        "label": "old name を Ana に変更",
        "guidance": {
          "tip": "`l` で o に移り、`ct,` の後に Ana と入力して `Esc` です。",
          "keys": "lct,Ana<Esc>",
          "intro": "o に移ったら、`c` にどの移動を組み合わせますか？",
          "clue": "`t` は指定した文字の一つ手前まで進むキーです。"
        }
      }
    ],
    "completion": {
      "requiredCommands": [
        "countFind",
        "ct,"
      ]
    },
    "intro": "`f` に回数を付けて、2つ目のカンマに移動してください！",
    "hints": [
      "old name の直前のカンマです。",
      "`2f,` で2つ目のカンマに移り、1文字右に進むと `ct,` で名前だけを変更できます。",
      "2f,lct,Ana<Esc>"
    ],
    "feedback": "`ct,` は次のカンマの手前までを書き換えるので、区切りが残ります。",
    "referenceSolutions": [
      "2f,lct,Ana<Esc>"
    ],
    "scoringPolicy": "practice"
  },
  {
    "id": "vim.match-pair",
    "revision": 1,
    "order": 49,
    "chapterId": 9,
    "chapter": "目的の場所を探す",
    "title": "対になる括弧を探す",
    "kind": "guided",
    "discovery": true,
    "prerequisites": [
      "vim.change-field"
    ],
    "objectives": "対になる括弧を探す",
    "introducedCommands": [
      "%",
      "d%"
    ],
    "initialState": {
      "text": "a(b(c))d",
      "cursor": 1,
      "mode": "NORMAL",
      "selection": null
    },
    "checkpoints": [
      {
        "text": "a(b(c))d",
        "cursor": 6,
        "mode": "NORMAL",
        "label": "外側の閉じ括弧に移動",
        "guidance": {
          "tip": "開き括弧の上で `%` を押すと、対になる閉じ括弧に移動します。",
          "keys": "%",
          "clue": "d のすぐ左にある閉じ括弧が目標です。"
        }
      },
      {
        "text": "ad",
        "mode": "NORMAL",
        "label": "外側の括弧ごと中身を消す",
        "guidance": {
          "tip": "外側の閉じ括弧の上で `d` に続けて `%` を押します。",
          "keys": "d%",
          "intro": "外側の括弧ごと中身を消しましょう！ `%` の前に何を押しますか？",
          "clue": "`dw` で使った削除のキーに、移動を組み合わせます。"
        }
      }
    ],
    "completion": {
      "requiredCommands": [
        "%",
        "d%"
      ]
    },
    "intro": "`%` で対になる括弧へ移ります。どこに着くでしょう？",
    "hints": [
      "最初の開き括弧と対になるのは、最後の閉じ括弧です。",
      "`%` で対になる括弧に移動し、`d%` で括弧ごと消せます。",
      "%d%"
    ],
    "feedback": "`%` は内側の括弧を飛ばします。`d%` なら外側の括弧までまとめて消せます！",
    "referenceSolutions": [
      "%d%"
    ],
    "scoringPolicy": "practice"
  },
  {
    "id": "vim.search",
    "revision": 1,
    "order": 50,
    "chapterId": 9,
    "chapter": "目的の場所を探す",
    "title": "語句を検索する",
    "kind": "guided",
    "prerequisites": [
      "vim.match-pair"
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
        "guidance": {
          "clue": "今いる場所より後ろにある cat を探します。",
          "tip": "`/` を押し、cat と入力したら `Enter` で確定します。",
          "keys": "/cat<Enter>"
        }
      },
      {
        "text": "cat\ndog\ncat\ncat",
        "cursor": 12,
        "mode": "NORMAL",
        "label": "4行目・1文字目へ移動",
        "guidance": {
          "intro": "`n` で次の cat に移動しましょう！",
          "clue": "cat を打ち直す必要はありません。",
          "tip": "小文字の `n` を押すと、4行目の cat に移動できます。",
          "keys": "n"
        }
      },
      {
        "text": "cat\ndog\ncat\ncat",
        "cursor": 8,
        "mode": "NORMAL",
        "label": "3行目・1文字目へ移動",
        "guidance": {
          "intro": "大文字の `N` で1つ前の cat に戻りましょう！",
          "clue": "次の候補へ進んだキーを大文字にしてください。",
          "tip": "`Shift` を押しながら `n` を押してください。",
          "touchTip": "前の cat に戻るには、大文字の `N` をタップします。",
          "keys": "N"
        }
      }
    ],
    "completion": {
      "requiredCommands": [
        "search",
        "n",
        "N"
      ]
    },
    "intro": "`/` のあとに cat と入力し、`Enter` で**検索**しましょう！",
    "hints": [
      "今の位置より後ろの cat を探します。",
      "`/` で検索し、`n` で次の候補、`N` で前の候補に移動します。",
      "/cat<Enter>nN"
    ],
    "feedback": "同じ語を探すときは、打ち直さずに `n` と `N` で行き来できます。",
    "referenceSolutions": [
      "/cat<Enter>nN"
    ],
    "scoringPolicy": "practice"
  },
  {
    "id": "vim.document-boundaries",
    "revision": 1,
    "order": 51,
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
        "guidance": {
          "clue": "今の行の先頭から、文章全体の先頭へ移動します。",
          "tip": "`g` を続けて2回押してください。",
          "keys": "gg"
        }
      },
      {
        "text": "top\nmiddle\nbottom",
        "cursor": 11,
        "mode": "NORMAL",
        "label": "3行目・1文字目へ移動",
        "guidance": {
          "intro": "大文字の `G` で最後の行に移動しましょう！",
          "clue": "今度は大文字を1回だけ使います。",
          "tip": "`Shift` を押しながら `g` を押します。",
          "touchTip": "最後の行に移るには、大文字の `G` をタップします。",
          "keys": "G"
        }
      }
    ],
    "completion": {
      "requiredCommands": [
        "gg",
        "G"
      ]
    },
    "intro": "小文字の `g` を2回押して、先頭の top の行に移動しましょう！",
    "hints": [
      "移動先は行の先頭ではなく、文章の先頭です。",
      "`gg` で先頭行、`G` で最終行に移動します。",
      "ggG"
    ],
    "feedback": "先頭行は `gg`、最終行は大文字の `G` です！",
    "referenceSolutions": [
      "ggG"
    ],
    "scoringPolicy": "practice"
  },
  {
    "id": "vim.search-review",
    "revision": 1,
    "order": 52,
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
        "label": "status の値を new に変える"
      }
    ],
    "completion": {
      "requiredCommands": []
    },
    "intro": "status の値を new に変えてください！",
    "hints": [
      "上下の keep は残します。",
      "`/` で old を検索し、`Enter` で確定してから `ciw` で書き換えます。",
      "/old<Enter>ciwnew<Esc>"
    ],
    "feedback": "status の値だけが変わりました！",
    "referenceSolutions": [
      "/old<Enter>ciwnew<Esc>"
    ],
    "scoringPolicy": "practice"
  }
];
