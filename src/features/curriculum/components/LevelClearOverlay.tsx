import { type FC, useEffect, useRef } from 'react';
import { soundEngine } from '../../../shared/audio/sound';

interface LevelClearOverlayProps {
    isVisible: boolean;
    onNextLevel: () => void;
    hasNextLevel: boolean;
    onRetry: () => void;
    successMessage?: string;
    keystrokes: number;
    bestScore?: number;
    par: number;
    onOpenSettings: () => void;
    practice?: boolean;
    beginner?: boolean;
    eligible?: boolean;
    resultLabel?: string;
    completionMessage?: string;
}

export const LevelClearOverlay: FC<LevelClearOverlayProps> = ({
    isVisible, onNextLevel, hasNextLevel, successMessage, onRetry, keystrokes, bestScore, par, onOpenSettings, practice = false, beginner = false, eligible = true, resultLabel, completionMessage,
}) => {
    const dialogRef = useRef<HTMLDialogElement>(null);
    const primaryButtonRef = useRef<HTMLButtonElement>(null);

    useEffect(() => {
        if (isVisible) {
            dialogRef.current?.showModal();
            primaryButtonRef.current?.focus();
            soundEngine.play('levelClear');
        }
    }, [isVisible]);

    if (!isVisible) return null;

    return (
        <dialog ref={dialogRef} aria-label="ステージクリア" onCancel={(event) => event.preventDefault()}
            className="fixed inset-0 m-0 w-screen h-screen max-w-none max-h-none border-0 p-4 bg-black/60 backdrop-blur-sm z-50 open:flex items-center justify-center text-[#abb2bf]">
            <div className="w-full max-w-md max-h-full overflow-y-auto rounded-xl border border-[#3e4451] bg-[#21252b] p-6 shadow-xl text-center">
                <button onClick={onOpenSettings} className="float-right text-xs px-2 py-1 rounded hover:bg-[#3e4451]">設定</button>
                <p className="font-mono text-xs tracking-widest text-[#98c379]">LEVEL CLEAR</p>
                <h2 className="mt-2 text-2xl font-semibold text-white">ステージクリア！</h2>

                {resultLabel && <p className="mt-2 text-sm text-[#98c379]">{beginner ? 'できました！' : resultLabel}</p>}
                <dl aria-label="クリアスコア" className={`mt-6 grid ${beginner ? 'grid-cols-1' : practice ? 'grid-cols-2' : 'grid-cols-3'} gap-2 rounded-lg border border-[#3e4451] bg-[#282c34] p-4`}>
                    <div>
                        <dt className="text-xs">{practice ? '今回の操作数' : '今回の打鍵数'}</dt>
                        <dd className="mt-2 font-mono text-3xl font-semibold text-[#98c379]">{keystrokes}</dd>
                    </div>
                    {!beginner && <div>
                        <dt className="text-xs">自己ベスト</dt>
                        <dd className="mt-2 font-mono text-3xl font-semibold text-white">{bestScore ?? '—'}</dd>
                    </div>}
                    {!practice && <div>
                        <dt className="text-xs">目安の打鍵数</dt>
                        <dd className="mt-2 font-mono text-3xl font-semibold text-[#abb2bf]">{par}</dd>
                    </div>}
                </dl>
                {!practice && <p className="mt-3 text-xs text-[#abb2bf]">{eligible && keystrokes <= par ? '目安の打鍵数を達成！' : '目安を超えてもクリアです。'}</p>}
                {!eligible && <p className="mt-3 text-xs">貼り付け・IME使用のため、ベスト記録の更新対象外です。</p>}

                <div className="mt-5 flex items-center gap-3 text-left">
                    <img src="/vimmy.png" alt="Vimmy" className="h-16 w-16 shrink-0 object-contain" />
                    {successMessage && <p className="text-sm leading-relaxed">{successMessage}</p>}
                </div>
                {completionMessage && <p className="mt-4 text-sm text-[#98c379]">{completionMessage}</p>}

                <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                    <button ref={!hasNextLevel ? primaryButtonRef : undefined} onClick={onRetry}
                        className="h-10 px-4 text-sm font-medium border border-[#3e4451] rounded-md hover:bg-[#3e4451] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#61afef]">
                        もう一度挑戦
                    </button>
                    {hasNextLevel && <button ref={primaryButtonRef} onClick={onNextLevel}
                        className="h-11 px-6 text-base font-semibold text-[#282c34] bg-[#98c379] border border-[#98c379] rounded-md hover:bg-[#b5d69e] transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#98c379]">
                        次のステージへ
                    </button>}
                </div>
            </div>
        </dialog>
    );
};
