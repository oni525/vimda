# Vim Golf Dojo

Vimを全く知らない人が、Key Golfを通じてテキスト編集を段階的に学ぶブラウザ教材です。キャラクターによる案内とレベル制を中心に改善しています。

- 方針: [PROJECT_DIRECTION.md](PROJECT_DIRECTION.md)
- カリキュラム詳細設計（全52レベル）: [docs/CURRICULUM_SPEC.md](docs/CURRICULUM_SPEC.md)
- カリキュラム設計計画: [docs/CURRICULUM_PLAN.md](docs/CURRICULUM_PLAN.md)
- 現状調査と検証記録: [docs/BASELINE_AUDIT.md](docs/BASELINE_AUDIT.md)
- 旧実装の引き継ぎ資料: [HANDOVER.md](HANDOVER.md)
- 改変前の保存点: Gitタグ `ver0.0`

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
npm run test     # ゲーム進行と保存データの回帰テスト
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

進捗はブラウザのlocalStorageに保存します。ホスト名・ポートが異なると別の保存領域になるため、普段は同じURLを使用してください。

初回体験を確認したい場合は、別のブラウザプロファイルを使ってください。自分の進捗を消してよい場合のみ、開発者ツールで次を実行します（他のキーは削除しません）。

```js
localStorage.removeItem('vimGolfBestScores');
localStorage.removeItem('vimGolfUnlockedLevels');
location.reload();
```

手動で確認する基本操作は調査記録にまとめています。ルートの `test-vim*.cjs` / `test-vim.js` / `test-uiw.cjs` は旧API調査用で、`npm run test` の対象ではありません。
