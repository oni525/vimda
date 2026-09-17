import { type FC } from 'react';

interface StatusBarProps {
    mode: string;
    keystrokes: number;
    bestScore?: number;
}

export const StatusBar: FC<StatusBarProps> = ({ keystrokes, bestScore }) => {
    return (
        <div className="flex items-center gap-6 text-[#5c6370] font-mono text-sm">
            <div className="flex items-center gap-2">
                <span className="font-bold">Keystrokes:</span>
                <span className="text-[#e06c75]">{keystrokes}</span>
            </div>
            {bestScore !== undefined && (
                <div className="flex items-center gap-2">
                    <span className="font-bold">Best:</span>
                    <span className="text-[#98c379]">{bestScore}</span>
                </div>
            )}
        </div>
    );
};
