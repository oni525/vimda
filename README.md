# Vim打

Vimを初めて使う人のためのブラウザ教材です。短い編集問題を解きながら、覚えたキーの組み合わせを自分で見つけていきます。本編62問、任意のGolf 2問、チャレンジ30問に加え、デイリーがあります。

- [全11章の問題順と「組み合わせに挑戦」](docs/CURRICULUM_REVISION.md)・[実装と進捗の移行、検証方法](docs/CURRICULUM_IMPLEMENTATION.md)
- [プロジェクトの方針](docs/PROJECT_DIRECTION.md)・[ストーリーと導入、設定](docs/STORY_AND_ONBOARDING.md)
- 旧52問版の[設計計画](docs/CURRICULUM_PLAN.md)と[詳細設計](docs/CURRICULUM_SPEC.md)
- 改変前の[調査記録](docs/BASELINE_AUDIT.md)と[引き継ぎ資料](docs/archive/HANDOVER.md)（Gitタグ `ver0.0`）

## ローカルのテスター版

`npm run dev:tester` で [テスター版](http://127.0.0.1:5263/) を起動します。通常版には別のポートを使ってください。ブラウザの保存先が分かれます。

黄色いレンチから全ステージへの移動、打鍵履歴の確認、効果音の試聴ができます。デイリーは日付を選び「この日を遊ぶ」で開きます。「今日に戻す」で日付の固定を解除できます。

「初回プレイを再現」では学習記録をメモリにだけ保存します。再読み込みで最初から試せます。音とキー配列の設定はテスター版と共有します。

### デイリーの作問

レンチから[作問エディタ](http://127.0.0.1:5263/?author)を別タブで開きます。試遊は学習記録に残りません。

1. 編集前と目標の文章を入力し、「試遊する」を押します。開始位置は先頭です。
2. クリアしたら「参考解答に登録」を押します。「やり直す」からさらに短く解けたら「最短手順に登録」を押します。
3. 未登録の出題日とタイトルを設定し、セリフやヒントを記入して「JSONを書き出す」を押します。

下書きはブラウザに1問だけ自動保存します。編集前か目標を変更すると登録済みの手順はリセットされます。別の問題を作る前にJSONを保存してください。

書き出した JSON の `exercise` が `daily.ts` の出題データ、`shorterRoutes` が `shortest.ts` の別解に対応します。書き出しだけでは公開されません。

## 構成

- `src/features/curriculum/`: 教材画面・判定・進行。`data/` にチュートリアル、`practice/` にチャレンジの課題。
- `src/features/onboarding/`: 導入と操作比較デモ。
- `src/features/settings/`: 設定と学習データの初期化。
- `src/shared/`: エディタのテーマと音声。
- `tests/`: 現行機能の回帰テスト。
- `docs/`: 設計・検証記録。[構成と変更方針](docs/ARCHITECTURE.md)、[TODO](docs/TODO.md)。
- `archive/legacy/`: 旧16ステージの実装とテスト。
- `scripts/experiments/`: 過去のAPI調査スクリプト。

## ローカル開発（標準）

Node.js 24系を開発用の基準とします（`.nvmrc`）。必要条件はNode.js 22.18以上です。追加したテストはNodeのTypeScript型除去機能を利用します。

```sh
# nvmを使っている場合
nvm install
nvm use

# 初回、またはpackage-lock.jsonが変わった場合
npm ci

# 開発サーバー
npm run dev
```

ブラウザで http://127.0.0.1:5173/ を開きます。同じポートが使用中の場合はエラーにして、別のポートへ暗黙に切り替えません。

```sh
npm run check    # テスト → Lint → 本番ビルド
npm run test     # 教材判定・進行・保存データ・比較デモの回帰テスト
npm run lint
npm run build
npm run preview # ビルド結果のプレビュー
```

## Docker（任意）

現状はフロントエンドのみで、DBやサーバー処理はありません。Dockerは必須ではなく、ホストにNodeを入れたくない場合の代替手段です。

```sh
docker compose up --build
```

起動時にコンテナ内で `npm ci` を実行します。http://localhost:5173/ を開いてください。ファイル監視にはViteのポーリングを利用します。

```sh
docker compose run --rm app sh -c "npm ci && npm run check"
docker compose down
```

Dockerの構成検証は実施済みですが、コンテナ内での起動・チェック実行は未検証です。

## 遊び方

ステージ一覧で「チュートリアル」と「チャレンジ」を切り替えられます。

- **本編（L01〜L62）** では入力から検索や反復までを学びます。「組み合わせに挑戦」の9問では、覚えたキーをどう組み合わせるか考えます。各章の最後にある「章末チャレンジ」は、目標を達成すれば別解でもクリアできます。
- **Golf（L63・L64）** は本編修了で2問とも遊べます。どちらから始めてもよく、目安の打鍵数を超えてもクリアできます。
- **チャレンジ（P01〜P20）** は、競技プログラミングを題材にしたC++の編集課題です。どの課題からでも遊べます。目標のコードと一致し、Normalに戻るとクリアです。

ステージ一覧は見出しのボタンで開閉でき、各章を展開できます。エディタ上部のVimmyの吹き出しで「問題説明」「助言」「ヒント」を切り替えられます。途中で問題説明を見返しても、ヒントは同じ段階から再開できます。

Ctrl + Enter でやり直せます。編集内容と打鍵履歴は初期状態に戻り、ヒントの段階と表示設定、エディタの配置・サイズは維持されます。Ctrl + / でヒントを開き、続けて押すと次の段階に進みます。3段階目で押すと閉じます。

クリア後の「手順比較」では、自分の打鍵と、その時点までに学んだ操作で解ける参考解答を比べられます。より短い手順がある問題では「最短手順」を開くと、キーと短縮の理由が分かります。未習の操作を含む場合があります。最短は掲載中の解答の範囲で、さらに短い解き方が見つかることもあります。

Ctrl + Enter で再挑戦するか、次のステージがある場合は Enter で先へ進めます。

## 進捗の保存と検証

進捗はブラウザのlocalStorageの `vimGolfCurriculum.v2` に保存します。ホスト名・ポートが変わると保存先も変わります。旧52問版のクリア記録は自動で引き継ぎ、内容が変わった問題の自己ベストだけをリセットします。すでに通過した範囲に加わった問題は「復習に追加」と表示され、後から挑戦できます。

左上のロゴでタイトルに戻れます。各コースの再開位置は問題単位で `vimGolfPosition` に保存します。タイトルのPortfolioリンクは `VITE_PORTFOLIO_URL` で変更できます。

画面右上の設定から、キー操作を試す導入と比較デモの再表示、学習データの初期化ができます。初期化は確認後に自己ベスト・解放状況・再開位置・導入閲覧記録を削除し、タイトルに戻ります。

初回体験を進捗を残して確認したい場合は、別のブラウザプロファイルを使ってください。開発者ツールで初期化する場合は次を実行します（他のキーは削除しません）。

```js
localStorage.removeItem('vimGolfBestScores');
localStorage.removeItem('vimGolfUnlockedLevels');
localStorage.removeItem('vimGolfIntroSeen');
localStorage.removeItem('vimGolfPosition');
localStorage.removeItem('vimGolfChaptersSeen');
localStorage.removeItem('vimGolfCurriculum.v1');
localStorage.removeItem('vimGolfCurriculum.v2');
location.reload();
```

`npm run test` で参考手順の学習順、クリア判定、進捗移行などを検証します。`vim` が使える環境では、チュートリアル64問の途中目標を含む85地点、チャレンジ20問、比較デモの入力もVimで再生します。Vimがない場合は再生テストだけをスキップします。アプリを遊ぶためにVimをインストールする必要はありません。
