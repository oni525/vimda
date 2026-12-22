import { archive, type DailyExercise } from './practice/archive.ts';
import { newYearWeek } from './practice/newYearWeek.ts';
import { makeChallenges } from './practice/exercise.ts';

const schedule: DailyExercise[] = [
    ...archive,
    {
        id: '2026-12-17', legacyId: 'vim.golf-repeat',
        title: '同じ修正を繰り返す',
        label: '3つの old を new に変える',
        start: 'old old old',
        goal: 'new new new',
        task: '最初のデモと同じ問題です。3つの old を new に変えてください！',
        clue: '同じ編集が3回続きます。',
        hint: '`ciw` で最初の単語を直し、`w` で移動して `.` で繰り返します。',
        takeaway: '最初のデモは10打鍵でした。手順比較で見比べてみてください！',
        keys: 'ciwnew<Esc>w.w.',
    },
    {
        id: '2026-12-18', legacyId: 'vim.golf-lines',
        title: '自分の解き方を選ぶ',
        label: 'X と Y の行を消す',
        start: 'A\nX\nY\nB',
        goal: 'A\nB',
        task: 'X と Y の行を消してください！',
        clue: '真ん中の2行はまとめて消せます。',
        hint: '`V` で2行選んで消す方法と、`2dd` でまとめて消す方法があります。',
        takeaway: 'A と B が残りました！ 同じ打鍵数で解ける別の手順も探してみませんか？',
        keys: 'j2dd',
    },
    {
        id: '2026-12-19', title: '始発駅を追加', label: '両方の路線に A を足す',
        start: 'B--C--D\nB--E--F', goal: 'A--B--C--D\nA--B--E--F',
        task: '始発駅が A に変わりました。線路もつないでください！',
        clue: 'どちらの路線も、先頭に足すのは同じ3文字です。',
        hint: '`I` で A-- を入力して `Esc`。下の行で `.` を押します。',
        takeaway: '行頭に追加する操作を `.` で繰り返せば、カーソルを左端に戻す手間が省けます！',
        keys: 'IA--<Esc>j.',
    },
    {
        id: '2026-12-20', title: '片方だけ裏返し', label: '右の矢印を左向きにする',
        start: '-->   -->', goal: '-->   <--',
        task: '矢印を向かい合わせにしてください！',
        clue: '右の矢印の真ん中はそのままです。',
        hint: '`$` で行末に移動し、`r-` で置き換えます。2文字戻って `r<` を押します。',
        takeaway: '行末を起点にすると、矢印の間の空白を数えずに済みます！',
        keys: '$r-2hr<',
    },
    {
        id: '2026-12-21', title: 'あったかい一杯', label: 'milk を cocoa に変える',
        start: 'hot milk', goal: 'hot cocoa',
        task: '今日はホットココアにしましょう！',
        clue: 'hot と、その後ろの空白は残します。',
        hint: '`w` で milk の先頭に移動し、`cw` で cocoa に書き換えます。',
        takeaway: '`cw` なら、元の単語と文字数が違っても一度に書き換えられます！',
        keys: 'wcwcocoa<Esc>',
    },
    {
        id: '2026-12-22', title: '時刻表の訂正', label: '出発時刻を 09:45 に直す',
        start: 'Bus 08:15 / Gate 8', goal: 'Bus 09:45 / Gate 8',
        task: '出発が90分遅れます。乗り場は8番のままです！',
        clue: 'コロンの左右を1文字ずつ直します。',
        hint: '`f8` で最初の8に移動して `r9`。右に2文字進み、`r4` を押します。',
        takeaway: '`f8` は右にある最初の8で止まります。乗り場の8はそのまま残せます！',
        keys: 'f8r92lr4',
    },
    {
        id: '2026-12-23', title: '雪の日の運行表', label: '各行の末尾にある ON を OFF にする',
        start: 'LIFT A: ON\nGONDOLA: ON\nBUS: ON', goal: 'LIFT A: OFF\nGONDOLA: OFF\nBUS: OFF',
        task: '雪が強くなってきました。3つとも運休にしてください！',
        clue: 'どの行も、最後の N を FF に変えれば完成です。',
        hint: '行末で `s` を押し、FF と入力して `Esc`。次の行末で `.` です。',
        takeaway: '行の長さが違っても、`$` で毎回最後の文字に移動できます！',
        keys: '$sFF<Esc>j$.j$.',
    },
    {
        id: '2026-12-24', title: 'サンタの配達順', label: '北から南へ、往復を減らす',
        start: 'North 1\nSouth 1\nSouth 2\nNorth 2\nNorth 3',
        goal: 'North 1\nNorth 2\nNorth 3\nSouth 1\nSouth 2',
        task: '北の3軒を回ってから、南の2軒に届けてください！',
        clue: '南の2軒は、すでに正しい順番で並んでいます。',
        hint: '2行目で `2dd`。最終行に `G` で移り、`p` で貼ります。',
        takeaway: '南の2行を下に移しても、北の2行を上に移しても同じ順番になります！',
        keys: 'j2ddGp',
    },
    {
        id: '2026-12-25', title: 'プレゼントの仕切り', label: '3つの箱の間にリボンを入れる',
        start: '---< >---\n[book]\n[scarf]\n[tea]',
        goal: '[book]\n---<*>---\n[scarf]\n---<*>---\n[tea]',
        task: 'リボンの真ん中に星を付けて、箱と箱の間を飾ってください！',
        clue: '星を付けてからリボンを切り取ると、2本目にも星が付きます。',
        hint: '`4l` の後に `r*`。`dd` で切り取り、本とマフラーの行で `p` を押します。',
        takeaway: '切り取ったリボンは、貼り付けたあとも残っています。何度でも `p` で使えます！',
        keys: '4lr*ddpjp',
    },
    {
        id: '2026-12-26', title: '改名のお知らせ', label: '単独の fox だけを owl に変える',
        start: 'fox / foxes\nred fox\nfoxglove / fox',
        goal: 'owl / foxes\nred owl\nfoxglove / owl',
        task: 'foxes と foxglove は元のまま残してください！',
        clue: '最後の2行では、変えたい単語がどちらも行末にあります。',
        hint: '先頭を `ciw` で owl に変えます。下の行では `$` で行末に移り、`.` を押します。',
        takeaway: '`ciw` は単語の途中でも使えるので、最後の文字からでも単語全体を変更できます！',
        keys: 'ciwowl<Esc>j$.j$.',
    },
    {
        id: '2026-12-27', title: '星の配給係', label: '左の数字と同じ数の星を入れる',
        start: '0 [*]\n1 []\n3 []\n5 []',
        goal: '0 []\n1 [*]\n3 [***]\n5 [*****]',
        task: '一番上は空っぽにしてください。星はすべてかっこの中に入れましょう！',
        clue: '最初の星を消すと、カーソルは閉じかっこの上に残ります。',
        hint: '`3l` で星に移って `x`。閉じかっこの上で `P` を押します。',
        takeaway: '`x` で消した1文字も、`P` で何度でも貼り付けられます！',
        keys: '3lxjPjPPPjPPPPP',
    },
    ...newYearWeek,
];

