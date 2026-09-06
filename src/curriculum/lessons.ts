import type { Lesson } from './types.ts';

export const lessons: Lesson[] = [
  {
    "id": "vim.insert-first",
    "revision": 1,
    "order": 1,
    "chapterId": 1,
    "chapter": "入力する",
    "title": "最初の入力",
    "kind": "guided",
    "prerequisites": [],
    "objectives": "最初の入力",
    "introducedCommands": [
      "i",
      "Esc"
    ],
    "initialState": {
      "text": "cat",
      "cursor": 0,
      "mode": "NORMAL",
      "selection": null
    },
    "checkpoints": [
      {
        "text": "a cat",
        "mode": "NORMAL",
        "label": "目標の文章にして、Normalに戻る"
      }
    ],
    "completion": {
      "requiredCommands": [
        "i",
        "Esc"
      ]
    },
    "intro": "今は移動や編集を指示するNormalモードだよ。iで文字を入力するInsertモードに入り、aとスペースを入力して、Escで戻ろう。",
    "hints": [
      "目標の文章にして、Normalに戻る",
      "i → a → Space → Esc",
      "ia <Esc>"
    ],
    "feedback": "入力を終えてNormalに戻れたね。",
    "referenceSolutions": [
      "ia <Esc>"
    ],
    "scoringPolicy": "practice"
  },
  {
    "id": "vim.insert-review",
    "revision": 1,
    "order": 2,
    "chapterId": 1,
    "chapter": "入力する",
    "title": "自分で入力する",
    "kind": "review",
    "prerequisites": [
      "vim.insert-first"
    ],
    "objectives": "自分で入力する",
    "introducedCommands": [],
    "initialState": {
      "text": "dog",
      "cursor": 0,
      "mode": "NORMAL",
      "selection": null
    },
    "checkpoints": [
      {
        "text": "a dog",
        "mode": "NORMAL",
        "label": "目標の文章にして、Normalに戻る"
      }
    ],
    "completion": {
      "requiredCommands": []
    },
    "intro": "今度は自分で、先頭にaとスペースを足してみよう。最後はNormalに戻ろう。",
    "hints": [
      "目標の文章にして、Normalに戻る",
      "入力を始めるキーはi。終わったらEsc。",
      "ia <Esc>"
    ],
    "feedback": "自分で入力の開始と終了を選べたね。",
    "referenceSolutions": [
      "ia <Esc>"
    ],
    "scoringPolicy": "practice"
  },
  {
    "id": "vim.move-horizontal",
    "revision": 1,
    "order": 3,
    "chapterId": 2,
    "chapter": "カーソルを動かす",
    "title": "左右へ移動",
    "kind": "guided",
    "prerequisites": [
      "vim.insert-review"
    ],
    "objectives": "左右へ移動",
    "introducedCommands": [
      "l",
      "h"
    ],
    "initialState": {
      "text": "a.b.c",
      "cursor": 2,
      "mode": "NORMAL",
      "selection": null
    },
    "checkpoints": [
      {
        "text": "a.b.c",
        "cursor": 4,
        "mode": "NORMAL",
        "label": "1行目・5文字目へ移動"
      },
      {
        "text": "a.b.c",
        "cursor": 0,
        "mode": "NORMAL",
        "label": "1行目・1文字目へ移動"
      }
    ],
    "completion": {
      "requiredCommands": [
        "l",
        "h"
      ]
    },
    "intro": "lは右、hは左。まず右端のcへ、そのあと左端のaへ戻ろう。",
    "hints": [
      "1行目・5文字目へ移動",
      "右へ2回、左へ4回。目印は現在の課題だけを表示する。",
      "llhhhh"
    ],
    "feedback": "左右の目印へ移動できたね。",
    "referenceSolutions": [
      "llhhhh"
    ],
    "scoringPolicy": "practice"
  },
  {
    "id": "vim.move-vertical",
    "revision": 1,
    "order": 4,
    "chapterId": 2,
    "chapter": "カーソルを動かす",
    "title": "上下へ移動",
    "kind": "guided",
    "prerequisites": [
      "vim.move-horizontal"
    ],
    "objectives": "上下へ移動",
    "introducedCommands": [
      "j",
      "k"
    ],
    "initialState": {
      "text": "A\nB\nC",
      "cursor": 0,
      "mode": "NORMAL",
      "selection": null
    },
    "checkpoints": [
      {
        "text": "A\nB\nC",
        "cursor": 4,
        "mode": "NORMAL",
        "label": "3行目・1文字目へ移動"
      },
      {
        "text": "A\nB\nC",
        "cursor": 0,
        "mode": "NORMAL",
        "label": "1行目・1文字目へ移動"
      }
    ],
    "completion": {
      "requiredCommands": [
        "j",
        "k"
      ]
    },
    "intro": "jは下、kは上。Cへ降りてからAへ戻ろう。",
    "hints": [
      "3行目・1文字目へ移動",
      "jを2回、そのあとkを2回。",
      "jjkk"
    ],
    "feedback": "上下に移動して元の場所に戻れたね。",
    "referenceSolutions": [
      "jjkk"
    ],
    "scoringPolicy": "practice"
  },
  {
    "id": "vim.move-tour",
    "revision": 1,
    "order": 5,
    "chapterId": 2,
    "chapter": "カーソルを動かす",
    "title": "目印を巡る",
    "kind": "review",
    "prerequisites": [
      "vim.move-vertical"
    ],
    "objectives": "目印を巡る",
    "introducedCommands": [],
    "initialState": {
      "text": "abc\ndef\nghi",
      "cursor": 0,
      "mode": "NORMAL",
      "selection": null
    },
    "checkpoints": [
      {
        "text": "abc\ndef\nghi",
        "cursor": 10,
        "mode": "NORMAL",
        "label": "3行目・3文字目へ移動"
      },
      {
        "text": "abc\ndef\nghi",
        "cursor": 5,
        "mode": "NORMAL",
        "label": "2行目・2文字目へ移動"
      }
    ],
    "completion": {
      "requiredCommands": []
    },
    "intro": "iの文字へ移動してから、真ん中のeへ行こう。まだ文字は変えないよ。",
    "hints": [
      "3行目・3文字目へ移動",
      "上下はj/k、左右はh/l。文字iと入力キーiは別だよ。",
      "jjllkh"
    ],
    "feedback": "方向を組み合わせて目印を巡れたね。",
    "referenceSolutions": [
      "jjllkh"
    ],
    "scoringPolicy": "practice"
  },
  {
    "id": "vim.move-insert",
    "revision": 1,
    "order": 6,
    "chapterId": 2,
    "chapter": "カーソルを動かす",
    "title": "移動して入力",
    "kind": "review",
    "prerequisites": [
      "vim.move-tour"
    ],
    "objectives": "移動して入力",
    "introducedCommands": [],
    "initialState": {
      "text": "ct",
      "cursor": 0,
      "mode": "NORMAL",
      "selection": null
    },
    "checkpoints": [
      {
        "text": "cat",
        "mode": "NORMAL",
        "label": "目標の文章にして、Normalに戻る"
      }
    ],
    "completion": {
      "requiredCommands": []
    },
    "intro": "tの前にaを入れて、catにしよう。",
    "hints": [
      "目標の文章にして、Normalに戻る",
      "lでtへ移動してからiで入力。",
      "lia<Esc>"
    ],
    "feedback": "移動して、必要な場所に入力できたね。",
    "referenceSolutions": [
      "lia<Esc>"
    ],
    "scoringPolicy": "practice"
  },
  {
    "id": "vim.delete-character",
    "revision": 1,
    "order": 7,
    "chapterId": 3,
    "chapter": "直して戻す",
    "title": "余分な一文字",
    "kind": "guided",
    "prerequisites": [
      "vim.move-insert"
    ],
    "objectives": "余分な一文字",
    "introducedCommands": [
      "x"
    ],
    "initialState": {
      "text": "caat",
      "cursor": 2,
      "mode": "NORMAL",
      "selection": null
    },
    "checkpoints": [
      {
        "text": "cat",
        "mode": "NORMAL",
        "label": "目標の文章にして、Normalに戻る"
      }
    ],
    "completion": {
      "requiredCommands": [
        "x"
      ]
    },
    "intro": "xでカーソルが指している一文字を消そう。",
    "hints": [
      "目標の文章にして、Normalに戻る",
      "今いる2つ目のaが削除対象だよ。",
      "x"
    ],
    "feedback": "カーソルの一文字を削除できたね。",
    "referenceSolutions": [
      "x"
    ],
    "scoringPolicy": "practice"
  },
  {
    "id": "vim.undo",
    "revision": 1,
    "order": 8,
    "chapterId": 3,
    "chapter": "直して戻す",
    "title": "消しすぎても戻せる",
    "kind": "guided",
    "prerequisites": [
      "vim.delete-character"
    ],
    "objectives": "消しすぎても戻せる",
    "introducedCommands": [
      "x",
      "u"
    ],
    "initialState": {
      "text": "cat",
      "cursor": 0,
      "mode": "NORMAL",
      "selection": null
    },
    "checkpoints": [
      {
        "text": "at",
        "mode": "NORMAL",
        "label": "文章を「at」にする"
      },
      {
        "text": "cat",
        "mode": "NORMAL",
        "label": "文章を「cat」にする"
      }
    ],
    "completion": {
      "requiredCommands": [
        "x",
        "u"
      ]
    },
    "intro": "まずxでcを消してみよう。次にuでその編集を取り消そう。",
    "hints": [
      "文章を「at」にする",
      "削除を確認してからu。最初からcatでも完了にはならない。",
      "xu"
    ],
    "feedback": "削除した文字をUndoで取り戻せたね。",
    "referenceSolutions": [
      "xu"
    ],
    "scoringPolicy": "practice"
  },
  {
    "id": "vim.redo",
    "revision": 1,
    "order": 9,
    "chapterId": 3,
    "chapter": "直して戻す",
    "title": "取り消した編集を復元",
    "kind": "guided",
    "prerequisites": [
      "vim.undo"
    ],
    "objectives": "取り消した編集を復元",
    "introducedCommands": [
      "x",
      "u",
      "Ctrl+r"
    ],
    "initialState": {
      "text": "cat",
      "cursor": 0,
      "mode": "NORMAL",
      "selection": null
    },
    "checkpoints": [
      {
        "text": "at",
        "mode": "NORMAL",
        "label": "文章を「at」にする"
      },
      {
        "text": "cat",
        "mode": "NORMAL",
        "label": "文章を「cat」にする"
      },
      {
        "text": "at",
        "mode": "NORMAL",
        "label": "文章を「at」にする"
      }
    ],
    "completion": {
      "requiredCommands": [
        "x",
        "u",
        "Ctrl+r"
      ]
    },
    "intro": "uで戻した編集はCtrlを押しながらrで復元できるよ。",
    "hints": [
      "文章を「at」にする",
      "x → u → Ctrl+r。Ctrl単体は打鍵数に含めない。",
      "xu<C-r>"
    ],
    "feedback": "取り消した編集をRedoで復元できたね。",
    "referenceSolutions": [
      "xu<C-r>"
    ],
    "scoringPolicy": "practice"
  },
  {
    "id": "vim.edit-review",
    "revision": 1,
    "order": 10,
    "chapterId": 3,
    "chapter": "直して戻す",
    "title": "小さな修正",
    "kind": "review",
    "prerequisites": [
      "vim.redo"
    ],
    "objectives": "小さな修正",
    "introducedCommands": [],
    "initialState": {
      "text": "caat",
      "cursor": 0,
      "mode": "NORMAL",
      "selection": null
    },
    "checkpoints": [
      {
        "text": "cat",
        "mode": "NORMAL",
        "label": "目標の文章にして、Normalに戻る"
      }
    ],
    "completion": {
      "requiredCommands": []
    },
    "intro": "余分なaを一つ消そう。移動と削除を自分で選んでね。間違えたらuで戻せるよ。",
    "hints": [
      "目標の文章にして、Normalに戻る",
      "余分なaへ移動してx。両方のaは同じなので別解も認める。",
      "llx"
    ],
    "feedback": "余分な文字を自分で見つけて直せたね。",
    "referenceSolutions": [
      "llx"
    ],
    "scoringPolicy": "practice"
  },
  {
    "id": "vim.replace-character",
    "revision": 1,
    "order": 11,
    "chapterId": 3,
    "chapter": "直して戻す",
    "title": "一文字を置き換える",
    "kind": "guided",
    "prerequisites": [
      "vim.edit-review"
    ],
    "objectives": "一文字を置き換える",
    "introducedCommands": [
      "r"
    ],
    "initialState": {
      "text": "cot",
      "cursor": 1,
      "mode": "NORMAL",
      "selection": null
    },
    "checkpoints": [
      {
        "text": "cat",
        "mode": "NORMAL",
        "label": "目標の文章にして、Normalに戻る"
      }
    ],
    "completion": {
      "requiredCommands": [
        "r"
      ]
    },
    "intro": "rの次に入力した一文字で、カーソルの文字を置き換えるよ。",
    "hints": [
      "目標の文章にして、Normalに戻る",
      "rを押したら置き換え先のa。Insertには入らない。",
      "ra"
    ],
    "feedback": "一文字をNormalのまま置き換えられたね。",
    "referenceSolutions": [
      "ra"
    ],
    "scoringPolicy": "practice"
  },
  {
    "id": "vim.word-start",
    "revision": 1,
    "order": 12,
    "chapterId": 4,
    "chapter": "単語と行を移動する",
    "title": "単語の先頭へ",
    "kind": "guided",
    "prerequisites": [
      "vim.replace-character"
    ],
    "objectives": "単語の先頭へ",
    "introducedCommands": [
      "w",
      "b"
    ],
    "initialState": {
      "text": "red green blue",
      "cursor": 0,
      "mode": "NORMAL",
      "selection": null
    },
    "checkpoints": [
      {
        "text": "red green blue",
        "cursor": 4,
        "mode": "NORMAL",
        "label": "1行目・5文字目へ移動"
      },
      {
        "text": "red green blue",
        "cursor": 10,
        "mode": "NORMAL",
        "label": "1行目・11文字目へ移動"
      },
      {
        "text": "red green blue",
        "cursor": 4,
        "mode": "NORMAL",
        "label": "1行目・5文字目へ移動"
      }
    ],
    "completion": {
      "requiredCommands": [
        "w",
        "b"
      ]
    },
    "intro": "wで次の単語の先頭、bで前の単語の先頭へ移動しよう。",
    "hints": [
      "1行目・5文字目へ移動",
      "green → blue → green。",
      "wwb"
    ],
    "feedback": "単語の先頭を行き来できたね。",
    "referenceSolutions": [
      "wwb"
    ],
    "scoringPolicy": "practice"
  },
  {
    "id": "vim.word-end",
    "revision": 1,
    "order": 13,
    "chapterId": 4,
    "chapter": "単語と行を移動する",
    "title": "単語の末尾へ",
    "kind": "guided",
    "prerequisites": [
      "vim.word-start"
    ],
    "objectives": "単語の末尾へ",
    "introducedCommands": [
      "e"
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
        "cursor": 2,
        "mode": "NORMAL",
        "label": "1行目・3文字目へ移動"
      },
      {
        "text": "red blue",
        "cursor": 7,
        "mode": "NORMAL",
        "label": "1行目・8文字目へ移動"
      }
    ],
    "completion": {
      "requiredCommands": [
        "e"
      ]
    },
    "intro": "eは単語の末尾に移動するよ。redの末尾、そのあとblueの末尾へ進もう。",
    "hints": [
      "1行目・3文字目へ移動",
      "末尾にいるときのeは次の単語の末尾へ進む。",
      "ee"
    ],
    "feedback": "単語の末尾を目印に移動できたね。",
    "referenceSolutions": [
      "ee"
    ],
    "scoringPolicy": "practice"
  },
  {
    "id": "vim.line-boundaries",
    "revision": 1,
    "order": 14,
    "chapterId": 4,
    "chapter": "単語と行を移動する",
    "title": "行の端と本文の先頭",
    "kind": "guided",
    "prerequisites": [
      "vim.word-end"
    ],
    "objectives": "行の端と本文の先頭",
    "introducedCommands": [
      "0",
      "^",
      "$"
    ],
    "initialState": {
      "text": "  red blue",
      "cursor": 5,
      "mode": "NORMAL",
      "selection": null
    },
    "checkpoints": [
      {
        "text": "  red blue",
        "cursor": 0,
        "mode": "NORMAL",
        "label": "1行目・1文字目へ移動"
      },
      {
        "text": "  red blue",
        "cursor": 2,
        "mode": "NORMAL",
        "label": "1行目・3文字目へ移動"
      },
      {
        "text": "  red blue",
        "cursor": 9,
        "mode": "NORMAL",
        "label": "1行目・10文字目へ移動"
      }
    ],
    "completion": {
      "requiredCommands": [
        "0",
        "^",
        "$"
      ]
    },
    "intro": "0は行の最初、^は空白を除いた最初、$は行の最後だよ。",
    "hints": [
      "1行目・1文字目へ移動",
      "空白2文字も行の一部。0と^の位置の違いを見よう。",
      "0^$"
    ],
    "feedback": "行頭・本文の先頭・行末を使い分けられたね。",
    "referenceSolutions": [
      "0^$"
    ],
    "scoringPolicy": "practice"
  },
  {
    "id": "vim.word-review",
    "revision": 1,
    "order": 15,
    "chapterId": 4,
    "chapter": "単語と行を移動する",
    "title": "離れた単語を修正",
    "kind": "review",
    "prerequisites": [
      "vim.line-boundaries"
    ],
    "objectives": "離れた単語を修正",
    "introducedCommands": [],
    "initialState": {
      "text": "red blxe",
      "cursor": 0,
      "mode": "NORMAL",
      "selection": null
    },
    "checkpoints": [
      {
        "text": "red blue",
        "mode": "NORMAL",
        "label": "目標の文章にして、Normalに戻る"
      }
    ],
    "completion": {
      "requiredCommands": []
    },
    "intro": "2つ目の単語の誤字を直そう。単語移動と一文字置換を組み合わせられるよ。",
    "hints": [
      "目標の文章にして、Normalに戻る",
      "wでblueの先頭へ。xの位置まで移動してru。",
      "wllru"
    ],
    "feedback": "目的の単語まで移動して、一文字を直せたね。",
    "referenceSolutions": [
      "wllru"
    ],
    "scoringPolicy": "practice"
  },
  {
    "id": "vim.append",
    "revision": 1,
    "order": 16,
    "chapterId": 5,
    "chapter": "入力する場所を選ぶ",
    "title": "カーソルの後ろへ",
    "kind": "guided",
    "prerequisites": [
      "vim.word-review"
    ],
    "objectives": "カーソルの後ろへ",
    "introducedCommands": [
      "a"
    ],
    "initialState": {
      "text": "ca",
      "cursor": 1,
      "mode": "NORMAL",
      "selection": null
    },
    "checkpoints": [
      {
        "text": "cat",
        "mode": "NORMAL",
        "label": "目標の文章にして、Normalに戻る"
      }
    ],
    "completion": {
      "requiredCommands": [
        "a"
      ]
    },
    "intro": "aはカーソルの後ろから入力を始めるよ。末尾にtを足そう。",
    "hints": [
      "目標の文章にして、Normalに戻る",
      "同じaでも、Normalでは命令、Insertでは入力文字になる。",
      "at<Esc>"
    ],
    "feedback": "カーソルの後ろに文字を追加できたね。",
    "referenceSolutions": [
      "at<Esc>"
    ],
    "scoringPolicy": "practice"
  },
  {
    "id": "vim.append-boundaries",
    "revision": 1,
    "order": 17,
    "chapterId": 5,
    "chapter": "入力する場所を選ぶ",
    "title": "行頭と行末へ追記",
    "kind": "guided",
    "prerequisites": [
      "vim.append"
    ],
    "objectives": "行頭と行末へ追記",
    "introducedCommands": [
      "I",
      "A"
    ],
    "initialState": {
      "text": "cat",
      "cursor": 1,
      "mode": "NORMAL",
      "selection": null
    },
    "checkpoints": [
      {
        "text": "a cat!",
        "mode": "NORMAL",
        "label": "目標の文章にして、Normalに戻る"
      }
    ],
    "completion": {
      "requiredCommands": [
        "I",
        "A"
      ]
    },
    "intro": "Iは本文の先頭、Aは行末から入力を始めるよ。",
    "hints": [
      "目標の文章にして、Normalに戻る",
      "Iでaと空白を追加し、Esc。Aで!を追加し、Esc。",
      "Ia <Esc>A!<Esc>"
    ],
    "feedback": "行頭と行末に必要な文字を追加できたね。",
    "referenceSolutions": [
      "Ia <Esc>A!<Esc>"
    ],
    "scoringPolicy": "practice"
  },
  {
    "id": "vim.open-below",
    "revision": 1,
    "order": 18,
    "chapterId": 5,
    "chapter": "入力する場所を選ぶ",
    "title": "下に行を作る",
    "kind": "guided",
    "prerequisites": [
      "vim.append-boundaries"
    ],
    "objectives": "下に行を作る",
    "introducedCommands": [
      "o"
    ],
    "initialState": {
      "text": "red\nblue",
      "cursor": 0,
      "mode": "NORMAL",
      "selection": null
    },
    "checkpoints": [
      {
        "text": "red\ngreen\nblue",
        "mode": "NORMAL",
        "label": "目標の文章にして、Normalに戻る"
      }
    ],
    "completion": {
      "requiredCommands": [
        "o"
      ]
    },
    "intro": "oは現在行の下に新しい行を作って入力を始めるよ。",
    "hints": [
      "目標の文章にして、Normalに戻る",
      "Enterで既存行を割る必要はないよ。",
      "ogreen<Esc>"
    ],
    "feedback": "下に新しい行を作って入力できたね。",
    "referenceSolutions": [
      "ogreen<Esc>"
    ],
    "scoringPolicy": "practice"
  },
  {
    "id": "vim.open-above",
    "revision": 1,
    "order": 19,
    "chapterId": 5,
    "chapter": "入力する場所を選ぶ",
    "title": "上に行を作る",
    "kind": "guided",
    "prerequisites": [
      "vim.open-below"
    ],
    "objectives": "上に行を作る",
    "introducedCommands": [
      "O"
    ],
    "initialState": {
      "text": "blue",
      "cursor": 0,
      "mode": "NORMAL",
      "selection": null
    },
    "checkpoints": [
      {
        "text": "red\nblue",
        "mode": "NORMAL",
        "label": "目標の文章にして、Normalに戻る"
      }
    ],
    "completion": {
      "requiredCommands": [
        "O"
      ]
    },
    "intro": "大文字のOは現在行の上に新しい行を作るよ。",
    "hints": [
      "目標の文章にして、Normalに戻る",
      "Shift+oがO。",
      "Ored<Esc>"
    ],
    "feedback": "上に新しい行を作って入力できたね。",
    "referenceSolutions": [
      "Ored<Esc>"
    ],
    "scoringPolicy": "practice"
  },
  {
    "id": "vim.append-review",
    "revision": 1,
    "order": 20,
    "chapterId": 5,
    "chapter": "入力する場所を選ぶ",
    "title": "メモを追記",
    "kind": "review",
    "prerequisites": [
      "vim.open-above"
    ],
    "objectives": "メモを追記",
    "introducedCommands": [],
    "initialState": {
      "text": "todo",
      "cursor": 1,
      "mode": "NORMAL",
      "selection": null
    },
    "checkpoints": [
      {
        "text": "todo:\nread",
        "mode": "NORMAL",
        "label": "目標の文章にして、Normalに戻る"
      }
    ],
    "completion": {
      "requiredCommands": []
    },
    "intro": "行末にコロンを足して、下にreadの行を追加しよう。",
    "hints": [
      "目標の文章にして、Normalに戻る",
      "Aとoを使える。新しい行に入力し終えたらEsc。",
      "A:<Esc>oread<Esc>"
    ],
    "feedback": "追記する位置を選んで、メモを書き足せたね。",
    "referenceSolutions": [
      "A:<Esc>oread<Esc>"
    ],
    "scoringPolicy": "practice"
  },
  {
    "id": "vim.select-characters",
    "revision": 1,
    "order": 21,
    "chapterId": 6,
    "chapter": "選択して操作する",
    "title": "文字の範囲を選ぶ",
    "kind": "guided",
    "prerequisites": [
      "vim.append-review"
    ],
    "objectives": "文字の範囲を選ぶ",
    "introducedCommands": [
      "v",
      "Esc"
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
        "label": "redの3文字を選択"
      },
      {
        "text": "red blue",
        "selection": null,
        "mode": "NORMAL",
        "label": "Escで選択を解除"
      }
    ],
    "completion": {
      "requiredCommands": [
        "v",
        "Esc"
      ]
    },
    "intro": "vで文字選択を始めよう。red全体を選んでからEscで解除しよう。",
    "hints": [
      "redの3文字を選択",
      "選択は両端の文字を含む。lを2回で3文字。",
      "vll<Esc>"
    ],
    "feedback": "文字の範囲を選んで、Normalに戻れたね。",
    "referenceSolutions": [
      "vll<Esc>"
    ],
    "scoringPolicy": "practice"
  },
  {
    "id": "vim.delete-selection",
    "revision": 1,
    "order": 22,
    "chapterId": 6,
    "chapter": "選択して操作する",
    "title": "選んだ文字を消す",
    "kind": "guided",
    "prerequisites": [
      "vim.select-characters"
    ],
    "objectives": "選んだ文字を消す",
    "introducedCommands": [
      "v",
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
        "label": "目標の文章にして、Normalに戻る"
      }
    ],
    "completion": {
      "requiredCommands": [
        "v",
        "d"
      ]
    },
    "intro": "余分なXXを選んでdで消そう。",
    "hints": [
      "目標の文章にして、Normalに戻る",
      "v → l → d。選択後のdはすぐに実行される。",
      "vld"
    ],
    "feedback": "選んだ文字だけを削除できたね。",
    "referenceSolutions": [
      "vld"
    ],
    "scoringPolicy": "practice"
  },
  {
    "id": "vim.change-selection",
    "revision": 1,
    "order": 23,
    "chapterId": 6,
    "chapter": "選択して操作する",
    "title": "選んだ文字を書き換える",
    "kind": "guided",
    "prerequisites": [
      "vim.delete-selection"
    ],
    "objectives": "選んだ文字を書き換える",
    "introducedCommands": [
      "v",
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
        "label": "目標の文章にして、Normalに戻る"
      }
    ],
    "completion": {
      "requiredCommands": [
        "v",
        "c"
      ]
    },
    "intro": "redを選んでc。選択部分を消して、そのまま新しい文字を入力できるよ。",
    "hints": [
      "目標の文章にして、Normalに戻る",
      "vllで3文字を選び、cで書き換えを始める。",
      "vllcbig<Esc>"
    ],
    "feedback": "選んだ範囲を新しい言葉に置き換えられたね。",
    "referenceSolutions": [
      "vllcbig<Esc>"
    ],
    "scoringPolicy": "practice"
  },
  {
    "id": "vim.yank-characters",
    "revision": 1,
    "order": 24,
    "chapterId": 6,
    "chapter": "選択して操作する",
    "title": "文字をコピーする",
    "kind": "guided",
    "prerequisites": [
      "vim.change-selection"
    ],
    "objectives": "文字をコピーする",
    "introducedCommands": [
      "v",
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
        "label": "目標の文章にして、Normalに戻る"
      }
    ],
    "completion": {
      "requiredCommands": [
        "v",
        "y",
        "p"
      ]
    },
    "intro": "goを選んでyでコピー。末尾のコロンの後ろにpで貼り付けよう。",
    "hints": [
      "目標の文章にして、Normalに戻る",
      "Vimの中のコピーだよ。OSのクリップボードとは別に扱う。",
      "vly$p"
    ],
    "feedback": "文字をコピーして、必要な場所に貼り付けられたね。",
    "referenceSolutions": [
      "vly$p"
    ],
    "scoringPolicy": "practice"
  },
  {
    "id": "vim.yank-line",
    "revision": 1,
    "order": 25,
    "chapterId": 6,
    "chapter": "選択して操作する",
    "title": "行を選んで複製",
    "kind": "guided",
    "prerequisites": [
      "vim.yank-characters"
    ],
    "objectives": "行を選んで複製",
    "introducedCommands": [
      "V",
      "y",
      "p"
    ],
    "initialState": {
      "text": "red\nblue",
      "cursor": 0,
      "mode": "NORMAL",
      "selection": null
    },
    "checkpoints": [
      {
        "text": "red\nred\nblue",
        "mode": "NORMAL",
        "label": "目標の文章にして、Normalに戻る"
      }
    ],
    "completion": {
      "requiredCommands": [
        "V",
        "y",
        "p"
      ]
    },
    "intro": "Vで行全体を選ぼう。yでコピーしてpで下に貼り付けよう。",
    "hints": [
      "目標の文章にして、Normalに戻る",
      "文字のコピーと違い、行のコピーは下の行に貼り付く。",
      "Vyp"
    ],
    "feedback": "一行をまとめてコピーできたね。",
    "referenceSolutions": [
      "Vyp"
    ],
    "scoringPolicy": "practice"
  },
  {
    "id": "vim.move-line",
    "revision": 1,
    "order": 26,
    "chapterId": 6,
    "chapter": "選択して操作する",
    "title": "行を移動する",
    "kind": "guided",
    "prerequisites": [
      "vim.yank-line"
    ],
    "objectives": "行を移動する",
    "introducedCommands": [
      "V",
      "d",
      "p"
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
        "label": "目標の文章にして、Normalに戻る"
      }
    ],
    "completion": {
      "requiredCommands": [
        "V",
        "d",
        "p"
      ]
    },
    "intro": "Aの行を選んでdで切り取り、Bの下へpで移動しよう。",
    "hints": [
      "目標の文章にして、Normalに戻る",
      "削除した行をpで貼り付けられる。間に別の削除はしない。",
      "Vdp"
    ],
    "feedback": "一行を切り取って移動できたね。",
    "referenceSolutions": [
      "Vdp"
    ],
    "scoringPolicy": "practice"
  },
  {
    "id": "vim.put-before",
    "revision": 1,
    "order": 27,
    "chapterId": 6,
    "chapter": "選択して操作する",
    "title": "前に貼り付ける",
    "kind": "guided",
    "prerequisites": [
      "vim.move-line"
    ],
    "objectives": "前に貼り付ける",
    "introducedCommands": [
      "V",
      "y",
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
        "label": "目標の文章にして、Normalに戻る"
      }
    ],
    "completion": {
      "requiredCommands": [
        "V",
        "y",
        "P"
      ]
    },
    "intro": "blueをコピーして、redの上に置こう。Pは行を現在行の上に貼り付けるよ。",
    "hints": [
      "目標の文章にして、Normalに戻る",
      "V → y → k → P。",
      "VykP"
    ],
    "feedback": "行の前にコピーを貼り付けられたね。",
    "referenceSolutions": [
      "VykP"
    ],
    "scoringPolicy": "practice"
  },
  {
    "id": "vim.selection-review",
    "revision": 1,
    "order": 28,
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
      "text": "one\nthree\ntwo",
      "cursor": 4,
      "mode": "NORMAL",
      "selection": null
    },
    "checkpoints": [
      {
        "text": "one\ntwo\nthree",
        "mode": "NORMAL",
        "label": "目標の文章にして、Normalに戻る"
      }
    ],
    "completion": {
      "requiredCommands": []
    },
    "intro": "順番をone、two、threeに直そう。",
    "hints": [
      "目標の文章にして、Normalに戻る",
      "threeの行を切り取り、twoの下へ。",
      "Vdp"
    ],
    "feedback": "行を並べ替えて、メモを整理できたね。",
    "referenceSolutions": [
      "Vdp"
    ],
    "scoringPolicy": "practice"
  },
  {
    "id": "vim.delete-motion",
    "revision": 1,
    "order": 29,
    "chapterId": 7,
    "chapter": "操作を組み合わせる",
    "title": "削除と移動を組み合わせる",
    "kind": "guided",
    "prerequisites": [
      "vim.selection-review"
    ],
    "objectives": "削除と移動を組み合わせる",
    "introducedCommands": [
      "dw"
    ],
    "initialState": {
      "text": "red blue",
      "cursor": 0,
      "mode": "NORMAL",
      "selection": null
    },
    "checkpoints": [
      {
        "text": "blue",
        "mode": "NORMAL",
        "label": "目標の文章にして、Normalに戻る"
      }
    ],
    "completion": {
      "requiredCommands": [
        "dw"
      ]
    },
    "intro": "dは削除の操作。続けてwを押すと、次の単語の先頭までを削除するよ。",
    "hints": [
      "目標の文章にして、Normalに戻る",
      "dだけでは待機中。wで範囲が決まる。Escで待機をやめられる。",
      "dw"
    ],
    "feedback": "削除と単語移動を組み合わせられたね。",
    "referenceSolutions": [
      "dw"
    ],
    "scoringPolicy": "practice"
  },
  {
    "id": "vim.change-motion",
    "revision": 1,
    "order": 30,
    "chapterId": 7,
    "chapter": "操作を組み合わせる",
    "title": "末尾まで変更する",
    "kind": "guided",
    "prerequisites": [
      "vim.delete-motion"
    ],
    "objectives": "末尾まで変更する",
    "introducedCommands": [
      "ce"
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
        "label": "目標の文章にして、Normalに戻る"
      }
    ],
    "completion": {
      "requiredCommands": [
        "ce"
      ]
    },
    "intro": "cとeで、今いる位置から単語末尾までを書き換えよう。",
    "hints": [
      "目標の文章にして、Normalに戻る",
      "cは変更、eは末尾まで。cwの特殊な挙動はここでは持ち込まない。",
      "cebig<Esc>"
    ],
    "feedback": "単語の末尾までを新しい言葉に変更できたね。",
    "referenceSolutions": [
      "cebig<Esc>"
    ],
    "scoringPolicy": "practice"
  },
  {
    "id": "vim.line-operators",
    "revision": 1,
    "order": 31,
    "chapterId": 7,
    "chapter": "操作を組み合わせる",
    "title": "一行を操作する",
    "kind": "guided",
    "prerequisites": [
      "vim.change-motion"
    ],
    "objectives": "一行を操作する",
    "introducedCommands": [
      "dd",
      "yy",
      "p"
    ],
    "initialState": {
      "text": "A\nX\nB",
      "cursor": 2,
      "mode": "NORMAL",
      "selection": null
    },
    "checkpoints": [
      {
        "text": "A\nB",
        "mode": "NORMAL",
        "label": "文章を「A\nB」にする"
      },
      {
        "text": "A\nB\nB",
        "mode": "NORMAL",
        "label": "文章を「A\nB\nB」にする"
      }
    ],
    "completion": {
      "requiredCommands": [
        "dd",
        "yy",
        "p"
      ]
    },
    "intro": "ddでXの行を削除。次にyyでBの行をコピーし、pで複製しよう。",
    "hints": [
      "文章を「A\nB」にする",
      "同じ操作キーを2回押すと一行が対象になる。各キーは順に押す。",
      "ddyyp"
    ],
    "feedback": "削除・コピー・貼り付けを行単位で使えたね。",
    "referenceSolutions": [
      "ddyyp"
    ],
    "scoringPolicy": "practice"
  },
  {
    "id": "vim.change-line",
    "revision": 1,
    "order": 32,
    "chapterId": 7,
    "chapter": "操作を組み合わせる",
    "title": "一行を書き換える",
    "kind": "guided",
    "prerequisites": [
      "vim.line-operators"
    ],
    "objectives": "一行を書き換える",
    "introducedCommands": [
      "cc"
    ],
    "initialState": {
      "text": "old text",
      "cursor": 4,
      "mode": "NORMAL",
      "selection": null
    },
    "checkpoints": [
      {
        "text": "new text",
        "mode": "NORMAL",
        "label": "目標の文章にして、Normalに戻る"
      }
    ],
    "completion": {
      "requiredCommands": [
        "cc"
      ]
    },
    "intro": "ccで現在行の内容を書き換えよう。",
    "hints": [
      "目標の文章にして、Normalに戻る",
      "行の途中からでも一行を変更できる。",
      "ccnew text<Esc>"
    ],
    "feedback": "一行の内容をまとめて書き換えられたね。",
    "referenceSolutions": [
      "ccnew text<Esc>"
    ],
    "scoringPolicy": "practice"
  },
  {
    "id": "vim.counts",
    "revision": 1,
    "order": 33,
    "chapterId": 7,
    "chapter": "操作を組み合わせる",
    "title": "回数を付ける",
    "kind": "guided",
    "prerequisites": [
      "vim.change-line"
    ],
    "objectives": "回数を付ける",
    "introducedCommands": [
      "countMove",
      "countDelete"
    ],
    "initialState": {
      "text": "A\nX\nY\nB",
      "cursor": 0,
      "mode": "NORMAL",
      "selection": null
    },
    "checkpoints": [
      {
        "text": "A\nX\nY\nB",
        "cursor": 4,
        "mode": "NORMAL",
        "label": "3行目・1文字目へ移動"
      },
      {
        "text": "A\nB",
        "mode": "NORMAL",
        "label": "文章を「A\nB」にする"
      }
    ],
    "completion": {
      "requiredCommands": [
        "countMove",
        "countDelete"
      ]
    },
    "intro": "2jで2行下へ移動し、kでXへ戻ろう。2ddで2行をまとめて削除しよう。",
    "hints": [
      "3行目・1文字目へ移動",
      "数字は次の操作の回数。移動と編集の両方に付けられる。",
      "2jk2dd"
    ],
    "feedback": "回数を付けて、移動と削除をまとめられたね。",
    "referenceSolutions": [
      "2jk2dd"
    ],
    "scoringPolicy": "practice"
  },
  {
    "id": "vim.operators-review",
    "revision": 1,
    "order": 34,
    "chapterId": 7,
    "chapter": "操作を組み合わせる",
    "title": "組み合わせて修正",
    "kind": "review",
    "prerequisites": [
      "vim.counts"
    ],
    "objectives": "組み合わせて修正",
    "introducedCommands": [],
    "initialState": {
      "text": "red fox\nunused",
      "cursor": 0,
      "mode": "NORMAL",
      "selection": null
    },
    "checkpoints": [
      {
        "text": "big fox",
        "mode": "NORMAL",
        "label": "目標の文章にして、Normalに戻る"
      }
    ],
    "completion": {
      "requiredCommands": []
    },
    "intro": "先頭の単語を書き換え、不要な2行目を消そう。",
    "hints": [
      "目標の文章にして、Normalに戻る",
      "ceで単語末尾まで変更し、jddで次の行を消す。",
      "cebig<Esc>jdd"
    ],
    "feedback": "単語の変更と行の削除を組み合わせられたね。",
    "referenceSolutions": [
      "cebig<Esc>jdd"
    ],
    "scoringPolicy": "practice"
  },
  {
    "id": "vim.change-inner-word",
    "revision": 1,
    "order": 35,
    "chapterId": 8,
    "chapter": "意味のあるまとまり",
    "title": "単語全体を書き換える",
    "kind": "guided",
    "prerequisites": [
      "vim.operators-review"
    ],
    "objectives": "単語全体を書き換える",
    "introducedCommands": [
      "ciw"
    ],
    "initialState": {
      "text": "red fox",
      "cursor": 1,
      "mode": "NORMAL",
      "selection": null
    },
    "checkpoints": [
      {
        "text": "big fox",
        "mode": "NORMAL",
        "label": "目標の文章にして、Normalに戻る"
      }
    ],
    "completion": {
      "requiredCommands": [
        "ciw"
      ]
    },
    "intro": "単語の途中からでも、cとiwで単語全体を書き換えられるよ。",
    "hints": [
      "目標の文章にして、Normalに戻る",
      "iwは単語の中身。iはここでは入力開始の命令ではない。",
      "ciwbig<Esc>"
    ],
    "feedback": "単語の途中からでも、全体を書き換えられたね。",
    "referenceSolutions": [
      "ciwbig<Esc>"
    ],
    "scoringPolicy": "practice"
  },
  {
    "id": "vim.delete-a-word",
    "revision": 1,
    "order": 36,
    "chapterId": 8,
    "chapter": "意味のあるまとまり",
    "title": "単語と空白を扱う",
    "kind": "guided",
    "prerequisites": [
      "vim.change-inner-word"
    ],
    "objectives": "単語と空白を扱う",
    "introducedCommands": [
      "daw"
    ],
    "initialState": {
      "text": "red blue",
      "cursor": 1,
      "mode": "NORMAL",
      "selection": null
    },
    "checkpoints": [
      {
        "text": "blue",
        "mode": "NORMAL",
        "label": "目標の文章にして、Normalに戻る"
      }
    ],
    "completion": {
      "requiredCommands": [
        "daw"
      ]
    },
    "intro": "awは単語と周囲の空白を対象にするよ。redとその後ろの空白を削除しよう。",
    "hints": [
      "目標の文章にして、Normalに戻る",
      "dとaw。空白の取り込みは文脈で変わるので、この例で境界を確認する。",
      "daw"
    ],
    "feedback": "単語と隣の空白をまとめて削除できたね。",
    "referenceSolutions": [
      "daw"
    ],
    "scoringPolicy": "practice"
  },
  {
    "id": "vim.change-quotes",
    "revision": 1,
    "order": 37,
    "chapterId": 8,
    "chapter": "意味のあるまとまり",
    "title": "引用符の中だけ変更",
    "kind": "guided",
    "prerequisites": [
      "vim.delete-a-word"
    ],
    "objectives": "引用符の中だけ変更",
    "introducedCommands": [
      "ci\""
    ],
    "initialState": {
      "text": "say \"old\"",
      "cursor": 6,
      "mode": "NORMAL",
      "selection": null
    },
    "checkpoints": [
      {
        "text": "say \"new\"",
        "mode": "NORMAL",
        "label": "目標の文章にして、Normalに戻る"
      }
    ],
    "completion": {
      "requiredCommands": [
        "ci\""
      ]
    },
    "intro": "引用符を残して、中身だけを書き換えよう。",
    "hints": [
      "目標の文章にして、Normalに戻る",
      "c + i\"。カーソルは引用符の内側にあるよ。",
      "ci\"new<Esc>"
    ],
    "feedback": "引用符を残して、中身だけを変更できたね。",
    "referenceSolutions": [
      "ci\"new<Esc>"
    ],
    "scoringPolicy": "practice"
  },
  {
    "id": "vim.change-parentheses",
    "revision": 1,
    "order": 38,
    "chapterId": 8,
    "chapter": "意味のあるまとまり",
    "title": "括弧の中だけ変更",
    "kind": "review",
    "prerequisites": [
      "vim.change-quotes"
    ],
    "objectives": "括弧の中だけ変更",
    "introducedCommands": [],
    "initialState": {
      "text": "sum(old)",
      "cursor": 5,
      "mode": "NORMAL",
      "selection": null
    },
    "checkpoints": [
      {
        "text": "sum(new)",
        "mode": "NORMAL",
        "label": "目標の文章にして、Normalに戻る"
      }
    ],
    "completion": {
      "requiredCommands": []
    },
    "intro": "今度は丸括弧の中身をnewに変えよう。",
    "hints": [
      "目標の文章にして、Normalに戻る",
      "中身はi(、変更はc。括弧は残す。",
      "ci(new<Esc>"
    ],
    "feedback": "括弧を残して、中身だけを変更できたね。",
    "referenceSolutions": [
      "ci(new<Esc>"
    ],
    "scoringPolicy": "practice"
  },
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
  },
  {
    "id": "vim.indent",
    "revision": 1,
    "order": 44,
    "chapterId": 10,
    "chapter": "整えて繰り返す",
    "title": "複数行を字下げ",
    "kind": "guided",
    "prerequisites": [
      "vim.search-review"
    ],
    "objectives": "複数行を字下げ",
    "introducedCommands": [
      "V",
      ">"
    ],
    "initialState": {
      "text": "begin\nred\nblue\nend",
      "cursor": 6,
      "mode": "NORMAL",
      "selection": null
    },
    "checkpoints": [
      {
        "text": "begin\n  red\n  blue\nend",
        "mode": "NORMAL",
        "label": "目標の文章にして、Normalに戻る"
      }
    ],
    "completion": {
      "requiredCommands": [
        "V",
        ">"
      ]
    },
    "intro": "Vで行選択し、jで次の行も含めよう。>で2行を字下げするよ。",
    "hints": [
      "目標の文章にして、Normalに戻る",
      "この教材の字下げ幅は半角スペース2つ。",
      "Vj>"
    ],
    "feedback": "選んだ行をまとめて字下げできたね。",
    "referenceSolutions": [
      "Vj>"
    ],
    "scoringPolicy": "practice"
  },
  {
    "id": "vim.outdent",
    "revision": 1,
    "order": 45,
    "chapterId": 10,
    "chapter": "整えて繰り返す",
    "title": "字下げを戻す",
    "kind": "guided",
    "prerequisites": [
      "vim.indent"
    ],
    "objectives": "字下げを戻す",
    "introducedCommands": [
      "V",
      "<"
    ],
    "initialState": {
      "text": "  red\n  blue",
      "cursor": 0,
      "mode": "NORMAL",
      "selection": null
    },
    "checkpoints": [
      {
        "text": "red\nblue",
        "mode": "NORMAL",
        "label": "目標の文章にして、Normalに戻る"
      }
    ],
    "completion": {
      "requiredCommands": [
        "V",
        "<"
      ]
    },
    "intro": "複数行を選び、<で字下げを一段戻そう。",
    "hints": [
      "目標の文章にして、Normalに戻る",
      "V → j → <。",
      "Vj<"
    ],
    "feedback": "選んだ行の字下げを戻せたね。",
    "referenceSolutions": [
      "Vj<"
    ],
    "scoringPolicy": "practice"
  },
  {
    "id": "vim.join",
    "revision": 1,
    "order": 46,
    "chapterId": 10,
    "chapter": "整えて繰り返す",
    "title": "行をつなぐ",
    "kind": "guided",
    "prerequisites": [
      "vim.outdent"
    ],
    "objectives": "行をつなぐ",
    "introducedCommands": [
      "J"
    ],
    "initialState": {
      "text": "hello\nworld",
      "cursor": 0,
      "mode": "NORMAL",
      "selection": null
    },
    "checkpoints": [
      {
        "text": "hello world",
        "mode": "NORMAL",
        "label": "目標の文章にして、Normalに戻る"
      }
    ],
    "completion": {
      "requiredCommands": [
        "J"
      ]
    },
    "intro": "Jで次の行をつなぐよ。この例では間にスペースが一つ入る。",
    "hints": [
      "目標の文章にして、Normalに戻る",
      "改行を一文字削除する操作とは違う。",
      "J"
    ],
    "feedback": "二つの行を一つにつなげられたね。",
    "referenceSolutions": [
      "J"
    ],
    "scoringPolicy": "practice"
  },
  {
    "id": "vim.repeat",
    "revision": 1,
    "order": 47,
    "chapterId": 10,
    "chapter": "整えて繰り返す",
    "title": "変更を繰り返す",
    "kind": "guided",
    "prerequisites": [
      "vim.join"
    ],
    "objectives": "変更を繰り返す",
    "introducedCommands": [
      "ciw",
      "."
    ],
    "initialState": {
      "text": "old old",
      "cursor": 0,
      "mode": "NORMAL",
      "selection": null
    },
    "checkpoints": [
      {
        "text": "new new",
        "mode": "NORMAL",
        "label": "目標の文章にして、Normalに戻る"
      }
    ],
    "completion": {
      "requiredCommands": [
        "ciw",
        "."
      ]
    },
    "intro": "一つ目を書き換えたら、次の単語へ移動して.で変更を繰り返そう。",
    "hints": [
      "目標の文章にして、Normalに戻る",
      "ドットは直前の変更を繰り返す。移動は繰り返さない。",
      "ciwnew<Esc>w."
    ],
    "feedback": "直前の変更を別の単語にも繰り返せたね。",
    "referenceSolutions": [
      "ciwnew<Esc>w."
    ],
    "scoringPolicy": "practice"
  },
  {
    "id": "vim.format-review",
    "revision": 1,
    "order": 48,
    "chapterId": 10,
    "chapter": "整えて繰り返す",
    "title": "整形の確認",
    "kind": "review",
    "prerequisites": [
      "vim.repeat"
    ],
    "objectives": "整形の確認",
    "introducedCommands": [],
    "initialState": {
      "text": "begin\na\nb\nend",
      "cursor": 0,
      "mode": "NORMAL",
      "selection": null
    },
    "checkpoints": [
      {
        "text": "begin\n  a b\nend",
        "mode": "NORMAL",
        "label": "目標の文章にして、Normalに戻る"
      }
    ],
    "completion": {
      "requiredCommands": []
    },
    "intro": "aとbを一行にして、その行だけ字下げしよう。",
    "hints": [
      "目標の文章にして、Normalに戻る",
      "jでaへ。Jで結合してV>で字下げ。",
      "jJV>"
    ],
    "feedback": "行をつなぎ、字下げして読みやすく整えられたね。",
    "referenceSolutions": [
      "jJV>"
    ],
    "scoringPolicy": "practice"
  },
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
