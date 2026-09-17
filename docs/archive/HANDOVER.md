# Vim Golf Dojo - プロジェクト引き継ぎ資料 (Handover Document)

本ドキュメントは、**Vim Golf Dojo** プロジェクトを後任のエンジニアおよび AI (Codex) へ円滑に引き継ぐための詳細な技術・仕様解説資料です。
アーキテクチャ、データ構造、状態管理、コンポーネント構成、既知の課題、今後のタスクなどを網羅しています。

---

## 1. プロジェクト概要

### 1.1 プロダクトの目的とコンセプト
- **プロダクト名**: Vim Golf Dojo
- **インスピレーション元**: Vim Genius, VimGolf
- **概要**: ブラウザ上で動作する、Vimのモーションや編集コマンドを効率的に練習・習得するためのフラッシュカード型Webゲーム。
- **ゲームサイクル**:
  1. ステージ開始時に案内キャラクター「**Vimmy**」による会話（操作説明・チュートリアル）が表示される。
  2. 画面左側の「**Target State**（目標状態）」と画面右側の「**Your Editor**（操作用エディタ）」が表示される。
  3. プレイヤーはマウスを使わず、Vimコマンドのみを駆使して「Your Editor」のテキストを「Target State」と完全一致させる。
  4. 一致した瞬間にステージクリアとなり、打鍵数（Keystrokes）の記録、ベストスコア更新、次ステージのアンロックが行われる。

---

## 2. 技術スタック & 動作環境

| カテゴリ | 技術 / ライブラリ | バージョン / 詳細 | 備考 |
|---|---|---|---|
| **フロントエンド** | React | `^19.2.0` | React 19系を使用 |
| **言語** | TypeScript | `~5.9.3` | 厳格な型チェック (`strict: true`, `noUnusedLocals: true`) |
| **ビルドツール** | Vite | `^7.2.4` | `@vitejs/plugin-react: ^5.1.1` |
| **スタイリング** | Tailwind CSS | `^4.1.17` | `@tailwindcss/postcss`, One Dark / VS Code Dark 調の配色 |
| **エディタ基盤** | CodeMirror 6 | `@codemirror/view: ^6.38.8`, `@codemirror/state: ^6.5.2` | `@uiw/react-codemirror: ^4.25.3` 経由で統合 |
| **Vimキーバインド** | `@replit/codemirror-vim` | `^6.3.0` | CodeMirror 6 上でVimエミュレーションを実現 |
| **言語シンタックス** | `@codemirror/lang-cpp` | `^6.0.3` | コード表示のシンタックスハイライトに使用 |
| **アイコン** | `lucide-react` | `^0.556.0` | 各種UIアイコン |
| **音声** | HTML5 Audio | 自作 `SoundEngine` | クリア時のファンファーレ再生 |
| **コンテナ環境** | Docker / Compose | `node:20-alpine` | ホストにNode.js不要で開発可能 |

---

## 3. ディレクトリ構成