export const dailyLessons = makeChallenges(schedule, { chapterId: 1, chapter: 'デイリーチャレンジ' })
    .map((lesson, index) => {
        const { id: date, language, legacyId } = schedule[index];
        // These five dates had different puzzles in the first preview.
        const revision = date >= '2026-12-21' && date <= '2026-12-25' ? 2 : 1;
        return { ...lesson, id: 'daily.' + date, date, revision, language, legacyId };
    });

export function dailyStars(date: string) {
    if (date < '2026-12-21') return '';
    const level = [5, 1, 2, 2, 3, 3, 4][new Date(date).getUTCDay()];
    return '★'.repeat(level) + '☆'.repeat(5 - level);
}

export function dailyLabel(date: string) {
    const weekday = '日月火水木金土'[new Date(date).getUTCDay()];
    return (date.slice(5).replace('-', '/') + '（' + weekday + '） ' + dailyStars(date)).trim();
}

export function japanDate(now = Date.now()) {
    return new Date(now + 9 * 3600000).toISOString().slice(0, 10);
}

export function dailyIndex(date: string | null, today: string) {
    return dailyLessons.findIndex(item => item.date === date && item.date <= today);
}

export function dailyUrl(href: string, date: string | null) {
    const url = new URL(href);
    if (date) url.searchParams.set('daily', date);
    else url.searchParams.delete('daily');
    return url.href;
}
