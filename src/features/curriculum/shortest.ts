import { splitKeystrokes } from './keystrokes.ts';
import type { Lesson } from './types.ts';

interface ShorterRoute {
    // One sequence per checkpoint, in the order the player must reach them.
    steps: string[];
    explanation: string;
}

// Optional improvements on the teaching examples. Keep advanced commands out
// of the hints and of the list used to check the learning order.
export const shorterRoutes: Partial<Record<string, ShorterRoute>> = {
    'vim.repeat': {
        steps: ['cwnew<Esc>w.'],
        explanation: 'どちらの old も先頭から書き換えるので、`cw` で同じ編集を繰り返せます！',
    },
    'vim.repeat-search': {
        steps: ['*cwdog<Esc>n.'],
        explanation: '`*` と `n` で単語の先頭に移るので、`cw` で末尾まで書き換えられます！',
    },
    'practice.freezer-last': {
        steps: ['djjp'],
        explanation: '`dj` で今の行と下の行を切り取ります。`j` で最終行に移り、`p` で貼ります。',
    },
    'daily.2026-12-21': {
        steps: ['wCcocoa<Esc>'],
        explanation: '`w` で milk に移り、`C` でそこから行末まで書き換えます。',
    },
    'advanced.again': {
        steps: ['qa0r>$r<jq4@a'],
        explanation: '録画した操作を残り4行に繰り返すには、`@a` の前に `4` を付けます。',
    },
    'advanced.suffix': {
        steps: ['ll<C-v>GA:<Esc>'],
        explanation: '矩形選択中に `G` を押すと、最後の空港まで一気に選べます。',
    },
    'advanced.rotate': {
        steps: ['<C-v>Gd$p'],
        explanation: '`G` で最終行まで選びます。列を切り取ったら、行末で `p` を押します。',
    },
    'advanced.start': {
        steps: [':%s/^#//<Enter>'],
        explanation: '`:%s` で全行を対象に、行頭の # だけを空文字に置き換えます。',
    },
    'advanced.class': {
        steps: [':%s/[0-9]/*/g<Enter>'],
        explanation: '数字を * に置き換えます。末尾の `g` で各行の2個目以降も変わります。',
    },
    'advanced.once': {
        steps: [':%s/x.*x/<Enter>'],
        explanation: '置換先が空なら、最後の区切りを省いて `Enter` で確定できます。',
    },
    'practice.photo-files': {
        steps: [':%s/jp/pn<Enter>'],
        explanation: 'jpg と png は最後の g が同じです。各行の jp だけを pn に置き換えます。',
    },
    'advanced.store': {
        steps: ['ywj$vpjv"0p'],
        explanation: '語頭から `yw` でコピーします。次の行は短いので、`j` だけで Y に移れます！',
    },
    'advanced.keep': {
        steps: ['ywj$vpj$v"0pjv"0p'],
        explanation: '`yw` で署名をコピーし、2回目からは `"0p` で貼ります。最後の行は `j` だけで c に移れます！',
    },
    'advanced.pair': {
        steps: ['"aywj"bywqcj$v"apjv"bpq2@c'],
        explanation: '各行の先頭で `yw` を使います。2行分の貼り付けを c に録画し、残り4行を `2@c` で仕上げます！',
    },
    'daily.2026-12-26': {
        steps: ['*cwowl<Esc>n.n.'],
        explanation: '`*` で単語全体が fox の場所だけを探します。検索で語頭に移るので、`cw` で書き換えられます！',
    },
    'daily.2026-12-27': {
        steps: ['3lxjPj3Pj5P'],
        explanation: '`P` の前に数字を付けると、切り取った星をまとめて貼れます。`5P` なら2打鍵で星が5つ入ります！',
    },
    'daily.2026-12-29': {
        steps: ['wd4w'],
        explanation: '最初の + で `d4w` を押すと、最後の + の手前まで消せます。',
    },
    'daily.2026-12-30': {
        steps: ['<C-a>$<C-a>'],
        explanation: '`<C-a>` で年を1増やします。`$` で行末に移り、もう一度 `<C-a>` を押します。',
    },
    'daily.2026-12-31': {
        steps: ['yt!2P$X'],
        explanation: '`yt!` で ! の手前までコピーし、`2P` で2回貼ります。行末で `X` を押すと左の1文字を消せます。',
    },
    'daily.2027-01-01': {
        steps: ['<C-v>Gdlp'],
        explanation: '`<C-v>` と `G` で英字の列を選んで切り取り、2桁目で `p` を押すと縦に貼れます。',
    },
    'daily.2027-01-02': {
        steps: [':%s/#.*/#<Enter>'],
        explanation: '`:%s` で全行を対象に、# から行末までを # に置き換えます。# がない行はそのままです。',
    },
    'daily.2027-01-03': {
        steps: ['qa$xF pjq4@a'],
        explanation: '`qa` で録画を始めます。行末の $ を切り取り、空白まで戻って貼り、次の行に移ります。`q` で止めて `4@a` で残り4行に繰り返します。',
    },
    'practice.night-mode': {
        steps: ['flcwdark<Esc>'],
        explanation: 'light は1語なので、先頭に移動すれば `cw` で書き換えられます！',
    },
    'practice.quiet-log': {
        steps: ['jddj.'],
        explanation: '1行消すと次の行が繰り上がります。もう1行下に移動して `.` で削除を繰り返します。',
    },
    'practice.csv-column': {
        steps: ['f,dt,j.j.'],
        explanation: '`dt,` で次のカンマの手前まで削除します。入力モードに入らずに済みます！',
    },
    'vim.move-horizontal': {
        steps: ['ll', 'h0'],
        explanation: '左に1文字戻ったら、`0` で行頭へ移動できます。',
    },
    'vim.move-tour': {
        steps: ['G$', 'kh'],
        explanation: '`G` で最終行へ、`$` で行末へ移動すると、2打鍵で右下に着きます。',
    },
    'vim.move-insert': {
        steps: ['j$iu<Esc>'],
        explanation: '`$` で行末の e に移動し、`i` でその前に u を入れます。',
    },
    'vim.edit-review': {
        steps: ['lxra'],
        explanation: 'o を `x` で消すと、次の文字がカーソルの下に来ます。そのまま `ra` で a に置き換えます。',
    },
    'vim.append-review': {
        steps: ['A:<Enter>read<Esc>'],
        explanation: '入力中に `Enter` で改行すると、そのまま次の行も書けます。',
    },
    'vim.select-characters': {
        steps: ['ve', '<Esc>'],
        explanation: '選択を始めてから `e` を押すと、単語の末尾まで選べます。',
    },
    'vim.change-selection': {
        steps: ['vecbig<Esc>'],
        explanation: '`ve` で単語の末尾まで選び、`c` で書き換えます。',
    },
    'vim.review-character-selection': {
        steps: ['dwye$p'],
        explanation: '`dw` で XX と空白を削除し、`ye` で red の末尾までコピーします。`$` でコロンに移り、`p` で貼り付けます。',
    },
    'vim.operators-review': {
        steps: ['cebig<Esc>jdj'],
        explanation: '`j` で X の行に移り、`dj` でその行と次の行をまとめて消します。',
    },
    'vim.objects-review': {
        steps: ['ct"i<Esc>'],
        explanation: '先頭の h は残せます。`ct"` で今の位置から引用符の手前までを消し、i を入力します。',
    },
    'vim.search': {
        steps: ['/c<Enter>', 'n', 'N'],
        explanation: 'この文章では c が出てくるのは cat の先頭だけなので、1文字の検索で同じ場所に移れます。',
    },
    'vim.search-review': {
        steps: ['2WCnew<Esc>'],
        explanation: '大文字の `W` は空白で区切ったまとまりをたどります。`2W` で old に進み、`C` で行末まで書き換えます。',
    },
    'vim.repeat-review': {
        steps: ['I- <Esc>G.'],
        explanation: '先頭行に印を付けたら、`G` で最終行に移動して `.` で繰り返します。',
    },
    'vim.edit-settings': {
        steps: ['ci"new<Esc>jr2'],
        explanation: '`ci"` はカーソルの右にある引用符の中も対象にできます。`j` で短い次の行に移ると、行末の 1 に着きます。',
    },
    'vim.golf-repeat': {
        steps: ['cwnew<Esc>w.w.'],
        explanation: '単語の先頭にいるので、`cw` で末尾まで書き換えられます。次の単語では `.` で同じ変更を繰り返します。',
    },
    'vim.golf-lines': {
        steps: ['jdj'],
        explanation: '`j` で X の行へ移動します。`d` に下移動の `j` を組み合わせると、今の行と次の行をまとめて消せます。',
    },
    'practice.remove-debug-output': {
        steps: ['jddj.'],
        explanation: '最初のログを `dd` で消すと残りの行が繰り上がります。もう1行下に移動し、`.` で削除を繰り返します。',
    },
    'practice.tie-break': {
        steps: ['$hXrn2j$F>r<'],
        explanation: '行末から1文字戻り、`X` で左のマイナスを消します。条件式は行末から `F>` で最後の比較記号を探します。',
    },
    'practice.zero-based-index': {
        steps: ['f1r0f=x/ -<Enter>4xn.'],
        explanation: '空白とハイフンだけで2か所を検索できます。`4x` で余分な4文字を消し、`n.` で次も同じように消します。',
    },
    'practice.eight-directions': {
        steps: ['f}2i, -1<Esc>2a, 1<Esc>+f}2i, -1, 1<Esc>+f4r8'],
        explanation: '`2i` と `2a` は入力した内容を2回挿入します。2行目は「, -1, 1」をひとまとまりにして繰り返します。',
    },
    'practice.prefix-sum-range': {
        steps: ['f-h4xflp'],
        explanation: 'ハイフンの手前から `4x` で「 - 1」を切り取り、`fl` で l に移って `p` で貼り付けます。',
    },
    'practice.output-min-and-max': {
        steps: ['yyp2wcwhi<Esc>'],
        explanation: '複製した行の先頭から `2w` で lo に移動し、`cw` で hi に書き換えます。',
    },
    'practice.ceil-division': {
        steps: ['f)i + width - 1<Esc>'],
        explanation: '右側にある最初の閉じ括弧に `f)` で移動し、その手前に式を足します。',
    },
    'practice.reset-per-test-case': {
        steps: ['djp>j'],
        explanation: '`dj` で2行を切り取り、`p` でループの先頭に貼り付けます。そこから隣の行までまとめて字下げします。',
    },
    'practice.remove-nested-debug': {
        steps: ['j6dd'],
        explanation: '削除する範囲は if から閉じ括弧までの6行です。`6dd` でまとめて消せます。',
    },
    'practice.min-priority-queue': {
        steps: ['jflcwgreater<Esc>'],
        explanation: '2行目で最初の小文字の l は less の先頭です。`fl` で直接移動できます。',
    },
    'practice.knapsack-descending': {
        steps: ['fwcwcap<Esc>f<r>fccww<Esc>f+2r-'],
        explanation: '`fw` と `fc` で値の先頭を直接探し、`cw` でそれぞれ末尾まで書き換えます。',
    },
};

export function solutionKeys(lesson: Lesson) {
    const reference = splitKeystrokes(lesson.referenceSolutions[0]);
    const route = shorterRoutes[lesson.id];
    const shortest = route ? route.steps.flatMap(splitKeystrokes) : reference;
    return { reference, shortest, explanation: route?.explanation };
}
