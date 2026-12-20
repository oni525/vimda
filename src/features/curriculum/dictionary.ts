export interface Command {
    key: string;
    desc: string;
    chapter?: number;
    highlight?: string[];
}

export interface Section { title: string; commands: Command[] }

export const commandLabels: Record<string, string> = {
    search: '/', '"a': '"{英字}', qa: 'q{英字}', '@a': '@{英字}', 'gCtrl+a': 'g Ctrl+a',
    r: 'r{文字}', f: 'f{文字}', t: 't{文字}',
};

export const basics: Section[] = [
    {
        title: "カーソル移動",
        commands: [
            { key: "h", desc: "左に移動" },
            { key: "j", desc: "下に移動" },
            { key: "k", desc: "上に移動" },
            { key: "+ / Enter", desc: "NORMAL で次の行の最初の文字へ。行頭の空白は飛ばす" },
            { key: "l", desc: "右に移動" },
            { key: "w", chapter: 4, desc: "次の単語の先頭へ" },
            { key: "b", chapter: 4, desc: "前の単語の先頭へ" },
            { key: "e", chapter: 4, desc: "単語の末尾へ" },
            { key: "W / B / E", desc: "空白区切りで次の語頭 / 前の語頭 / 語末へ" },
            { key: "ge / gE", desc: "前の単語の末尾へ。gE は空白区切り" },
            { key: "{ / }", desc: "前 / 次の段落へ" },
            { key: "( / )", desc: "前 / 次の文へ" },
            { key: "{数字}G", desc: "指定した行へ。3G で3行目" },
            { key: "0", desc: "行の先頭へ" },
            { key: "^", desc: "行の最初の空白でない文字へ" },
            { key: "$", desc: "行の末尾へ" },
            { key: "gg", desc: "ファイルの先頭へ" },
            { key: "G", desc: "ファイルの末尾へ" },
            { key: "{数字}j", desc: "指定した行数だけ下へ移動（3j で3行下へ）" },
            { key: "f{文字}", desc: "行内の指定文字へ。; で次へ" },
            { key: "{数字}f{文字}", desc: "右にある指定の文字を数えて移動（3f, で3つ目のカンマへ）" },
            { key: "t{文字}", desc: "行内の指定文字の手前へ" },
            { key: "F{文字} / T{文字}", desc: "左へ探し、指定文字 / その右で止まる" },
            { key: "; / ,", desc: "直前の f、t、F、T を同じ向き / 逆向きに繰り返す" },
            { key: "%", desc: "対応する括弧へ移動" },
            { key: "*", desc: "カーソル下の単語を前方検索" },
            { key: "/語句 → Enter", desc: "語句を前方検索" },
            { key: "?語句 → Enter", desc: "手前に向かって検索" },
            { key: "n / N", desc: "検索を同じ向き / 逆向きに繰り返す" },
        ]
    },
    {
        title: "編集・削除",
        commands: [
            { key: "i", chapter: 5, desc: "インサートモードに入る (カーソル位置)" },
            { key: "a", chapter: 5, desc: "インサートモードに入る (カーソルの次)" },
            { key: "I / A", chapter: 5, desc: "本文の先頭 / 行末から入力" },
            { key: "o / O", chapter: 5, desc: "下 / 上に行を作って入力" },
            { key: "{数字}i / {数字}a", desc: "入力内容を Esc で指定回数繰り返す。3i- の後に Esc で ---" },
            { key: "x", desc: "カーソル位置の1文字を削除" },
            { key: "X", desc: "カーソルの左の1文字を削除" },
            { key: "R", desc: "Esc まで上書き入力" },
            { key: "~", desc: "英字の大文字と小文字を入れ替える" },
            { key: "{数字}x", desc: "指定した文字数を削除" },
            { key: "r{文字}", desc: "1文字を置き換える" },
            { key: "{数字}r{文字}", desc: "指定した文字数を同じ文字で置き換える（3r- で ---）" },
            { key: "s", desc: "1文字消して入力を始める" },
            { key: "{数字}s", desc: "指定した文字数を消して入力を始める" },
            { key: "dd", desc: "1行削除" },
            { key: "{数字}dd", desc: "今の行から指定した行数を削除" },
            { key: "dw", chapter: 7, desc: "次の単語の先頭まで削除" },
            { key: "ce", desc: "単語の末尾まで書き換える" },
            { key: "cw", desc: "単語の中では、今の位置から単語の末尾まで書き換える" },
            { key: "ct,", desc: "次のカンマの直前まで書き換える" },
            { key: "ct{文字}", desc: "指定文字の手前まで書き換える。ct: ならコロンは残す" },
            { key: "dt{文字}", desc: "指定文字の手前まで削除。dt, ならカンマは残す" },
            { key: "dj / dk", desc: "今の行と下 / 上の行をまとめて削除" },
            { key: "C", desc: "カーソルから行末まで書き換える" },
            { key: "diw", desc: "カーソルのある単語だけを削除" },
            { key: "cc", desc: "一行を書き換える" },
            { key: "ciw", chapter: 8, highlight: ["iw"], desc: "単語全体を書き換える" },
            { key: "daw", chapter: 8, highlight: ["aw"], desc: "単語と隣接する空白を削除" },
            { key: 'ci" / ci( / ci[', chapter: 8, highlight: ["i\"","i(","i["], desc: "引用符 / 丸括弧 / 角括弧の中を書き換える" },
            { key: "d%", desc: "対応する括弧まで、括弧ごと削除" },
            { key: "D", desc: "カーソルから行末まで削除" },
            { key: "u", desc: "直前の変更を取り消す" },
            { key: "Ctrl+r", desc: "取り消した変更を戻す" },
            { key: ".", desc: "直前の変更を繰り返す" },
            { key: "J", desc: "次の行とつなぐ" },
        ]
    },
    {
        title: "コピーと貼り付け",
        commands: [
            { key: "yy", desc: "1行コピー (ヤンク)" },
            { key: "yiw", chapter: 8, highlight: ["iw"], desc: "単語の途中からでも、その単語全体をコピー" },
            { key: "yw", desc: "今の位置から次の単語の直前までコピー" },
            { key: "ye", desc: "カーソルから単語の末尾までコピー" },
            { key: "{数字}p / {数字}P", desc: "指定回数貼り付ける。3P なら手前に3回" },
            { key: "ddp", desc: "行を切り取り、下の行と入れ替える" },
            { key: "p", desc: "文字は後ろ、行は下に貼り付け" },
            { key: "P", desc: "文字は前、行は上に貼り付け" },
        ]
    },
    {
        title: "モード変更",
        commands: [
            { key: "Esc", chapter: 1, highlight: ["Esc"], desc: "ノーマルモードに戻る" },
            { key: "v", chapter: 6, desc: "ビジュアルモードに入る" },
            { key: "V", desc: "行単位のビジュアルモード" },
            { key: "d / c / y", desc: "選択範囲を削除 / 変更 / コピー" },
            { key: "> / <", desc: "選択した行を字下げ / 戻す" },
            { key: ">> / <<", desc: "今の行を字下げ / 左に戻す" },
            { key: ">j / <j", desc: "今の行と下の行を字下げ / 左に戻す" },
            { key: "gv", desc: "直前の選択範囲をもう一度選択" },
            { key: "o", desc: "選択中に反対側の端へ移動" },
        ]
    },
    {
        title: '範囲を指定して編集',
        commands: [
            { key: 'd / c / y', desc: '移動や範囲と組み合わせて削除 / 書き換え / コピー。例は dw、ciw、y$' },
            { key: 'd$ / d0', desc: '行末まで / 行頭まで削除。d0 はカーソルの文字を残す' },
            { key: 'dG / dgg', desc: '今の行から最終行まで / 先頭行まで削除' },
            { key: 'df{文字}', desc: '指定した文字を含めて削除。df, なら次のカンマも消す' },
            { key: 'y$ / y0', desc: '行末まで / 行頭までコピー' },
            { key: 'iw / aw', desc: '単語のみ / 前後どちらかの空白を含む単語。viw で単語を選択' },
            { key: 'iW / aW', desc: '空白区切りで範囲を指定。ciW なら foo-bar をまとめて書き換え' },
            { key: 'ci{ / ci<', desc: '波括弧 / 山括弧の中を書き換える' },
            { key: "ci' / ci`", desc: '一重引用符 / バッククォートの中を書き換える' },
            { key: 'di" / da"', desc: '二重引用符の中だけ / 引用符ごと削除' },
            { key: 'yi( / ya(', desc: '丸括弧の中だけ / 括弧ごとコピー' },
            { key: 'gu / gU', desc: '範囲を小文字 / 大文字にする。gUiw で単語を大文字に変更' },
        ],
    },
    {
        title: '移動と目印',
        commands: [
            { key: '-', desc: '前の行の最初の文字へ。行頭の空白は飛ばす' },
            { key: 'gj / gk', desc: '折り返しを1行と数えて下 / 上へ移動' },
            { key: 'H / M / L', desc: '画面内の上 / 中央 / 下の行へ移動' },
            { key: 'm{英字}', desc: '現在位置に印を付ける。ma なら a に保存' },
            { key: "`a / 'a", desc: 'a の位置へ戻る / a の行の最初の文字へ移動' },
            { key: '#', desc: 'カーソル下の単語を手前に向かって検索' },
            { key: 'g* / g#', desc: '単語の一部に一致する箇所も含めて前方 / 後方へ検索' },
        ],
    },
];

