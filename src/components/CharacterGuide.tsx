import { type FC, useEffect, useState } from 'react';
import { clsx } from 'clsx';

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

    return (
        <div className={clsx(
            "flex flex-col items-center transition-all duration-500 w-full",
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4 pointer-events-none"
        )}>
            {/* Speech Bubble */}
            <div 
                className="relative bg-gray-800 text-white p-6 rounded-2xl shadow-xl max-w-lg border-2 border-gray-700 animate-bounce-subtle" 
                style={{ marginBottom: '20px' }}
            >
                <div className="flex items-start gap-3">
                    <p className="font-medium text-lg leading-relaxed text-center w-full">
                        {renderHighlightedText(displayedMessage)}
                        {isTyping && <span className="animate-pulse ml-1 text-green-500">|</span>}
                    </p>
                </div>
            </div>

            {/* Character Avatar */}
            <div
                className="cursor-pointer hover:scale-110 transition-transform relative z-10"
                style={{ width: '160px', height: '160px' }}
                onClick={onClose}
            >
                <img
                    src={`/vimmy.png?t=${new Date().getTime()}`}
                    alt="Vimmy"
                    className="w-full h-full object-contain filter drop-shadow-lg"
                    style={{ imageRendering: 'pixelated' }}
                />
            </div>
        </div>
    );
};