```text
/Users/konitsuka/projects/vim/
├── Dockerfile                  # Node 20 alpine ベースのコンテナ定義
├── docker-compose.yml          # ポート5173、ボリュームマウント、ポーリング監視設定
├── eslint.config.js            # ESLint flat config
├── index.html                  # エントリーHTML (ダークモード用メタタグ設定済み)
├── package.json                # 依存パッケージおよびスクリプト
├── postcss.config.js           # PostCSS設定
├── tailwind.config.js          # Tailwind設定
├── tsconfig.json               # 参照用ベースtsconfig
├── tsconfig.app.json           # アプリケーション用TS設定 (strict, noUnusedLocals)
├── tsconfig.node.json          # Vite設定ファイル等用TS設定
├── vite.config.ts              # Vite設定
├── todo.md                     # 次期実装予定の機能メモ
│
├── public/                     # 静的アセット
│   ├── audio/
│   │   └── level-clear.mp3     # ステージクリア時の効果音
│   ├── vimmy.png               # マスコットキャラクター「Vimmy」画像
│   └── vite.svg
│
├── src/
│   ├── main.tsx                # アプリケーションエントリーポイント
│   ├── App.tsx                 # メインレイアウト、ダイアログ／プレイ画面の切り替え
│   ├── App.css / index.css     # グローバルスタイル・アニメーション (animate-popup-nyoki 等)
│   │
│   ├── components/             # UIコンポーネント群
│   │   ├── EditorArea.tsx      # Vimモード搭載の編集エリア (CodeMirror 6 + diffハイライト)
│   │   ├── TargetArea.tsx      # 目標コード表示エリア (Read-only CodeMirror)
│   │   ├── DialogueScreen.tsx  # ステージ開始時のフルスクリーン会話画面 (タイプライター演出)
│   │   ├── CharacterGuide.tsx  # プレイ中の画面下部ヒント用Vimmy吹き出し
│   │   ├── LevelClearOverlay.tsx# ステージクリア時のポップアップと次ステージ遷移ボタン
│   │   ├── LevelSelector.tsx   # ヘッダーのステージ選択ドロップダウン (ロック・スコア表示)
│   │   ├── StatusBar.tsx       # 打鍵数 (Keystrokes) およびベストスコア表示
│   │   ├── CheatSheetModal.tsx # Vimコマンド辞書モーダル (ESC / 閉じるボタンで終了)
│   │   └── InstructionsPanel.tsx# 説明パネル（現在App.tsxではDialogueScreen/Guideを利用）
│   │
│   ├── data/
│   │   └── levels/             # ステージデータ定義
│   │       ├── types.ts        # Level インターフェース定義
│   │       ├── index.ts        # 全レベルの結合・IDソートエクスポート
│   │       ├── 01_basic.ts     # Level 1〜3 (基本移動、単語移動、ヤンク＆プット)
│   │       ├── 02_intermediate.ts # Level 5〜7 (行頭行末、f/tジャンプ、cw置換)
│   │       ├── 03_exercises.ts # Level 4, 8, 12, 16 (ヒントなし演習問題)
│   │       ├── 04_advanced.ts  # Level 9〜11 (カウント指定、o/O挿入、I/A行端入力)
│   │       └── 05_expert.ts    # Level 13〜15 (r置換、ciwテキストオブジェクト、J行結合)
│   │
│   ├── hooks/
│   │   └── useVimGame.ts       # ゲーム状態管理カスタムフック (進行、クリア判定、スコア保存)
│   │
│   ├── themes/
│   │   └── vscode-dark.ts      # CodeMirror用 VS Code Dark風カスタムテーマ
│   │
│   └── utils/
│       └── sound.ts            # Web Audio / HTML5 Audio 再生エンジン (soundEngine)
│
└── test-*.cjs / test-*.js      # 初期開発時の CodeMirror-Vim API 調査用スクラッチファイル群
```

---

## 4. アーキテクチャと主要コンポーネント詳細

### 4.1 ゲームステート管理 (`src/hooks/useVimGame.ts`)
ゲームの進行はすべて `useVimGame` フックで一元管理されています。

- **状態 (State)**:
  - `currentLevelIndex`: 現在のレベルインデックス (0始まり)。
  - `editorContent`: エディタの現在のテキスト。
  - `keystrokes`: 現在のレベルでの打鍵回数。
  - `isCleared`: 現在のレベルをクリアしたかどうかのフラグ。
  - `bestScores`: 各レベルの最小打鍵数を保持する辞書 (`Record<number, number>`)。
  - `unlockedLevels`: 解放済みレベルIDの配列 (`number[]`)。初期値は `[1]`。
  - `gameState`: 画面フェーズ (`'DIALOGUE' | 'PLAYING' | 'CLEARED'`)。
    - レベル未クリアの場合は初めに `'DIALOGUE'`（会話画面）から開始。
    - すでに一度クリア済みのレベルを選択した場合は `'PLAYING'` から即座に開始。
  - `characterMessage`: Vimmyのセリフ内容。
  - `isCharacterVisible`: Vimmy吹き出しの表示フラグ。

- **クリア判定ロジック**:
  ```typescript
  if (editorContent === currentLevel.targetText && !isCleared) {
      // 1. isCleared を true に
      // 2. bestScores の更新 (keystrokes が最少であれば localStorage に保存)
      // 3. 次のレベルIDを unlockedLevels に追加して localStorage に保存
      // 4. gameState を 'CLEARED' に変更し、Vimmyの成功メッセージを設定
  }
  ```

- **LocalStorage キー**:
  - `vimGolfBestScores`: JSON形式のベスト打鍵数マップ。
  - `vimGolfUnlockedLevels`: JSON形式の解放済みレベルID配列。

---

### 4.2 エディタ実装 & Vimバインディング (`src/components/EditorArea.tsx`)
CodeMirror 6 と `@replit/codemirror-vim` を組み合わせ、本格的なVim操作環境を提供しています。

1. **Vimインスタンスの取得とイベント購読**:
   - `onCreateEditor` で `getCM(view)` を呼び出し、内部のCodeMirrorインスタンスを取得。
   - `cm.on('vim-mode-change', ...)` で `NORMAL`, `INSERT`, `VISUAL`, `VISUAL LINE` などのモード変化を検知し、エディタ下部のステータスバーに表示。
   - `cm.on('vim-command-done', ...)` で入力中のコマンドバッファをリセット。

