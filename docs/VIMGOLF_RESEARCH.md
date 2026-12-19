# VimGolfの解法から考える週末の作問

2026-12-19 調査。個人の試遊記・議論から拾った事例。参加数で人気を推定していない。以下の提案は未実装。

## プレイヤーが反応した瞬間

- [One number per line / elzup](https://qiita.com/elzup/items/5b6992d21408ba35a3b4)　見出しと罫線のハイフンが、数式として評価すると打ち消し合う。作者が面白いと挙げたのは冒頭2行の仕掛け。問題に残した余分な文字に別の役目を持たせたい。
- [列の移動をめぐる議論 / r/vim](https://www.reddit.com/r/vim/comments/bxcxia/)　投稿者は矩形の切り貼りや移動など、一問でいくつも学べたことに驚いた。別の参加者は、行ごとのマクロを考えていて単語単位の反復を思いつかなかった。12打鍵のマクロと13〜16打鍵の矩形操作が並ぶ。打鍵差が小さくても、編集の単位が違う別解には価値がある。
- [Quicksort / whiteshirt](https://zenn.dev/whiteshirt/articles/vimgolf-recommendation)　数字を一つずつ移すところから、他人の手順を見て操作を省き、全部打ち直す手も試し、置換モードも再発見。自分より少し短い手順を見られる点を評価している。
- [Simple text editing with Vim / Stack Overflow](https://stackoverflow.com/questions/6679388/challenge-simple-text-editing-with-vim-at-vimgolf-how-does-the-1-solution-wo)　首位の手順を理解したいという質問。回答が、一定行数ごとのコピー、マクロ、Vを含む行を選ぶ :global を比較している。これは解説を求めた例で、良問と明言した評価ではない。
- [Swapping Words by Sorting / Mickey Petersen](https://www.masteringemacs.org/article/fun-vimgolf-3-swapping-words-sorting)　VimGolfをEmacsで解いた番外例。右辺の交換を、右辺だけの辞書順ソートとして捉えた。左右に同じ情報があれば、左辺から右辺を作り直す解法も設計できる。

## 解法から逆算した試作

### 土曜　宛先変更

~~~text
A>ax     A>ay
B>box    B>box
A>box    A>boy
B>ax     B>ax
A>fox    A>foy
~~~

素直に行末を直す。A行が等間隔なので移動と変更を反復できる。もう一つは行頭で対象を選び、行末だけを置換する手。Vimでの候補は `:g/^A/s/x$/y/`。B行にも同じ末尾を置いた理由を説明できるか。A行の間隔を崩した版も試し、規則性が二つある方が面白いか比べる。

### 日曜　荷札の取り違え

~~~text
red:blue     red:red
blue:gold    blue:blue
gold:red     gold:gold
red:gold     red:red
~~~

右辺を別の行から運ぶ解法と、各行の左辺を複製する解法を競わせる。Vimでは左辺をコピーして右辺を選択し貼る手順を反復できる。一括置換なら色だけを捕捉して `:%s/^\(.*\):.*/\1:\1/`。左辺の幅を変え、列の固定位置に頼れなくする。マクロなら次行の先頭に戻るところまで含める。

## 試遊

1. 解答を伏せ、初回の打鍵と、もう一度試したくなった箇所を記録する。
2. 操作名を伏せたヒントだけ出す。例「荷札は左半分だけでも復元できます」。
3. 次の解法を試したか、手順比較を見てどこに驚いたかを聞く。
4. 短縮幅と別に、着眼点が変わったかを記録する。コマンド名を知れば終わる問題は練習枠に回す。

上記2問のExコマンドはローカルのVim（設定なし）で目標との一致を確認。Vim打での動作は未検証。現行のLessonEditorはNORMALのコロンとqを止める。CodeMirror Vimのpcre初期値はtrue。Vimのグループと後方参照の記法、スマホの記号入力、打鍵履歴、再試行時の状態初期化を確認してから採用する。
