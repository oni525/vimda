import { useEffect, useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { comparisons, type Frame } from './comparisons';

export function ComparisonLine({ frame, lineNumber = false }: { frame: Frame; lineNumber?: boolean }) {
    return <pre className={`dojo-demo-line dojo-mono${lineNumber ? ' dojo-demo-numbered' : ''}`} aria-label={`${frame.text}。カーソルは ${frame.cursor + 1} 文字目。`}>
        {lineNumber && <span className="dojo-line-number" aria-hidden="true">1</span>}
        {Array.from(frame.text + ' ', (char, index) => <span key={index} className={index === frame.cursor
            ? frame.mode === 'TEXT' || frame.mode === 'INSERT' ? 'dojo-demo-caret' : 'dojo-demo-cursor'
            : frame.changed.includes(index) ? 'dojo-demo-changed' : undefined}>{char}</span>)}
    </pre>;
}

export function KeyComparison({ playing, onDone }: { playing: boolean; onDone: (done: boolean) => void }) {
    const comparison = comparisons[0];
    const [ordinary, vim] = comparison.routes;
    const total = Math.max(ordinary.frames.length, vim.frames.length) - 1;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const [tick, setTick] = useState(() => reducedMotion ? total : 0);
    const done = tick === total;

    useEffect(() => {
        if (!playing) return;
        onDone(done);
        if (done) return;
        const timer = window.setInterval(() => setTick(value => Math.min(value + 1, total)), 185);
        return () => window.clearInterval(timer);
    }, [playing, done, total, onDone]);

    return <section className="dojo-comparison" aria-label="編集方法と打鍵数の比較">
        <header className="dojo-comparison-header"><h2>目標 · <code>{comparison.goal}</code></h2></header>
        <div className="dojo-comparison-pair">
            {comparison.routes.map((route, routeIndex) => {
                const index = playing ? Math.min(tick, route.frames.length - 1) : 0;
                const frame = route.frames[index];
                const heading = routeIndex === 0 ? '矢印キーと Backspace' : 'Vim の操作';
                return <section key={route.label} aria-label={heading} className="dojo-pane">
                    <h3 className="dojo-pane-heading"><span>{heading}</span><span className="dojo-mono">{index} 打鍵</span></h3>
                    <ComparisonLine frame={frame} />
                    <div className="dojo-statusline dojo-mono">
                        <span className="dojo-status-mode" data-mode={frame.mode}>{frame.mode === 'TEXT' ? '通常入力' : frame.mode}</span>
                    </div>
                    <div className="dojo-keys dojo-demo-keys" role="group" aria-label="打鍵履歴">
                        {route.frames.slice(1).map(({ key }, offset) => (
                            <kbd key={offset} style={{ visibility: offset < index ? 'visible' : 'hidden' }}
                                aria-current={!done && offset === tick - 1 ? 'true' : undefined}>
                                {key}
                            </kbd>
                        ))}
                    </div>
                </section>;
            })}
        </div>
        <footer className="dojo-comparison-footer" style={{ visibility: playing && done ? 'visible' : 'hidden' }}>
            <p role="status"><strong>{ordinary.frames.length - 1} → {vim.frames.length - 1} 打鍵。</strong></p>
            <button type="button" className="dojo-button" onClick={() => setTick(0)}><RotateCcw size={15} aria-hidden="true" />もう一度見る</button>
        </footer>
    </section>;
}
