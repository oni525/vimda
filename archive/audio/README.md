# Vim打の旧効果音

現行の効果音は [public/audio](../../public/audio/) にあります。再生処理は [sound.ts](../../src/shared/audio/sound.ts) を参照してください。このフォルダの音源はゲームでは再生しません。

- `level-clear.mp3` は初期のステージクリア音です。
- `previews.local/` には以前の試聴版と比較音源、使わなくなったモード切替音を保管しています。Git の管理対象外です。

現行版をローカルで試聴するには、`ui-review.local/dojo-spring.wav`（打鍵・途中目標・クリア）と `ui-review.local/dojo-next-stage.wav`（クリア・次のステージ・打鍵）を使えます。どちらも Git の管理対象外です。
