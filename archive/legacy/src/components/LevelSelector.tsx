import { type FC, useState } from 'react';
import { Lock } from 'lucide-react';
import { clsx } from 'clsx';
import { type Level, levels } from '../data/levels/index';

interface LevelSelectorProps {
    currentLevel: Level;
    onSelectLevel: (index: number) => void;
    bestScores: Record<number, number>;
    unlockedLevels: number[];
}

export const LevelSelector: FC<LevelSelectorProps> = ({
    currentLevel,
    onSelectLevel,
    bestScores,
    unlockedLevels
}) => {
    const [isOpen, setIsOpen] = useState(false);
    return (
        <div className="relative group z-20"
            onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setIsOpen(false); }}
            onKeyDown={(event) => { if (event.key === 'Escape') { setIsOpen(false); event.stopPropagation(); } }}>
            <button aria-expanded={isOpen} onClick={() => setIsOpen(!isOpen)} className="flex items-center gap-3 bg-[#2c313a] hover:bg-[#3e4451] px-4 py-2 rounded transition-all border border-[#181a1f] shadow">
                <span className="font-bold text-[#61afef]">Level {currentLevel.id}:</span>
                <span className="text-[#abb2bf] font-medium">{currentLevel.title}</span>
                <span className="text-xs text-[#5c6370] ml-2 group-hover:translate-y-0.5 transition-transform">▼</span>
            </button>

            {isOpen && <div className="absolute top-full text-sm right-0 mt-2 w-80 bg-[#21252b] border border-[#181a1f] rounded shadow-xl overflow-y-auto overflow-x-hidden max-h-[60vh] animate-in fade-in slide-in-from-top-2 duration-200 scrollbar-thin scrollbar-thumb-[#3e4451] scrollbar-track-[#21252b]">
                {levels.map((level, index) => {
                    const isUnlocked = unlockedLevels.includes(level.id);
                    const isCurrent = currentLevel.id === level.id;
                    const bestScore = bestScores[level.id];

                    return (
                        <button
                            key={level.id}
                            onClick={() => { if (isUnlocked) { setIsOpen(false); onSelectLevel(index); } }}
                            disabled={!isUnlocked}
                            className={clsx(
                                "w-full text-left px-5 py-3.5 border-b border-[#181a1f] last:border-0 transition-colors flex items-center justify-between outline-none",
                                isCurrent ? "bg-[#2c313a]" : "bg-[#21252b] hover:bg-[#3e4451]",
                                !isUnlocked && "opacity-50 cursor-not-allowed !bg-[#181a1f]"
                            )}
                        >
                            <div className="flex flex-col gap-1.5">
                                <div className="flex items-center gap-2">
                                    {!isUnlocked && <Lock size={12} className="text-[#5c6370]" />}
                                    <span className={clsx("font-bold text-sm", isUnlocked ? "text-[#abb2bf]" : "text-[#5c6370]")}>
                                        {level.title}
                                    </span>
                                </div>
                                {isUnlocked && (
                                    <span className="text-xs text-[#abb2bf] font-mono mt-0.5">
                                        Best: <span className="text-white font-bold">{bestScore !== undefined ? bestScore : '-'}</span> <span className="text-[#5c6370] mx-1">/</span> Par: <span className="text-white font-bold">{level.par}</span>
                                    </span>
                                )}
                            </div>
                            {isCurrent && <div className="w-2 h-2 rounded-full bg-[#98c379] shadow-[0_0_8px_rgba(152,195,121,0.6)]"></div>}
                        </button>
                    );
                })}
            </div>}
        </div>
    );
};