2. **キーボード強制 & マウスカーソル無効化**:
   - Vim学習の効果を高めるため、エディタ上でのマウスクリックによるカーソル移動を無効化しています:
   ```typescript
   const preventMouseCursor = useMemo(() => {
       return EditorView.domEventHandlers({
           mousedown: (event, view) => {
               event.preventDefault();
               view.contentDOM.focus();
               return true;
           }
       });
   }, []);
   ```

3. **差分ハイライト (`mismatchExtension`)**:
   - `ViewPlugin` と `RangeSetBuilder` を使い、`targetText` と一致していない行に対して自動的に `bg-red-500/10` の赤色背景ハイライトを付与。

4. **不要なダイアログの抑止**:
   - 通常のCodeMirror-Vimでは `:` や `/` を押すと画面下にビルトインの検索・コマンドプロンプトが開いてしまうため、Normal/Visualモード時の特定キー (`:`, `q`, `Q`, `/`) を `onKeyDownCapture` で `stopPropagation()` / `preventDefault()` しています。

---

### 4.3 レベルデータ構造 (`src/data/levels/`)

各レベルは `Level` インターフェース (`src/data/levels/types.ts`) に従って定義されています。

```typescript
export interface Level {
    id: number;              // レベル番号 (1〜16)
    title: string;           // レベル名 (例: '基本の移動')
    description: string;     // 説明文
    startText: string;       // エディタの初期テキスト
    targetText: string;      // 目標テキスト (これと完全一致でクリア)
    hints: string[];         // ヒント一覧
    goal: string;            // 一言の達成目標
    par: number;             // 規定打鍵数 (基準スコア)
    dialogue: {
        start: string;       // 開始時セリフ
        success: string;     // クリア時セリフ
        tips: Record<string, string>; // 特定キーストローク時に出るヒント
    };
    introDialogue: string[]; // 開始時の全画面会話スライド (複数行テキスト)
}
```

#### レベル一覧 (全16ステージ構成)
レベルは5つのファイルに分かれており、`index.ts` で `id` 順にソートされて結合されます。

| レベルID | 分類ファイル | タイトル | 主な学習内容 / コマンド |
|:---:|---|---|---|
| **1** | `01_basic.ts` | 基本の移動 | `h`, `j`, `k`, `l`, `x`, `dd` |
| **2** | `01_basic.ts` | 単語ごとの移動 | `w`, `e`, `b` |
| **3** | `01_basic.ts` | コピー＆ペースト | `yy`, `p` (ヤンク＆プット) |
| **4** | `03_exercises.ts` | **演習1：基礎の反復** | ヒントなし実力テスト (複製 & 削除) |
| **5** | `02_intermediate.ts` | 行の先頭と末尾 | `0`, `^`, `$` |
| **6** | `02_intermediate.ts` | 行内の高速ジャンプ | `f` + 文字, `t` + 文字, `;` |
| **7** | `02_intermediate.ts` | 単語の素早い置換 | `cw` (Change Word) |
| **8** | `03_exercises.ts` | **演習2：高速移動と置換**| ヒントなし実力テスト (スペース・文字削除、単語置換) |
| **9** | `04_advanced.ts` | カウント指定のコマンド | `3dd` などの数値プレフィックス |
| **10** | `04_advanced.ts` | 行の挿入 | `o` (下に行追加), `O` (上に行追加) |
| **11** | `04_advanced.ts` | 行頭・行末からの入力 | `I` (行頭挿入), `A` (行末追加) |
| **12** | `03_exercises.ts` | **演習3：高度な編集** | ヒントなし実力テスト (行追加、セミコロン、ブロック修正) |
| **13** | `05_expert.ts` | 1文字だけの修正 | `r` + 文字 (単一文字置換) |
| **14** | `05_expert.ts` | 単語を一瞬で書き換える | `ciw` (Change Inner Word), `diw` |
| **15** | `05_expert.ts` | 行の結合 | `J` (下の行を現在行に結合) |
| **16** | `03_exercises.ts` | **演習4：テキスト編集の達人**| ヒントなし実力テスト (`r`, `ciw`, `J` 総合演習) |

---

### 4.4 サウンドシステム (`src/utils/sound.ts`)
- `soundEngine` クラスがシングルトンとして提供されています。
- `public/audio/level-clear.mp3` を自動プリロード。
- `soundEngine.play('levelClear')` で再生。ブラウザの自動再生ポリシー拒否時も `catch` してクラッシュを防止。

---

## 5. 現在の開発状況と既知の課題 (重要)

### 5.1 【要対応】TypeScript ビルドエラー (TS6133)
現在、`npm run build` (`tsc -b && vite build`) を実行すると、`tsconfig.app.json` の `noUnusedLocals: true` 設定により、以下の6箇所の未使用変数/インポートでコンパイルエラーが発生します。

