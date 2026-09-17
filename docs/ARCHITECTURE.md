# ディレクトリ構成と変更方針

## 現行アプリ

`src/main.tsx` が起動点、`src/App.tsx` が導入・教材・設定の切り替えを担当する。

| 場所 | 責務 |
|---|---|
| `src/features/curriculum/data/` | 11章の教材データ。課題追加・説明修正は該当章で行う |
| `src/features/curriculum/lessons.ts` | 各章を順に結合する入口 |
| `src/features/curriculum/types.ts` | 教材・観測イベントの型 |
| `src/features/curriculum/engine.ts` | チェックポイント判定、スコア、保存データの検証 |
| `src/features/curriculum/state.ts` | 開始・課題選択・リセット・ヒント・クリア時の状態遷移。ReactやlocalStorageに依存しない |
| `src/features/curriculum/useCurriculum.ts` | 状態遷移とReactの接続、ブラウザへの保存 |
| `src/features/curriculum/CurriculumGame.tsx` | 教材画面の組み立て |
| `src/features/curriculum/LessonEditor.tsx` | CodeMirror Vimとの接続・操作観測 |
| `src/features/curriculum/components/` | Vimmy、辞書、クリア画面 |
| `src/features/onboarding/` | 初回導入、キー操作の比較デモとデータ |
| `src/features/settings/` | 設定画面、導入閲覧記録、アプリ所有データの初期化 |
| `src/shared/` | テーマと音声などの基盤 |
| `tests/` | 現行機能の自動テスト |
| `public/` | 実行時にURLで読み込む画像・音声 |

課題のID、revision、保存キーはファイルの位置に依存させない。章ファイルの名前を変えるだけなら、利用者の進捗を初期化しない。機能内だけで使う部品はその機能の近くに置く。

## 旧資料と調査コード

- `archive/legacy/`: 使用しなくなった16ステージのコードとテスト。現行アプリからはimportしない。現行のビルド・Lint対象外。旧テストは `npm run test:legacy` で独立実行できる。
- `scripts/experiments/`: 過去のCodeMirror API調査。正式なテストではなく、実行可能性は保証しない。
- `docs/archive/HANDOVER.md`: 引き継ぎ当時の資料。本文中のパスは当時の構成を示す。
- ルートにはREADMEと起動・ビルド・Dockerの設定を残す。設計、作業予定、検証記録は `docs/` にまとめる。

## 2026-09-17の整理

機能別にソースを移動し、52課題を章別に分割した。画面から進行・保存処理を分離し、未使用のViteテンプレート `App.css` を削除した。教材内容、表示、保存キーは変更しない。

確認: 移動前との全課題データの完全一致、現行20テスト、旧7テスト、Lint、TypeScript・本番ビルド。今回の整理では全52課題のブラウザ再操作は実施していない。
