import { useEffect, useRef, useState } from 'react';
import { X } from 'lucide-react';

interface Props {
    onClose: () => void;
    onReplayIntro?: () => void;
    onRecord: () => void;
    onReset: () => void;
}

export function SettingsModal({ onClose, onReplayIntro, onRecord, onReset }: Props) {
    const ref = useRef<HTMLDialogElement>(null);
    const [confirming, setConfirming] = useState(false);
    const [error, setError] = useState('');
    useEffect(() => { ref.current?.showModal(); }, []);
    return (
        <dialog ref={ref} aria-labelledby="settings-title" onCancel={(event) => { event.preventDefault(); onClose(); }} className="dojo-dialog">
            <header className="dojo-dialog-header">
                <h2 id="settings-title">設定</h2>
                <button type="button" autoFocus onClick={onClose} className="dojo-button dojo-button-quiet"><X size={16} aria-hidden="true" />閉じる</button>
            </header>
            <div className="dojo-dialog-content dojo-settings-content">
                <section>
                    <button type="button" onClick={onRecord} className="dojo-button" aria-haspopup="dialog">学習記録を見る</button>
                </section>
                {onReplayIntro && <section>
                    <h3>遊び方</h3>
                    <p>操作の体験と打鍵比較を、進捗を保ったまま見直せます。</p>
                    <button type="button" onClick={onReplayIntro} className="dojo-button">導入をもう一度見る</button>
                </section>}
                <section>
                    <h3>学習データの初期化</h3>
                    <p>このブラウザに保存した自己ベスト、ステージの解放状況、導入の閲覧記録を削除します。編集中の内容も失われます。</p>
                    {!confirming ? <button type="button" onClick={() => setConfirming(true)} className="dojo-button dojo-button-danger">データを削除して最初から</button> :
                        <div className="dojo-reset-confirmation">
                            <p>削除した記録は元に戻せません。初期化しますか？</p>
                            <div className="dojo-actions">
                                <button type="button" onClick={() => setConfirming(false)} className="dojo-button">キャンセル</button>
                                <button type="button" onClick={() => { try { onReset(); } catch { setError('保存データを削除できませんでした。ブラウザのストレージ設定を確認して再度お試しください。'); } }}
                                    className="dojo-button dojo-button-danger">削除してやり直す</button>
                            </div>
                        </div>}
                    {error && <p role="alert">{error}</p>}
                </section>
            </div>
        </dialog>
    );
}
