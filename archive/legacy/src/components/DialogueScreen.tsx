import { type FC, useState, useEffect, useRef } from 'react';

interface DialogueScreenProps {
    dialogue: string[];
    onComplete: () => void;
}

export const DialogueScreen: FC<DialogueScreenProps> = ({ dialogue, onComplete }) => {
    const timer = useRef<ReturnType<typeof setInterval> | null>(null);
    const [currentIndex, setCurrentIndex] = useState(0);
    const [displayedText, setDisplayedText] = useState('');
    const [isTyping, setIsTyping] = useState(false);

    useEffect(() => {
        if (currentIndex < dialogue.length) {
            setDisplayedText('');
            setIsTyping(true);
            let charIndex = 0;
            const text = dialogue[currentIndex];

            const intervalId = setInterval(() => {
                if (charIndex <= text.length) {
                    setDisplayedText(text.slice(0, charIndex));
                    charIndex++;
                } else {
                    setIsTyping(false);
                    clearInterval(intervalId);
                }
            }, 30); // Typing speed

            timer.current = intervalId;
            return () => clearInterval(intervalId);
        }
    }, [currentIndex, dialogue]);

    const handleNext = () => {
        if (isTyping) {
            // If typing, complete the text immediately
            if (timer.current) clearInterval(timer.current);
            setDisplayedText(dialogue[currentIndex]);
            setIsTyping(false);
        } else {
            if (currentIndex < dialogue.length - 1) {
                setCurrentIndex((prev) => prev + 1);
            } else {
                onComplete();
            }
        }
    };

    const renderHighlightedText = (text: string) => {
        const parts = text.split(/('[^']*'?|「[^」]*」?)/);
        return parts.map((part, i) => {
            if (part.startsWith("'")) {
                return <span key={i} className="font-extrabold" style={{ color: '#f97316' }}>{part.replace(/'/g, '')}</span>;
            }
            if (part.startsWith("「")) {
                return <span key={i} className="font-extrabold" style={{ color: '#f97316' }}>{part}</span>;
            }
            return <span key={i}>{part}</span>;
        });
    };

    return (
        <div
            className="min-h-screen w-full flex flex-col items-center justify-center bg-[#2e3440] font-mono"
            role="button"
            tabIndex={0}
            aria-label="説明を進める"
            ref={(element) => { element?.focus(); }}
            onKeyDown={(event) => {
                if ((event.key === 'Enter' || event.key === ' ') && !event.repeat) {
                    event.preventDefault();
                    handleNext();
                }
            }}
            onClick={handleNext}
        >
            <div className="w-full max-w-3xl flex flex-col items-center gap-8 animate-in fade-in zoom-in duration-300">

                {/* Character Avatar */}
                <div className="relative group">
                    <div className="w-40 h-40 flex items-center justify-center transform rotate-3 transition-transform group-hover:rotate-0">
                        <img
                            src="/vimmy.png"
                            alt="Vimmy"
                            className="w-full h-full object-contain filter drop-shadow-xl"
                            style={{ imageRendering: 'pixelated' }}
                        />
                    </div>
                    {/* Name Tag */}
                    <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 bg-white text-indigo-900 px-8 py-2 rounded-full font-bold border-2 border-indigo-900 shadow-lg whitespace-nowrap z-20 tracking-wider">
                        Vimmy
                    </div>
                </div>
            </div>

            {/* Message Window */}
            <div className="bg-white border-4 border-indigo-900 rounded-xl px-10 py-6 relative mt-8 max-w-3xl mx-4 min-w-[300px] min-h-[120px] flex items-center justify-center shadow-xl">
                {/* Speech Bubble Tail */}
                {/*<div className="absolute -top-6 left-1/2 -translate-x-1/2 w-0 h-0 border-l-[20px] border-l-transparent border-r-[20px] border-r-transparent border-b-[24px] border-b-indigo-900"></div>*/}
                <div className="absolute -top-[20px] left-1/2 -translate-x-1/2 w-0 h-0 border-l-[16px] border-l-transparent border-r-[16px] border-r-transparent border-b-[20px] border-b-white"></div>

                <p className="text-center text-2xl text-indigo-950 font-bold leading-relaxed tracking-wide whitespace-pre-wrap">
                    {renderHighlightedText(displayedText)}
                    {isTyping && <span className="animate-pulse ml-1 text-indigo-500">_</span>}
                </p>
            </div>



            <div className="text-gray-400 text-sm mt-4">
                Enter / Space またはクリックで進む
            </div>

        </div>

    );
};
