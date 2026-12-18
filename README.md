# Vim Golf Dojo

Vimを全く知らない人が、Key Golfを通じてテキスト編集を段階的に学ぶブラウザ教材です。キャラクターによる案内とレベル制を中心に改善しています。

- 方針: [PROJECT_DIRECTION.md](docs/PROJECT_DIRECTION.md)
- ストーリー・導入・設定: [docs/STORY_AND_ONBOARDING.md](docs/STORY_AND_ONBOARDING.md)
- カリキュラム詳細設計（全52レベル）: [docs/CURRICULUM_SPEC.md](docs/CURRICULUM_SPEC.md)
- カリキュラム実装・検証記録: [docs/CURRICULUM_IMPLEMENTATION.md](docs/CURRICULUM_IMPLEMENTATION.md)
- カリキュラム設計計画: [docs/CURRICULUM_PLAN.md](docs/CURRICULUM_PLAN.md)
- 現状調査と検証記録: [docs/BASELINE_AUDIT.md](docs/BASELINE_AUDIT.md)
- 旧実装の引き継ぎ資料: [HANDOVER.md](docs/archive/HANDOVER.md)
- 改変前の保存点: Gitタグ `ver0.0`

## 構成

- `src/features/curriculum/`: 教材画面・判定・進行。`data/` にチュートリアル、`practice/` に実践課題。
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

## 保存と検証

ステージ一覧で「チュートリアル」と「実践」を切り替えられます。

- **チュートリアル（L01〜L52）** は、入力・移動・選択・編集・検索・整形を順に学ぶ本編50問と、任意Golf 2問です。
- **実践（P01〜P20）** は、競技プログラミングを題材にしたC++の編集課題です。どの課題からでも遊べます。目標のコードと一致し、Normalに戻るとクリアです。

進捗はブラウザのlocalStorageの `vimGolfCurriculum.v1` に、課題ID・revision別で保存します。旧16ステージの記録は残しますが、新教材の解放やベストには流用しません。ホスト名・ポートが異なると別の保存領域になるため、普段は同じURLを使用してください。

ステージ一覧は見出しのボタンで開閉でき、各章を展開できます。エディタ上部のVimmyの吹き出しで「問題説明」「助言」「ヒント」を切り替えられます。途中で問題説明を見返しても、ヒントは同じ段階から再開できます。

Ctrl + Enter でやり直せます。編集内容と打鍵履歴は初期状態に戻り、ヒントの段階と表示設定、エディタの配置・サイズは維持されます。Ctrl + / でヒントを開き、続けて押すと次の段階に進みます。3段階目で押すと閉じます。

クリアすると同じ吹き出しに打鍵数と解説が表示されます。「問題説明」で最初の説明を見返したり、「手順比較」で自分の打鍵履歴と参考手順を比べたりできます。Ctrl + Enter で再挑戦するか、次のステージがある場合は Enter で先へ進めます。

画面右上の設定から、キー操作を試す導入と比較デモの再表示、学習データの初期化ができます。初期化は確認後に自己ベスト・解放状況・導入閲覧記録を削除し、最初の導入から再開します。

初回体験を進捗を残して確認したい場合は、別のブラウザプロファイルを使ってください。開発者ツールで初期化する場合は次を実行します（他のキーは削除しません）。

```js
localStorage.removeItem('vimGolfBestScores');
localStorage.removeItem('vimGolfUnlockedLevels');
localStorage.removeItem('vimGolfIntroSeen');
localStorage.removeItem('vimGolfCurriculum.v1');
location.reload();
```

手動で確認する基本操作は調査記録にまとめています。`scripts/experiments/` のスクリプト は旧API調査用で、`npm run test` の対象ではありません。

比較デモの入力列は、`vim`が利用できる環境ではヘッドレスVimでも検証します。Vimがない環境ではその4件だけスキップし、アプリの実行にはVimのインストールを必要としません。
