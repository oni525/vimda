import { type FC, useEffect, useRef } from 'react';
import { soundEngine } from '../utils/sound';

interface LevelClearOverlayProps {
    isVisible: boolean;
    onNextLevel: () => void;
    hasNextLevel: boolean;
    onRetry: () => void;
    successMessage?: string;
}

export const LevelClearOverlay: FC<LevelClearOverlayProps> = ({ isVisible, onNextLevel, hasNextLevel, successMessage, onRetry }) => {
    const dialogRef = useRef<HTMLDialogElement>(null);
    const renderHighlightedText = (text: string) => {
        const parts = text.split(/('[^']*'?|「[^」]*」?)/);
        return parts.map((part, i) => {
            if (part.startsWith("'")) {
                return <span key={i} className="font-extrabold text-[#d19a66]">{part.replace(/'/g, '')}</span>;
            }
            if (part.startsWith("「")) {
                return <span key={i} className="font-extrabold text-[#d19a66]">{part}</span>;
            }
            return <span key={i}>{part}</span>;
        });
    };

    useEffect(() => {
        if (isVisible) {
            dialogRef.current?.showModal();
            // Play the satisfying sound
            soundEngine.play('levelClear');
        }
    }, [isVisible]);

    if (!isVisible) return null;

    return (
        <dialog ref={dialogRef} aria-label="ステージクリア" onCancel={(event) => event.preventDefault()}
            className="fixed inset-0 m-0 w-screen h-screen max-w-none max-h-none border-0 p-0 bg-transparent z-50 open:flex flex-col items-center justify-center">
            {/* Dark overlay backdrop */}
            <div className="absolute inset-0 bg-black/40 backdrop-blur-sm animate-in fade-in duration-300 pointer-events-auto" />

            {/* Content Container */}
            <div className="relative z-10 flex flex-col items-center pointer-events-auto">

                {/* EXCELLENT Text (Pixel Art Style) */}
                <div
                    className="font-bold text-[4rem] tracking-widest text-[#98c379] mb-8 animate-in slide-in-from-bottom-16 zoom-in-75 fade-in duration-500 delay-100"
                    style={{
                        fontFamily: "'Courier New', Courier, monospace",
                        textShadow: '6px 6px 0px #2c313a, -3px -3px 0px #2c313a, 3px -3px 0px #2c313a, -3px 3px 0px #2c313a'
                    }}
                >
                    EXCELLENT!
                </div>



                {/* Next Button is now separated below */}
            </div>

            {/* Next Button - Fixed to bottom */}
            <div className="fixed bottom-[8vh] left-1/2 -translate-x-1/2 z-30 flex justify-center w-full pointer-events-auto">
                {hasNextLevel ? (
                    <button
                        autoFocus
                        onClick={onNextLevel}
                        className="px-40 py-16 text-6xl font-black tracking-wide text-[#282c34] bg-[#abb2bf] border-4 border-[#abb2bf] rounded-full hover:bg-[#98c379] hover:border-[#98c379] hover:text-[#181a1f] transition-all duration-150 shadow-2xl hover:shadow-[0_0_60px_rgba(152,195,121,0.8)] flex items-center justify-center gap-2 hover:scale-110 active:scale-95 animate-in fade-in zoom-in"
                        style={{ animationDelay: '500ms', animationFillMode: 'both' }}
                    >
                        次のステージへ
                    </button>
                ) : (
                    <div className="text-[#abb2bf] font-bold text-2xl animate-in fade-in duration-500 delay-300 bg-[#2c313a] px-8 py-4 rounded-xl border-2 border-[#181a1f]">
                        🎉 すべてのステージをクリアしました！ 🎉
                        <button autoFocus onClick={onRetry} className="block mx-auto mt-4 underline">もう一度挑戦する</button>
                    </div>
                )}
            </div>

            {/* Jumping Vimmy & Bubble - Fixed to lower part of screen */}
            <div className="fixed top-[55vh] left-1/2 flex flex-col items-center animate-popup-nyoki pointer-events-auto z-20">
                {successMessage && (
                    <div className="bg-[#2c313a] text-[#abb2bf] p-4 rounded-2xl shadow-xl max-w-lg border-4 border-[#3e4451] mb-2 relative">
                        <p className="font-bold text-lg leading-relaxed text-center w-full">
                            {renderHighlightedText(successMessage)}
                        </p>
                        {/* Speech Bubble Tail */}
                        <div className="absolute -bottom-[12px] left-1/2 -translate-x-1/2 w-0 h-0 border-l-[12px] border-l-transparent border-r-[12px] border-r-transparent border-t-[12px] border-t-[#3e4451]"></div>
                        <div className="absolute -bottom-[6px] left-1/2 -translate-x-1/2 w-0 h-0 border-l-[8px] border-l-transparent border-r-[8px] border-r-transparent border-t-[8px] border-t-[#2c313a]"></div>
                    </div>
                )}
                <img
                    src="/vimmy.png"
                    alt="Vimmy"
                    className="object-contain filter drop-shadow-xl hover:scale-110 transition-transform cursor-pointer"
                    style={{ width: '120px', height: '120px', imageRendering: 'pixelated' }}
                />
            </div>
        </dialog>
    );
};
