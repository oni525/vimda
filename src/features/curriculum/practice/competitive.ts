import { splitKeystrokes } from '../keystrokes.ts';
import type { Lesson } from '../types.ts';

interface Exercise {
    id: string;
    title: string;
    start: string;
    goal: string;
    task: string;
    hint: string;
    takeaway: string;
    keys: string;
}

const exercises: Exercise[] = [
    {
        id: 'wide-accumulators',
        title: '集計の型を直す',
        start: `int sum = 0;
int best = 0;
int current = 0;
for (int i = 0; i < n; ++i) {
  current += a[i];
  sum += current;
  best = max(best, current);
}`,
        goal: `long long sum = 0;
long long best = 0;
long long current = 0;
for (int i = 0; i < n; ++i) {
  current += a[i];
  sum += current;
  best = max(best, current);
}`,
        task: '集計値が大きくなるので、先頭3行の型を long long にしよう。ループの添字は int のままで。',
        hint: '1行目の型を直したあと、`+` で次の行の本文先頭へ。`.` で同じ変更を繰り返せるよ。',
        takeaway: '`+` は次の行の最初の空白でない文字へ移動するよ。同じ列を狙う `j` に行頭移動を足す手間が省けるね。',
        keys: 'cwlong long<Esc>+.+.',
    },
    {
        id: 'loop-boundary',
        title: 'ループの境界を直す',
        start: `for (int i = 0; i <= n; ++i) {
  total += values[i];
}`,
        goal: `for (int i = 0; i < n; ++i) {
  total += values[i];
}`,
        task: '添字が n に達すると配列の外を読むよ。ループ条件を i < n に直そう。',
        hint: '条件の比較演算子にある = は、この行で2つ目の = だよ。',
        takeaway: '`2`、`f`、`=` で2つ目の = に飛んで、`x` でその記号だけ消せるよ。',
        keys: '2f=x',
    },
    {
        id: 'remove-debug-output',
        title: '提出前にログを消す',
        start: `int best = a.front();
cerr << best << '\\n';
for (int x : a) best = max(best, x);
cerr << a.size() << '\\n';
cout << best << '\\n';`,
        goal: `int best = a.front();
for (int x : a) best = max(best, x);
cout << best << '\\n';`,
        task: '途中経過を出す cerr の2行を削除しよう。答えを出す cout の行は残してね。',
        hint: '最初の cerr を検索したら、次の一致には `n` で移動できるよ。',
        takeaway: '`dd` で行を消したあとも検索語は残るよ。`n` で次のログに移って、もう一度 `dd` で消せるね。',
        keys: '/cerr<Enter>ddndd',
    },
    {
        id: 'tie-break',
        title: '同点の優先順位を直す',
        start: `int best = 0, winner = -1;
for (int id = 0; id < n; ++id) {
  if (score[id] > best || (score[id] == best && id > winner)) {
    best = score[id];
    winner = id;
  }
}`,
        goal: `int best = 0, winner = n;
for (int id = 0; id < n; ++id) {
  if (score[id] > best || (score[id] == best && id < winner)) {
    best = score[id];
    winner = id;
  }
}`,
        task: '得点は0以上。同点なら小さい番号を選ぶように、winner の初期値と同点時の比較を直そう。',
        hint: '最初の行の -1 を n に変え、id > winner の比較だけを反転しよう。',
        takeaway: '`2`、`s` で -1 をまとめて入力に置き換えられるよ。同点側の比較は検索して `r` で反転できる。',
        keys: 'f-2sn<Esc>/id ><Enter>f>r<',
    },
    {
        id: 'zero-based-index',
        title: '添字を0始まりに揃える',
        start: `for (int i = 1; i <= n; ++i) {
  sum += a[i - 1];
  cout << (i - 1) << ' ' << sum << '\\n';
}`,
        goal: `for (int i = 0; i < n; ++i) {
  sum += a[i];
  cout << (i) << ' ' << sum << '\\n';
}`,
        task: 'ループを0始まりにし、添字と出力番号から - 1 を取り除こう。出力の括弧は目標どおり残してね。',
        hint: '最初にループの境界を直してから、空白を含めて「 - 1」を検索しよう。',
        takeaway: '最初の「 - 1」を `4`、`x` で消したら、`n` と `.` で2箇所目にも同じ削除を使えるよ。',
        keys: 'f1r0f=x/ - 1<Enter>4xn.',
    },
    {
        id: 'eight-directions',
        title: '4方向を8方向に増やす',
        start: `const int dr[] = {-1, 0, 1, 0};
const int dc[] = {0, 1, 0, -1};
for (int d = 0; d < 4; ++d) {
  visit(r + dr[d], c + dc[d]);
}`,
        goal: `const int dr[] = {-1, 0, 1, 0, -1, -1, 1, 1};
const int dc[] = {0, 1, 0, -1, -1, 1, -1, 1};
for (int d = 0; d < 8; ++d) {
  visit(r + dr[d], c + dc[d]);
}`,
        task: '斜めの4方向を目標の順番で追記し、探索回数も8にしよう。上下左右の定義は残してね。',
        hint: '各行の閉じ波括弧の直前に追記すると、元の4方向を保ったまま配列を延ばせるよ。',
        takeaway: '`f` と `}` で閉じ波括弧に移り、`i` でその手前に追記できる。既存の値を打ち直さなくて済むよ。',
        keys: 'f}i, -1, -1, 1, 1<Esc>j0f}i, -1, 1, -1, 1<Esc>j0f4r8',
    },
    {
        id: 'input-order',
        title: '入力の順序をそろえる',
        start: `cin >> m >> n;
vector<vector<int>> grid(n, vector<int>(m));`,
        goal: `cin >> n >> m;
vector<vector<int>> grid(n, vector<int>(m));`,
        task: '入力は行数 n、列数 m の順だよ。読み込む順番を直そう。',
        hint: '入力行の m と n は、どちらも1文字だけ置き換えればいいよ。',
        takeaway: '`f` で置き換えたい文字に移動して、`r` でその場の1文字を差し替えられるよ。',
        keys: 'fmrnfnrm',
    },
    {
        id: 'widen-product',
        title: '剰余を取る前に積を広げる',
        start: 'return a * b % MOD;',
        goal: 'return 1LL * a * b % MOD;',
        task: 'a と b は最大 10⁹ の int。積を計算する前に 1LL を掛けて、long long で計算しよう。',
        hint: '`w` で a の先頭に移動して、`i` でその手前に式を足そう。',
        takeaway: '戻り値の型が long long でも、int 同士の積は先に int で計算されるよ。最初のオペランドの前なら `w` と `i` で差し込める。',
        keys: 'wi1LL * <Esc>',
    },
    {
        id: 'prefix-sum-range',
        title: '累積和の区間を直す',
        start: 'return prefix[r - 1] - prefix[l];',
        goal: 'return prefix[r] - prefix[l - 1];',
        task: 'l と r は1始まりで、どちらの端も含むよ。先頭 k 個の和 prefix[k] を使って、正しい区間和に直そう。',
        hint: '角括弧の中身だけを変えたいときは `ci[` が使えるよ。',
        takeaway: '`ci[` の `i` は inner。添字が何文字あっても、両側の角括弧を残して中身を入れ替えられるよ。',
        keys: 'f[ci[r<Esc>f[ci[l - 1<Esc>',
    },
    {
        id: 'sort-before-unique',
        title: '重複を消す前にソートする',
        start: `a.erase(unique(a.begin(), a.end()), a.end());
sort(a.begin(), a.end());
cout << a.size() << '\\n';`,
        goal: `sort(a.begin(), a.end());
a.erase(unique(a.begin(), a.end()), a.end());
cout << a.size() << '\\n';`,
        task: 'unique がまとめるのは隣り合う同じ値。ソートを先に行うよう、最初の2行を入れ替えよう。',
        hint: '`dd` で1行目を切り取ると、元の2行目がカーソルの行に繰り上がるよ。',
        takeaway: '`dd` で切り取った行を `p` で今の行の下に置くと、隣り合う2行を入れ替えられるよ。',
        keys: 'ddp',
    },
    {
        id: 'unvisited-distance',
        title: '未訪問と距離0を区別する',
        start: `vector<int> dist(n, 0);
dist[s] = 0;
bfs(graph, s, dist);
if (dist[t] == 0) cout << "unreachable\\n";`,
        goal: `vector<int> dist(n, -1);
dist[s] = 0;
bfs(graph, s, dist);
if (dist[t] == -1) cout << "unreachable\\n";`,
        task: 'BFS は -1 を未訪問として扱うよ。配列の初期値と到達判定を直し、始点の距離 0 は残そう。',
        hint: '1つ目の 0 を `s` で -1 に置き換えたら、最終行の 0 に移動して変更を繰り返そう。',
        takeaway: '`s` はカーソル下の1文字を消して入力に入る。打ち込んだ文字まで `.` に記憶されるから、次の 0 もまとめて -1 にできるよ。',
        keys: 'f0s-1<Esc>Gf0.',
    },
    {
        id: 'output-min-and-max',
        title: '最小値と最大値を別々に出力する',
        start: "cout << lo << '\\n';",
        goal: `cout << lo << '\\n';
cout << hi << '\\n';`,
        task: '最小値 lo の次の行に、最大値 hi も出力しよう。',
        hint: '今の行を `yy` でコピーし、`p` で次の行に置いてから変数名を直そう。',
        takeaway: '出力の形が同じなら、`yy` と `p` で行を複製し、違う単語だけを `ciw` で入れ替えられるよ。',
        keys: 'yypflciwhi<Esc>',
    },
    {
        id: 'ceil-division',
        title: '必要な箱数を切り上げで求める',
        start: 'return (prefix[r] - prefix[l]) / width;',
        goal: 'return (prefix[r] - prefix[l] + width - 1) / width;',
        task: '荷物の個数を箱の容量 width で割っているよ。余りがあれば箱がもう1つ要るので、割る前に括弧の中へ width - 1 を足そう。',
        hint: '`f` と `(` で開き括弧へ。そこから `%` で対応する閉じ括弧に移動できるよ。',
        takeaway: '`%` は対応する括弧へ移動する。閉じ括弧の位置で `i` を使えば、元の式を保ったまま項を足せるよ。',
        keys: 'f(%i + width - 1<Esc>',
    },
    {
        id: 'reset-per-test-case',
        title: 'テストケースごとに集計を初期化する',
        start: `long long sum = 0;
int hits = 0;
while (t--) {
  int n;
  cin >> n;
  for (int i = 0; i < n; ++i) {
    int x;
    cin >> x;
    sum += x;
    hits += x > 0;
  }
  cout << sum << ' ' << hits << '\\n';
}`,
        goal: `while (t--) {
  long long sum = 0;
  int hits = 0;
  int n;
  cin >> n;
  for (int i = 0; i < n; ++i) {
    int x;
    cin >> x;
    sum += x;
    hits += x > 0;
  }
  cout << sum << ' ' << hits << '\\n';
}`,
        task: '前のケースの集計が持ち越されているよ。先頭の初期化2行を while の中へ移し、字下げをそろえよう。',
        hint: '`2dd` と `p` で2行を移したら、`V` と `j` でその2行を選び、`>` で字下げしよう。',
        takeaway: '行をまとめて移すなら `2dd` と `p`。移した直後に行単位で選べば、`>` 1回で同じ深さにそろえられるよ。',
        keys: '2ddpVj>',
    },
    {
        id: 'include-grid-border',
        title: 'グリッドの0行・0列を含める',
        start: `if (0 < nr && nr < h && 0 < nc && nc < w) {
  visit(nr, nc);
}`,
        goal: `if (0 <= nr && nr < h && 0 <= nc && nc < w) {
  visit(nr, nc);
}`,
        task: '行と列は0始まり。0行目・0列目も探索できるように、下限の比較を2か所直そう。',
        hint: '`f<` で最初の比較記号へ。次の下限まで、同じ文字を探す `;` を2回使えるよ。',
        takeaway: '`;` は直前の `f` を同じ方向に繰り返す。間にある上限を飛ばしたら、`.` で下限に同じ変更を加えよう。',
        keys: 'f<a=<Esc>;;.',
    },
    {
        id: 'add-reverse-edge',
        title: '無向辺を両側に登録する',
        start: `for (auto [u, v] : edges) {
  adj[u].push_back(v);
}`,
        goal: `for (auto [u, v] : edges) {
  adj[u].push_back(v);
  adj[v].push_back(u);
}`,
        task: '無向グラフなのに u から v にしか進めないよ。逆向きの辺も隣接リストに登録しよう。',
        hint: '辺を登録する行を複製して、コピーした行だけで u と v を入れ替えよう。',
        takeaway: '構造が同じ行は `yy` と `p` で複製できる。今回のように差分が1文字ずつなら、`f` と `r` で差し替えよう。',
        keys: 'jyypfurvfvru',
    },
    {
        id: 'skip-stale-distance',
        title: '古い距離を使った探索を防ぐ',
        start: `while (!pq.empty()) {
  auto [d, v] = pq.top();
  pq.pop();
  relax_from(v, d);
  if (d == dist[v]) continue;
}`,
        goal: `while (!pq.empty()) {
  auto [d, v] = pq.top();
  pq.pop();
  if (d != dist[v]) continue;
  relax_from(v, d);
}`,
        task: '最短距離が更新されても、更新前の距離がキューに残ることがある。取り出した距離が dist[v] と違う場合は、辺を調べる前にスキップしよう。',
        hint: '比較を直した行を切り取って、辺を調べる行の上に置こう。',
        takeaway: '`dd` で切り取った行は `P` でカーソル行の上に置ける。条件を直してから行ごと移すと、判定を打ち直さずに済むよ。',
        keys: '4jf=r!ddkP',
    },
    {
        id: 'remove-nested-debug',
        title: '入れ子のデバッグ処理を消す',
        start: `int answer = solve(a);
if (debug) {
  for (int x : a) {
    cerr << x << ' ';
  }
  cerr << '\\n';
}
cout << answer << '\\n';`,
        goal: `int answer = solve(a);
cout << answer << '\\n';`,
        task: '提出前に if (debug) のブロックを丸ごと消そう。答えを計算する行と出力する行は残してね。',
        hint: 'ブロックを開く波括弧にカーソルを置くと、`d%` で対応する閉じ波括弧まで消せるよ。',
        takeaway: '`d%` は対応する括弧まで消すので、入れ子の途中で止まらない。波括弧の手前に残った行は `dd` で消そう。',
        keys: 'j$d%dd',
    },
    {
        id: 'min-priority-queue',
        title: '優先度付きキューで最小距離を取り出す',
        start: `using Node = pair<long long, int>;
priority_queue<Node, vector<Node>, less<Node>> pq;
pq.emplace(0, start);`,
        goal: `using Node = pair<long long, int>;
priority_queue<Node, vector<Node>, greater<Node>> pq;
pq.emplace(0, start);`,
        task: 'Node の先頭要素は距離。今のキューは最大の値から取り出すよ。Dijkstra 法で最小距離を先に取り出せるよう、比較関数を greater に直そう。',
        hint: '比較関数は2つ目のコンマの後。そこまで移動したら、型名だけを `ciw` で置き換えよう。',
        takeaway: '`2f,` で2つ目のコンマに飛び、`w` で次の単語に移れる。`ciw` ならテンプレート引数を残したまま比較関数の名前だけを変えられるよ。',
        keys: 'j2f,wciwgreater<Esc>',
    },
    {
        id: 'knapsack-descending',
        title: '同じ品物を2回使わないDPに直す',
        start: `for (int s = w; s <= cap; ++s) {
  dp[s] = max(dp[s], dp[s - w] + value);
}`,
        goal: `for (int s = cap; s >= w; --s) {
  dp[s] = max(dp[s], dp[s - w] + value);
}`,
        task: '品物はそれぞれ1回まで。小さい容量から更新すると、同じ品物を使った直後の値をまた参照してしまう。容量の大きい方から更新しよう。',
        hint: '変えるのは for の行だけ。開始値と終了値、比較記号、増減の向きを見比べよう。',
        takeaway: '単語まるごとの入れ替えは `ciw`、比較記号の1文字だけなら `r`。回数を付けた `2r-` なら連続する2文字をまとめて置き換えられるよ。',
        keys: 'f=wciwcap<Esc>f<r>fcciww<Esc>f+2r-',
    },
];

export const practiceLessons: Lesson[] = exercises.map((exercise, index) => ({
    id: `practice.${exercise.id}`,
    revision: 1,
    order: index + 1,
    chapterId: 1,
    chapter: '競プロのコード編集',
    title: exercise.title,
    kind: 'golf',
    prerequisites: [],
    objectives: exercise.task,
    introducedCommands: [],
    initialState: { text: exercise.start, cursor: 0, mode: 'NORMAL', selection: null },
    checkpoints: [{ text: exercise.goal, mode: 'NORMAL', label: '目標のコードにして、Normalに戻る' }],
    completion: { requiredCommands: [] },
    intro: exercise.task,
    hints: ['目標のコードにして、Normalに戻る', exercise.hint, exercise.keys],
    feedback: exercise.takeaway,
    referenceSolutions: [exercise.keys],
    scoringPolicy: 'golf',
    par: splitKeystrokes(exercise.keys).length,
}));
