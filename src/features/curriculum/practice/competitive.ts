import { splitKeystrokes } from '../keystrokes.ts';
import type { Lesson } from '../types.ts';

interface Exercise {
    id: string;
    title: string;
    start: string;
    goal: string;
    task: string;
    clue: string;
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
        task: '集計値が大きくなるので、先頭3行の型を long long に変えてください！',
        clue: 'ループの添字だけは int のままです。',
        hint: '1行目の型を直したら、`+` で次の行に移り、`.` で同じ編集を繰り返します。',
        takeaway: '`+` で次の行の本文の先頭に移動します。行頭に同じ修正が続くときは `+` と `.` で済みます！',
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
        task: '配列の範囲を超えないように、ループ条件を i < n に直してください！',
        clue: '消したい = は、この行の2つ目の = です。',
        hint: '`f` に回数を付けて2つ目の = に移動し、`x` で消します。',
        takeaway: '`2f=` は右にある2つ目の = まで移動します。1つ目で止まる必要はありません。',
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
        task: '提出前に、ログを出す cerr の2行を消してください！',
        clue: '答えを出す cout の行は残します。',
        hint: 'cerr を検索し、`dd` で行を削除します。次の cerr は `n` で探せます。',
        takeaway: '`dd` で行を消しても検索語は残ります。次のログは `n` で探せます！',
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
        task: '同点なら番号の小さい人が勝つように直してください。得点は0以上です。',
        clue: '全員が0点でも、最初の人を選べる初期値にします。',
        hint: 'winner の初期値を n に変え、id > winner の不等号を逆にします。',
        takeaway: '`2s` で -1 をまとめて消し、n と入力できます。不等号の変更は `r` で1文字です。',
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
        task: 'ループを0始まりに直し、添字と出力番号もそろえてください！',
        clue: 'i が0から始まれば、1を引く必要はありません。',
        hint: 'ループの範囲を直し、空白を含めて「 - 1」を検索します。出力の括弧は残します。',
        takeaway: '`4x` で空白を含む4文字を消せます。同じ箇所が続くなら `n` で探し、`.` で削除できます！',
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
        task: '斜めの4方向を加え、8方向すべてを探索できるようにしてください！',
        clue: 'dr と dc の同じ位置の数字が、移動先を表すペアです。',
        hint: '各配列の } の手前に4つずつ値を追加し、ループの上限を8にします。',
        takeaway: '`f}` で閉じ波括弧に移動し、`i` でその手前に書き足せます。',
        keys: 'f}i, -1, -1, 1, 1<Esc>j0f}i, -1, 1, -1, 1<Esc>j0f4r8',
    },
    {
        id: 'input-order',
        title: '入力の順序をそろえる',
        start: `cin >> m >> n;
vector<vector<int>> grid(n, vector<int>(m));`,
        goal: `cin >> n >> m;
vector<vector<int>> grid(n, vector<int>(m));`,
        task: '行数 n、列数 m の順に読み込むように直してください！',
        clue: '2行目の配列のサイズは合っています。',
        hint: '入力行の m と n は、どちらも `r` で1文字ずつ置き換えられます。',
        takeaway: '`f` で文字を探し、`r` で置き換えれば、間の記号はそのまま残ります。',
        keys: 'fmrnfnrm',
    },
    {
        id: 'widen-product',
        title: '剰余を取る前に積を広げる',
        start: 'return a * b % MOD;',
        goal: 'return 1LL * a * b % MOD;',
        task: 'a と b は最大で10⁹です。積が int に収まらないので、long long で計算してください！',
        clue: 'a と b を掛ける前に、片方を long long にします。',
        hint: '`w` で a に移動し、`i` で手前に 1LL * と空白を入れます。',
        takeaway: '戻り値が long long でも、int 同士の積は int です。先に 1LL を掛ければ積も long long になります。',
        keys: 'wi1LL * <Esc>',
    },
    {
        id: 'prefix-sum-range',
        title: '累積和の区間を直す',
        start: 'return prefix[r - 1] - prefix[l];',
        goal: 'return prefix[r] - prefix[l - 1];',
        task: 'l から r までの和を求めてください。添字は1始まりで、両端を含みます。',
        clue: 'prefix[k] は先頭から k 個の和です。l の直前までの和を引きます。',
        hint: '2組の角括弧の中を `ci[` で r と l - 1 に変えます。',
        takeaway: '`ci[` は角括弧を残して、中の式だけを書き換えます。',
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
        task: '重複を取り除く前に、配列をソートしてください！',
        clue: 'unique がまとめるのは隣り合う同じ値です。',
        hint: '`dd` で先頭行を切り取ると、ソートの行が先頭に来ます。`p` でその下に貼り付けます。',
        takeaway: '隣り合う2行は `dd` と `p` で入れ替えられます！',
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
        task: '未訪問の印を -1 に変えてください。始点の距離は0のままです。',
        clue: '直すのは配列の初期値と、最後の到達判定です。',
        hint: '最初の 0 を `s` で -1 に変え、最後の行の 0 で `.` を押します。',
        takeaway: '`.` は `s` のあとに入力した文字も繰り返します。-1 を打つのは最初だけです！',
        keys: 'f0s-1<Esc>Gf0.',
    },
    {
        id: 'output-min-and-max',
        title: '最小値と最大値を別々に出力する',
        start: "cout << lo << '\\n';",
        goal: `cout << lo << '\\n';
cout << hi << '\\n';`,
        task: '最小値 lo の次の行に最大値 hi も出力してください！',
        clue: '2つの出力文で違うのは変数名だけです。',
        hint: '`yy` と `p` で出力行を複製し、下の行の lo を hi に変えます。',
        takeaway: '行を複製したあと、`ciw` で変数名だけを書き換えられます。',
        keys: 'yypflciwhi<Esc>',
    },
    {
        id: 'ceil-division',
        title: '必要な箱数を切り上げで求める',
        start: 'return (prefix[r] - prefix[l]) / width;',
        goal: 'return (prefix[r] - prefix[l] + width - 1) / width;',
        task: '箱の容量は width です。端数が出たら、箱をもう1つ使うように直してください！',
        clue: '個数を width で割る前に width - 1 を足します。',
        hint: '`f(` で開き括弧へ移動し、`%` で閉じ括弧に移ります。`i` で式を足します。',
        takeaway: '`%` は対になる括弧まで移動します。式の長さを数える必要はありません！',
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
        task: '前のケースの集計が残っています。ケースごとに sum と hits を初期化してください！',
        clue: '先頭の2行を while の中へ移します。',
        hint: '`2dd` と `p` で移動し、`V` と `j` で2行を選んで `>` で字下げします。',
        takeaway: '`2dd` で切り取った2行は `p` でまとめて貼り付けられます。',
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
        task: '0行目と0列目にも移動できるよう、条件を直してください！',
        clue: '上限はそのままです。0 と比較する2か所を直します。',
        hint: '`f<` で最初の < に移動して = を足し、`;` を2回押して次の下限に移ります。',
        takeaway: '`;` は直前の文字検索を繰り返します。間の < を飛ばすには2回押します。',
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
        task: '無向グラフなので、v から u への辺も登録してください！',
        clue: '元の辺も残すので、登録する行は2行になります。',
        hint: '登録する行を `yy` と `p` で複製し、下の行で u と v を入れ替えます。',
        takeaway: '同じ形の行を複製すれば、書き換えるのは u と v の2文字だけです！',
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
        task: 'キューから取り出した距離 d が dist[v] と違うときは、辺を調べずに次へ進んでください！',
        clue: '古い距離を使わないよう、relax_from の前に判定します。',
        hint: '比較を != に直し、その行を `dd` で切り取って relax_from の上に貼り付けます。',
        takeaway: '行を上に貼るときは `P`、下に貼るときは `p` です。',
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
        task: '提出前に if (debug) のブロックを丸ごと消してください！',
        clue: '内側にも波括弧があります。外側の組を探します。',
        hint: 'if (debug) の行の { で `d%` を押し、残った行を `dd` で消します。',
        takeaway: '`d%` は対になる括弧まで消します。内側にある } では止まりません！',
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
        task: '距離の短い順に取り出せるように、優先度付きキューの比較関数を直してください！',
        clue: 'Node の先頭の値が距離です。小さい値を優先するには greater を使います。',
        hint: '2つ目のカンマのあとにある比較関数の名前だけを `ciw` で書き換えます。',
        takeaway: '`2f,` で2つ目のカンマへ移動し、`w` で比較関数の先頭に進めます。',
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
        task: '同じ品物を2回使わないように、容量の大きい方から順に更新してください！',
        clue: '直すのは for の行だけです。開始値、終了条件、増減の向きを見比べてください。',
        hint: 's を cap から w まで減らします。比較は >= に、++ は -- に変えます。',
        takeaway: '`2r-` なら、++ の両方を一度にハイフンに変えられます！',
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
    hints: [exercise.clue, exercise.hint, exercise.keys],
    feedback: exercise.takeaway,
    referenceSolutions: [exercise.keys],
    scoringPolicy: 'golf',
    par: splitKeystrokes(exercise.keys).length,
}));
