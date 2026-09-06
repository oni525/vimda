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
                const previous = route.frames[Math.max(0, index - 1)];
                return <section key={route.label} aria-label={route.label} className="min-w-0 rounded-lg border border-[#3e4451] bg-[#181a1f] p-4">
                    <h3 className="text-sm font-medium">{route.label}</h3>
                    <div className="mt-3 flex items-baseline gap-2"><strong className="font-mono text-3xl text-[#98c379]">{index}</strong><span className="text-xs">打鍵 {finished ? '・完了' : ''}</span></div>
                    <pre aria-label={`テキスト: ${frame.text}。カーソル: ${frame.cursor + 1}文字目`} className="mt-4 overflow-x-auto py-2 font-mono text-lg text-white">{Array.from(frame.text + ' ').map((char, i) => <span key={i} className={i === frame.cursor ? 'bg-[#abb2bf] text-[#181a1f] outline outline-1 outline-[#abb2bf]' : frame.changed.includes(i) ? 'bg-[#98c379]/20 text-[#98c379]' : ''}>{char}</span>)}</pre>
                    <p className="mt-1 text-xs font-mono text-[#61afef]">{frame.mode}</p>
                    <p className="mt-2 h-5 text-xs">{frame.text.length < previous.text.length ? `${previous.text.length - frame.text.length}文字を削除` : frame.changed.length ? '緑色の文字を変更' : '\u00a0'}</p>
                    <div aria-label="入力キー履歴" className="mt-3 min-h-24 flex content-start flex-wrap gap-1">{route.frames.slice(1, index + 1).map((item, keyIndex) => <kbd key={keyIndex} className={`px-1.5 py-0.5 rounded text-xs border ${keyIndex === index - 1 ? 'border-[#e5c07b] text-[#e5c07b]' : 'border-[#3e4451] text-[#abb2bf]'}`}>{item.key}</kbd>)}{index === 0 && <span className="text-xs">まだ入力していません</span>}</div>
                </section>;
            })}
        </div>
        <p className="mt-3 text-sm leading-6">{comparison.explanation}</p>
        <p aria-live="polite" className="mt-2 text-sm text-[#98c379]">{done ? `同じ結果に到達。一文字ずつは${counts[0]}打鍵、まとまりでは${counts[1]}打鍵（${counts[0] - counts[1]}打鍵少ない）。` : '同じ開始位置から、両方を1キーずつ進めます。'}</p>
        <div className="mt-4 flex flex-wrap gap-2">
            <button className={buttonClass} onClick={() => { if (done) setTick(0); setPlaying(!playing || done); }}>{playing && !done ? '一時停止' : done ? 'もう一度同時再生' : '同時再生'}</button>
            <button className={buttonClass} disabled={done} onClick={() => { setPlaying(false); setTick(tick + 1); }}>1キー進める</button>
            <button className={buttonClass} disabled={tick === 0} onClick={() => { setPlaying(false); setTick(tick - 1); }}>1キー戻す</button>
            <button className={buttonClass} onClick={() => { setPlaying(false); setTick(0); }}>最初に戻す</button>
        </div>
        <p className="mt-3 text-xs leading-5">どちらも正しい方法です。これは同じ入力間隔でのデモで、実際の作業時間の比較ではありません。Escも1打鍵として数えます。</p>
    </>;
}

export function KeyComparison() {
    const [selected, setSelected] = useState(0);
    return <section aria-label="編集方法と打鍵数の比較" className="mt-6 rounded-lg border border-[#3e4451] p-4">
        <div aria-label="比較する操作" className="flex flex-wrap gap-2">{comparisons.map((comparison, index) => <button key={comparison.id} aria-pressed={selected === index} onClick={() => setSelected(index)} className={`${buttonClass} ${selected === index ? 'bg-[#3e4451] text-white' : ''}`}>{comparison.title}</button>)}</div>
        <Playback key={selected} comparison={comparisons[selected]} />
    </section>;
}
