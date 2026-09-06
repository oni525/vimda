import { type FC } from 'react';
import { Info } from 'lucide-react';

interface InstructionsPanelProps {
    hints: string[];
}

export const InstructionsPanel: FC<InstructionsPanelProps> = ({ hints }) => {
    return (
        <div className="h-full bg-slate-900 p-6 overflow-y-auto custom-scrollbar border-t border-slate-800">
            <div className="flex items-center gap-2 mb-4 sticky top-0 bg-slate-900 pb-2 border-b border-slate-800/50">
                <Info className="text-cyan-400" size={20} />
                <h2 className="text-white font-bold tracking-wide">Instructions</h2>
            </div>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-3">
                {hints.map((hint, i) => (
                    <li key={i} className="flex items-start gap-3 text-slate-300 text-sm group">
                        <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-cyan-500 group-hover:bg-cyan-400 transition-colors shrink-0"></span>
                        <span className="leading-relaxed font-sans">{hint}</span>
                    </li>
                ))}
            </ul>
        </div>
    );
};
