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
          "clue": "a と b の間にある記号を探そう。",
          "tip": "`f` の後にカンマを押そう。",
          "keys": "f,"
        }
      },
      {
        "text": "a,b,c",
        "cursor": 3,
        "mode": "NORMAL",
        "label": "1行目・4文字目へ移動",
        "guidance": {
          "intro": "`;` でもう一度同じ文字を探せるよ。次のカンマに移ろう。",
          "clue": "今度は b と c の間にある記号だよ。",
          "tip": "セミコロンの `;` だけを押せば、次のカンマに移れるよ。",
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
    "intro": "`f` に続けて1文字押すと、同じ行の右側でその文字を探せるよ。最初のカンマに移ろう。",
    "hints": [
      "a と b の間にある記号を探そう。",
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
    "intro": "`t` は指定した文字の一つ手前まで進むよ。コロンの直前にある文字へ移動しよう。",
    "hints": [
      "red の最後の d が目標だよ。",
      "`f:` ならコロンの上、`t:` ならコロンの1つ左で止まるよ。",
      "t:"
    ],
    "feedback": "指定した文字の一つ手前へ移動できたね。",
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
          "tip": "`2`、`f`、`,` の順に押すと、2つ目のカンマに移動できるよ。",
          "keys": "2f,",
          "clue": "`f` で探す文字にも回数を指定できるよ。"
        }
      },
      {
        "text": "id,v1,Ana,Tokyo",
        "mode": "NORMAL",
        "label": "old name を Ana に変更",
        "guidance": {
          "tip": "`l` で o に移り、`ct,` でカンマの手前まで消そう。Ana と入力して `Esc` で戻ろう。",
          "keys": "lct,Ana<Esc>",
          "intro": "o に移って、次のカンマの手前まで書き換えよう。`c` にどんな移動を組み合わせればいいかな？",
          "clue": "`t` は指定した文字の一つ手前まで進むキーだよ。"
        }
      }
    ],
    "completion": {
      "requiredCommands": [
        "countFind",
        "ct,"
      ]
    },
    "intro": "カンマで区切られた名前を直そう。まずは `f` に回数を付けて、2つ目のカンマに移動できるかな？",
    "hints": [
      "old name の直前のカンマを目指そう。",
      "`2f,` で2つ目のカンマに移動。次の文字に進んだら、`ct,` で次のカンマの手前まで書き換えられるよ。",
      "2f,lct,Ana<Esc>"
    ],
    "feedback": "`c` に `t,` を組み合わせると、カンマを残して1項目だけ書き換えられるね。",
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
          "tip": "開き括弧の上で `%` を押すと、対になる閉じ括弧に移るよ。",
          "keys": "%",
          "clue": "d のすぐ左にある閉じ括弧が目標だよ。"
        }
      },
      {
        "text": "ad",
        "mode": "NORMAL",
        "label": "外側の括弧ごと中身を消す",
        "guidance": {
          "tip": "外側の閉じ括弧の上で `d` に続けて `%` を押そう。",
          "keys": "d%",
          "intro": "今度は対になる開き括弧まで、括弧ごと消そう。`%` の前にどのキーを押すといいかな？",
          "clue": "`dw` で使った削除のキーに、移動を組み合わせよう。"
        }
      }
    ],
    "completion": {
      "requiredCommands": [
        "%",
        "d%"
      ]
    },
    "intro": "括弧の上で `%` を押すと、対になる括弧に移るよ。どちらの閉じ括弧に着くかな？",
    "hints": [
      "最初の開き括弧と対になるのは、最後の閉じ括弧だよ。",
      "`%` で対になる括弧に移り、`d%` で括弧ごと消せるよ。",
      "%d%"
    ],
    "feedback": "内側にも括弧があったけど、外側の一組を目印にまとめて消せたね。",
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
          "clue": "今いる場所より後ろにある cat を探すよ。",
          "tip": "`/` を押し、cat と入力したら `Enter` で確定しよう。",
          "keys": "/cat<Enter>"
        }
      },
      {
        "text": "cat\ndog\ncat\ncat",
        "cursor": 12,
        "mode": "NORMAL",
        "label": "4行目・1文字目へ移動",
        "guidance": {
          "intro": "`n` でもう一度同じ語句を探せるよ。次の cat に進もう。",
          "clue": "さっき入力した cat はもう一度入力しなくていいよ。",
          "tip": "小文字の `n` を押すと、4行目の cat に移れるよ。",
          "keys": "n"
        }
      },
      {
        "text": "cat\ndog\ncat\ncat",
        "cursor": 8,
        "mode": "NORMAL",
        "label": "3行目・1文字目へ移動",
        "guidance": {
          "intro": "大文字の `N` なら逆方向に探せるよ。1つ前の cat に戻ろう。",
          "clue": "次の候補へ進んだキーを大文字にしてみよう。",
          "tip": "Shift を押しながら `n` を押してみよう。",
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
    "intro": "`/` に続けて語句を入力し、`Enter` で検索できるよ。次の cat を探そう。",
    "hints": [
      "今いる場所より後ろにある cat を探すよ。",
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
          "clue": "今の行の先頭から、文章全体の先頭へ移ろう。",
          "tip": "`g` を続けて2回押してみよう。",
          "keys": "gg"
        }
      },
      {
        "text": "top\nmiddle\nbottom",
        "cursor": 11,
        "mode": "NORMAL",
        "label": "3行目・1文字目へ移動",
        "guidance": {
          "intro": "大文字の `G` を押すと、最後の行に移れるよ。bottom の行まで進もう。",
          "clue": "今度は大文字を1回だけ使うよ。",
          "tip": "Shift を押しながら `g` を押そう。",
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
    "intro": "小文字の `g` を2回押すと、文章の先頭行に移れるよ。top の行へ行こう。",
    "hints": [
      "今の行の先頭から、文章全体の先頭へ移ろう。",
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
        "label": "目標の文章にして、Normalに戻る"
      }
    ],
    "completion": {
      "requiredCommands": []
    },
    "intro": "status の値を new にしよう。",
    "hints": [
      "上下の keep は残そう。",
      "`/` で old を探して `Enter`。その位置で `ciw` が使えるよ。",
      "/old<Enter>ciwnew<Esc>"
    ],
    "feedback": "status の値だけが変わったね。",
    "referenceSolutions": [
      "/old<Enter>ciwnew<Esc>"
    ],
    "scoringPolicy": "practice"
  }
];
