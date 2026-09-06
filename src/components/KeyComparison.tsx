import { useEffect, useState } from 'react';
import { comparisons, type Comparison } from '../data/comparisons';

const buttonClass = 'h-9 px-3 rounded-md border border-[#3e4451] text-sm hover:bg-[#3e4451] disabled:opacity-40';

function Playback({ comparison }: { comparison: Comparison }) {
    const [tick, setTick] = useState(0);
    const [playing, setPlaying] = useState(false);
    const total = Math.max(...comparison.routes.map(route => route.frames.length - 1));
    const done = tick === total;
    useEffect(() => {
        if (!playing || done) return;
        const timer = window.setInterval(() => setTick(value => Math.min(value + 1, total)), 550);
        return () => window.clearInterval(timer);
    }, [playing, done, total]);
    const counts = comparison.routes.map(route => route.frames.length - 1);
    return <>
        <p className="mt-4 text-sm text-white">目標：{comparison.goal}</p>
        <div className="mt-4 grid sm:grid-cols-2 gap-3">
            {comparison.routes.map(route => {
                const index = Math.min(tick, route.frames.length - 1);
                const frame = route.frames[index];
                const finished = index === route.frames.length - 1;
                return <section key={route.label} aria-label={route.label} className="min-w-0 rounded-lg border border-[#3e4451] bg-[#181a1f] p-4">
                    <h3 className="text-sm font-medium">{route.label}</h3>
                    <div className="mt-3 flex items-baseline gap-2"><strong className="font-mono text-3xl text-[#98c379]">{index}</strong><span className="text-xs">打鍵 {finished ? '・完了' : ''}</span></div>
                    <pre aria-label={`テキスト: ${frame.text}。カーソル: ${frame.cursor + 1}文字目`} className="mt-4 overflow-x-auto py-2 font-mono text-lg text-white">{Array.from(frame.text + ' ').map((char, i) => <span key={i} className={i === frame.cursor ? frame.mode === 'TEXT' ? 'border-l-2 border-[#abb2bf]' : 'bg-[#abb2bf] text-[#181a1f] outline outline-1 outline-[#abb2bf]' : frame.changed.includes(i) ? 'bg-[#98c379]/20 text-[#98c379]' : ''}>{char}</span>)}</pre>
                    <p className="mt-1 text-xs font-mono text-[#61afef]">{frame.mode === 'TEXT' ? '\u00a0' : frame.mode}</p>
                    <div aria-label="入力キー履歴" className="mt-3 min-h-24 flex content-start flex-wrap gap-1">{route.frames.slice(1, index + 1).map((item, keyIndex) => <kbd key={keyIndex} className={`px-1.5 py-0.5 rounded text-xs border ${keyIndex === index - 1 ? 'border-[#e5c07b] text-[#e5c07b]' : 'border-[#3e4451] text-[#abb2bf]'}`}>{item.key}</kbd>)}</div>
                </section>;
            })}
        </div>
        <div className="mt-4 flex items-center justify-between gap-3">
            <button className={buttonClass} disabled={playing && !done} onClick={() => { setTick(0); setPlaying(true); }}>{playing && !done ? '再生中' : '同時再生'}</button>
            <p aria-live="polite" className="text-sm text-[#98c379]">{done ? `${counts[0]}打鍵 → ${counts[1]}打鍵` : ''}</p>
        </div>
    </>;
}

export function KeyComparison() {
    return <section aria-label="編集方法と打鍵数の比較" className="mt-6 rounded-lg border border-[#3e4451] p-4">
        <h2 className="text-sm font-medium text-white">同じ修正を繰り返す</h2>
        <Playback comparison={comparisons[0]} />
    </section>;
}