export const advanced: Section[] = [
    {
        title: 'レジスタ',
        commands: [
            { key: '"0', desc: '直前にコピーした内容を使う。削除後も "0p で貼り付けられる' },
            { key: '"{英字}', desc: '保存先を指定。"ayiw で単語を a にコピー' },
            { key: '"add / "adw', desc: '行 / 次の単語の手前までを切り取って a に保存' },
            { key: '"ap / "aP', desc: 'a の内容を後ろ / 前に貼る。選択中は範囲を置き換える' },
        ],
    },
    {
        title: 'マクロ',
        commands: [
            { key: 'q{英字}', desc: '操作の録画を開始。qa なら a に記録' },
            { key: 'q', desc: '録画を停止。次の行への移動も録画すると続けて処理できる' },
            { key: '@{英字}', desc: '録画した操作を再生。@a なら a の内容を実行' },
            { key: '@@', desc: '直前に再生したマクロをもう一度実行' },
            { key: '{数字}@a', desc: '指定回数だけ再生。3@a なら a を3回実行' },
        ],
    },
    {
        title: '矩形選択',
        commands: [
            { key: 'Ctrl+v', desc: '四角く選択。Ctrl+v の後に G で最終行まで縦に選ぶ' },
            { key: 'I / A', desc: '選択した各行の左端に挿入 / 右端に追加。Esc で全行に反映' },
            { key: 'd / y', desc: '選んだ長方形を切り取り / コピー。p で形を保って貼る' },
        ],
    },
    {
        title: '数値と連番',
        commands: [
            { key: 'Ctrl+a', desc: 'カーソル位置か、その右にある数を1増やす' },
            { key: 'Ctrl+x', desc: '数を1減らす。3 Ctrl+x なら3減らす' },
            { key: 'g Ctrl+a', desc: '選択した各行の数に1、2、3…を足す。VG で最終行まで選択' },
            { key: 'g Ctrl+x', desc: '選択した各行の数から1、2、3…を引く' },
        ],
    },
    {
        title: '正規表現で検索',
        commands: [
            { key: '/^#', desc: '^ は行頭。行頭の # を探して Enter で確定' },
            { key: '/?$', desc: '$ は行末。行末の ? だけを探す' },
            { key: '.', desc: '任意の1文字。/c.t で cat や cut に一致' },
            { key: '[0-9]', desc: '0〜9 のどれか1文字。[a-z] は英小文字、[.] はピリオド' },
            { key: '\\d', desc: '数字1文字。/\\d\\d で連続した数字2文字を探す' },
            { key: '*', desc: '直前の文字を0回以上繰り返す。/A-*B は AB や A--B に一致' },
            { key: '.*', desc: '任意の文字の繰り返し。x.*x で行内の最初の x から最後の x まで一致' },
        ],
    },
    {
        title: '一括置換',
        commands: [
            { key: ':s', desc: ':s/旧/新/ と入力して Enter。今の行の最初の一致を置換' },
            { key: ':%s', desc: '全行で置換。:%s/old/new/g で全行のすべての old を new に変更' },
            { key: 'g / i', desc: '末尾の g は行内の全箇所、i は大文字と小文字を区別しない' },
            { key: ':s/x//g', desc: '置換先を空にすると削除。今の行の x をすべて消す' },
            { key: '\\r', desc: '置換先で改行を表す。:s/,/\\r/g でカンマごとに改行' },
            { key: '\\(…\\) / \\1', desc: '一致した部分を括弧で保存し、置換先で再利用。:s/\\(.*\\)/\\1: \\1/ で内容を繰り返す' },
        ],
    },
    {
        title: 'global コマンド',
        commands: [
            { key: ':g', desc: '一致した行で操作。:g/^#/d で # から始まる行を削除' },
            { key: ':v', desc: '一致しない行で操作。:v/^OK/d で OK から始まる行だけ残す' },
            { key: ':g/…/s', desc: ':g/^A/s/x$/y/ で A から始まる行だけ末尾の x を y に変更' },
        ],
    },
    {
        title: '行の操作',
        commands: [
            { key: ':d', desc: '今の行を削除。:2,4d なら2〜4行目を削除' },
            { key: ':sort', desc: '行を並べ替える。:sort! なら逆順' },
        ],
    },
];

export function findCommands(query: string, upper: boolean): Section[] {
    const term = query.trim().replace(/ctrl\s*\+\s*/gi, 'Ctrl+');
    if (!term) return upper ? advanced : basics;
    return [...basics, ...advanced].map(section => ({
        ...section, commands: section.commands.filter(({ key, desc }) =>
            key.includes(term) || desc.includes(term) || section.title.includes(term)),
    })).filter(section => section.commands.length);
}
