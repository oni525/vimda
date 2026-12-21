import type { Exercise } from './exercise.ts';

export const newYearWeek: Exercise[] = [
    {
        id: '2026-12-28', title: '気の早い感嘆符', label: '先頭の !! を文末へ移す',
        start: '!!HAPPY NEW YEAR', goal: 'HAPPY NEW YEAR!!',
        task: '「！」が先に飛び出しました！', clue: '記号が続くところも、ひとまとまりです。',
        hint: '先頭で `dw` を押し、`$` で行末に移ります。', takeaway: '`dw` で切り取った !! は、行末で `p` を押すと最後の文字の後ろに入ります。', keys: 'dw$p',
    },
    {
        id: '2026-12-29', title: '年越しそば', label: 'そばとお茶だけを残す',
        start: 'soba + mochi + soup + tea', goal: 'soba + tea',
        task: 'お餅とスープは明日にしましょう！', clue: '消す範囲には + が2つ入ります。',
        hint: '最初の + から最後の + まで、`w` で何回進みますか？',
        takeaway: '`w` は + にも止まります。最後の + の手前まで選んで消します。', keys: 'wv4whd',
    },
    {
        id: '2026-12-30', title: '去年の記録', label: '両端の年だけ 2027 に変える',
        start: '2026 | 2026 | 2026', goal: '2027 | 2026 | 2027',
        task: '真ん中の 2026 は残してください！', clue: '直すのは両端の年の末尾だけです。',
        hint: '最初の 6 を `r7` で直したら、次は行末です。',
        takeaway: '`$` で行末に移り、`.` で同じ1文字の置き換えを繰り返せます。', keys: 'f6r7$.',
    },
    {
        id: '2026-12-31', title: '除夜の鐘', label: 'don をハイフンで3つつなぐ',
        start: 'don-!', goal: 'don-don-don!',
        task: '鐘をあと2回鳴らしましょう！', clue: 'don と一緒に区切りもコピーできます。',
        hint: '`v` で選び始め、`w` でハイフンまで進みます。',
        takeaway: 'don- を2回足したら、! の直前のハイフンだけを消します。', keys: 'vwy0P0P$hx',
    },
    {
        id: '2027-01-01', title: '福袋の整理券', label: '各番号の英字を2桁の数字の後ろへ移す',
        start: 'A12 red\nB34 gold\nC56 blue\nD78 pink\nE90 lime', goal: '12A red\n34B gold\n56C blue\n78D pink\n90E lime',
        task: '毎回どこから始めれば、同じ操作で並べ替えられますか？', clue: '番号はどれも英字1文字と数字2桁です。',
        hint: '`x` で英字を切り取り、`l` で右に移って `p` で貼ります。',
        takeaway: '`+` で次の行の先頭へ移れば、同じ操作を繰り返せます。', keys: 'xlp+xlp+xlp+xlp+xlp',
    },
    {
        id: '2027-01-02', title: 'おみくじの裏書き', label: '# の後ろにあるメモだけを消す',
        start: 'sun#east\nrain#pm\nwind\nsnow#late\nmoon#full', goal: 'sun#\nrain#\nwind\nsnow#\nmoon#',
        task: '# は残します。メモのない行もそのままです！', clue: '1行ずつなら、# の次の文字から行末まで消せます。',
        hint: '`/` で # を検索し、右に1文字移ってメモを消します。',
        takeaway: '`n` で次の # を探すと、メモのない行を飛ばせます。', keys: '/#<Enter>ldwnl.nl.nl.',
    },
    {
        id: '2027-01-03', title: '初売りの値札', label: '各行の末尾の $ を金額の前へ移す',
        start: 'tea 5$\ncake 12$\njam 8$\ncoffee 15$\nbread 3$', goal: 'tea $5\ncake $12\njam $8\ncoffee $15\nbread $3',
        task: '品名の長さや桁数が違っても、同じ手順で直せますか？', clue: '行末の $ を切り取ったら、数字の先頭を探します。',
        hint: '`0` で行頭に戻り、`w` で金額の先頭へ移ります。',
        takeaway: '金額の先頭で `P` を押すと、桁数に関係なく左に $ が入ります。', keys: '$x0wPj$x0wPj$x0wPj$x0wPj$x0wP',
    },
];