```text
src/App.tsx(1,10): error TS6133: 'CheckCircle' is declared but its value is never read.
src/components/DialogueScreen.tsx(2,1): error TS6133: 'ChevronRight' is declared but its value is never read.
src/components/EditorArea.tsx(1,24): error TS6133: 'KeyboardEvent' is declared but its value is never read.
src/components/EditorArea.tsx(5,22): error TS6133: 'Vim' is declared but its value is never read.
src/components/LevelClearOverlay.tsx(2,1): error TS6133: 'clsx' is declared but its value is never read.
src/hooks/useVimGame.ts(30,12): error TS6133: 'shownTips' is declared but its value is never read.
```
> **Codexへの指示**:
> これらの未使用インポートやステートを削除・整理し、`npm run build` が正常に終了するように修正してください。

---

### 5.2 【未実装タスク】`todo.md` の内容
プロジェクト直下の `todo.md` には、次に追加すべきVimの操作・ステージが記載されています。

```markdown
* 範囲を選択してカット＆ペースト
* 範囲を選択してタブを左へ、右へ
```

- **詳細仕様案**:
  1. **ビジュアルモードでの選択とカット＆ペースト**:
     - コマンド: `v` (文字選択) または `V` (行選択) → `d` (カット) または `y` (コピー) → `p` (ペースト)
     - 新規ステージの追加（例: Level 17、または intermediate / advanced の新規章）
  2. **ビジュアル選択によるインデント操作**:
     - コマンド: `V` で複数行選択 → `>` (インデント右シフト) / `<` (インデント左シフト)
     - ネストが崩れたコードを整形する課題ステージの作成。

---

### 5.3 ルート直下の調査用スクリプト
ルートディレクトリに以下のファイルが存在します:
- `test-vim.cjs`, `test-vim2.cjs`, `test-vim-state.cjs`, `test-uiw.cjs`, `test-vim.js`
これらは `@replit/codemirror-vim` の API 仕様（`getCM` や `Vim` オブジェクトのエクスポート形式）を調査するために作成されたものです。本番ビルドには不要なため、不要であれば削除または `scripts/` ディレクトリに退避してください。

---

## 6. 開発・実行コマンド一覧

### 6.1 ローカル環境 (Node.js 18+ 推奨)
```bash
# 依存関係のインストール
npm install

# 開発サーバー起動 (http://localhost:5173)
npm run dev

# 型チェックおよびプロダクションビルド
npm run build

# ESLint 実行
npm run lint

# プロダクションプレビュー
npm run preview
```

### 6.2 Docker環境
```bash
# 初回・依存パッケージ追加時
docker-compose run --rm app npm install

# 開発サーバー起動 (ホスト側 5173番ポートでアクセス可能)
docker-compose up

# コンテナ停止
docker-compose down
```

### 6.3 ゲームデータの初期化 (テスト・デバッグ時)
ステージの解放状況やベストスコアはブラウザの `localStorage` に保存されています。最初からテストしたい場合は、ブラウザの開発者ツールコンソールで以下を実行してください:
```javascript
localStorage.clear();
location.reload();
```

---

## 7. Codexへの推奨引き継ぎロードマップ

Codexがこのプロジェクトを引き継いで作業を再開する際は、以下の順序で進めることを強く推奨します。

1. **ビルドエラーの解消**:
   - `src/App.tsx`, `src/components/DialogueScreen.tsx`, `src/components/EditorArea.tsx`, `src/components/LevelClearOverlay.tsx`, `src/hooks/useVimGame.ts` の未使用変数を解消し、`npm run build` がパスすることを確認する。
2. **`todo.md` の新機能・新レベル実装**:
   - ビジュアルモードを活用する2つのテーマ（選択カット＆ペースト、`<` / `>` インデント調整）のステージデータを新設する。
   - `src/data/levels/types.ts` および対応するファイル（`04_advanced.ts` または新ファイル）に追加し、ID番号の整合性を保つ。
3. **CheatSheetModal の更新**:
   - `src/components/CheatSheetModal.tsx` に新しく追加した操作（ビジュアル選択、インデント `>` / `<` など）を追記する。
4. **不要ファイルの整理**:
   - ルート直下の `test-*.cjs` 等をクリーンアップする。
5. **Gitの初期化**:
   - 現在 `.git` ディレクトリが存在しないため、`git init` を行い、初期コミットを作成することを推奨します。

---
以上が本プロジェクトの引き継ぎ資料となります。
何か不明点があれば、コードベースの `src/hooks/useVimGame.ts` および `src/components/EditorArea.tsx` を参照してください。
