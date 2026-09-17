import { useEffect, useRef, useState } from 'react';

interface Props {
    onClose: () => void;
    onReplayIntro: () => void;
    onReset: () => void;
}

export function SettingsModal({ onClose, onReplayIntro, onReset }: Props) {
    const ref = useRef<HTMLDialogElement>(null);
    const [confirming, setConfirming] = useState(false);
    const [error, setError] = useState('');
    useEffect(() => { ref.current?.showModal(); }, []);
    return (
        <dialog ref={ref} aria-label="設定" onCancel={(event) => { event.preventDefault(); onClose(); }}
            className="fixed inset-0 m-0 w-screen h-screen max-w-none max-h-none border-0 p-5 bg-black/60 backdrop-blur-sm open:flex items-center justify-center text-[#abb2bf]">
            <div className="w-full max-w-md max-h-full overflow-y-auto p-6 rounded-xl bg-[#21252b] border border-[#3e4451]">
                <header className="flex items-center justify-between"><h2 className="text-xl font-semibold text-white">設定</h2><button autoFocus onClick={onClose} className="px-3 py-2 rounded-md hover:bg-[#3e4451]">閉じる</button></header>
                <section className="mt-6"><h3 className="font-medium text-white">Vimmyの導入</h3><p className="mt-2 text-sm leading-6">Vimの紹介と、学習の到達目標をもう一度見ることができます。進捗はそのまま残ります。</p><button onClick={onReplayIntro} className="mt-3 h-10 px-4 border border-[#3e4451] rounded-md hover:bg-[#3e4451]">導入をもう一度見る</button></section>
                <section className="mt-6 border-t border-[#3e4451] pt-6"><h3 className="font-medium text-white">学習データの初期化</h3>
                    <p className="mt-2 text-sm leading-6">このブラウザの、このURLに保存した自己ベスト・レベルの解放状況・導入の閲覧記録を削除し、最初の導入からやり直します。</p>
                    <p className="mt-2 text-xs leading-5">現在の編集中の内容も破棄されます。他のサイトやアプリのデータは削除しません。</p>
                    {!confirming ? <button onClick={() => setConfirming(true)} className="mt-4 h-10 px-4 border border-[#e06c75]/50 text-[#e06c75] rounded-md hover:bg-[#e06c75]/10">データを削除して最初から</button> :
                        <div className="mt-4 p-4 border border-[#e06c75]/50 rounded-md"><p className="text-sm text-[#e06c75]">削除した記録は元に戻せません。初期化しますか？</p><div className="mt-3 flex flex-wrap gap-3"><button onClick={() => setConfirming(false)} className="h-10 px-3 border border-[#3e4451] rounded-md">キャンセル</button><button onClick={() => { try { onReset(); } catch { setError('保存データを削除できませんでした。ブラウザのストレージ設定を確認して再度お試しください。'); } }} className="h-10 px-3 bg-[#e06c75] text-[#181a1f] rounded-md font-medium">削除してやり直す</button></div></div>}
                    {error && <p role="alert" className="mt-3 text-sm text-[#e06c75]">{error}</p>}
                </section>
            </div>
        </dialog>
    );
}
