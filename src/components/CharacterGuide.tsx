import { type FC, useEffect, useState } from 'react';
import { X } from 'lucide-react';

interface CharacterGuideProps {
    message: string;
    isVisible: boolean;
    onClose: () => void;
}

export const CharacterGuide: FC<CharacterGuideProps> = ({ message, isVisible, onClose }) => {
    const [displayedMessage, setDisplayedMessage] = useState('');
    const [isTyping, setIsTyping] = useState(false);

    useEffect(() => {
        if (isVisible && message) {
            setDisplayedMessage('');
            setIsTyping(true);
            let i = 0;
            const timer = setInterval(() => {
                setDisplayedMessage(message.substring(0, i + 1));
                i++;
                if (i === message.length) {
                    clearInterval(timer);
                    setIsTyping(false);
                }
            }, 30);
            return () => clearInterval(timer);
        }
    }, [message, isVisible]);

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

    if (!isVisible || !message) return null;

    return (
        <aside aria-label="Vimmyのアドバイス"
            className="fixed bottom-4 right-4 z-30 w-[calc(100%-2rem)] max-w-lg max-h-[calc(100dvh-2rem)] overflow-y-auto rounded-xl border border-[#3e4451] bg-[#21252b] p-3 shadow-lg">
            <div className="flex items-start gap-3">
                <img src="/vimmy.png" alt="Vimmy" className="h-14 w-14 shrink-0 object-contain" />
                <div className="min-w-0 flex-1">
                    <p className="mb-1 text-xs font-semibold text-[#98c379]">Vimmy</p>
                    <div className="max-h-[min(28dvh,10rem)] overflow-y-auto overscroll-contain text-sm leading-6 text-[#abb2bf] break-words">
                        <p aria-hidden="true">{renderHighlightedText(displayedMessage)}{isTyping && <span className="animate-pulse ml-1 text-[#98c379]">|</span>}</p>
                        <p role="status" className="sr-only">{message}</p>
                    </div>
                </div>
                <button onMouseDown={(event) => event.preventDefault()} onClick={onClose} aria-label="アドバイスを閉じる"
                    className="flex h-7 w-7 shrink-0 items-center justify-center rounded text-[#abb2bf] hover:bg-[#3e4451] focus-visible:outline-2 focus-visible:outline-[#61afef]">
                    <X size={16} />
                </button>
            </div>
        </aside>
    );
};
