import { useEffect, useRef, useState } from 'react';
import type { Draft } from './authoring';
import { related, summarize, type Report } from './quality';

function Results({ draft, report, adopt }: { draft: Draft; report: Report; adopt: (keys: string) => void }) {
    const { baseline, shorter, best } = summarize(report.results);
    const matches = related(draft);
    const difference = baseline && best ? baseline.count - best.count : undefined;
    return <div className="quality-results">
        <div>
            {report.results.filter(row => !row.candidate).map(row => <div key={row.name}>
                {row.name} {row.clear ? <strong>クリア · {row.count} 打鍵</strong> : <b>手順を再現できませんでした</b>}
                {row.advanced && '（上級操作あり）'}
            </div>)}
            <p>{baseline && best && difference !== undefined ?
                difference === 0 ? baseline.name + 'と同じ打鍵数です。' :
                (difference > 0 ? (best.candidate ? '短縮候補' : best.name) : baseline.name) + 'のほうが' + Math.abs(difference) + '打鍵短くなります。' :
                !best ? '登録した解答を確認してください。' :
                '比較には第11章までの操作でクリアした基礎解法が必要です。'}</p>
        </div>
        <div><h2>短縮候補</h2>
            {!shorter.length && <p>登録した解答より短い手順は見つかりませんでした。</p>}
            {shorter.map(row => <div className="author-bar" key={row.sequence}>
                <code>{row.sequence}</code><strong>{row.count} 打鍵</strong>
                <button className="dojo-button" onClick={() => adopt(row.sequence)}>最短手順に登録</button>
            </div>)}
            <p>iw、j0、移動の繰り返しを置き換えて試します。最短の保証はありません。</p>
        </div>
        <div><h2>スマホ幅 320px</h2>
            <p>{report.overflow.length ? 'スクロールまたはページ送りが必要 ' + report.overflow.join('、') : '問題文とセリフは1画面に収まります。'}</p>
        </div>
        <div><h2>手順が似たデイリー</h2>
            {matches.map(({ lesson, score }) => <div key={lesson.id}>{lesson.date} {lesson.title} {Math.round(score * 100)}%</div>)}
            <p>{!matches.length && '該当なし。'}指定日より前の問題から、操作の並びが70%以上似たものを最大3件表示します。</p>
        </div>
    </div>;
}

function Run({ draft, adopt }: { draft: Draft; adopt: (keys: string) => void }) {
    const frame = useRef<HTMLIFrameElement>(null);
    const [report, setReport] = useState<Report | null | undefined>();
    useEffect(() => {
        const target = frame.current!;
        const timer = setTimeout(() => setReport(null), 30000);
        function receive(event: MessageEvent) {
            if (event.origin !== location.origin || event.source !== target.contentWindow) return;
            if (event.data?.type === 'quality-ready') {
                target.contentWindow?.postMessage({ type: 'quality-start', draft }, location.origin);
            } else if (['quality-result', 'quality-error'].includes(event.data?.type)) {
                clearTimeout(timer);
                setReport(event.data.report ?? null);
            }
        }
        window.addEventListener('message', receive);
        target.src = '/?author-check';
        return () => { window.removeEventListener('message', receive); clearTimeout(timer); };
    }, [draft]);
    if (report) return <Results draft={draft} report={report} adopt={adopt}/>;
    if (report === null) return <p role="alert">検証を完了できませんでした。もう一度お試しください。</p>;
    return <div role="status">手順を確認中…
        <div style={{ position: 'fixed', inset: 0, width: 1, height: 1, overflow: 'hidden', pointerEvents: 'none', opacity: 0 }}>
            <iframe ref={frame} aria-hidden="true" tabIndex={-1} title="検証用エディタ" style={{ width: 320, maxWidth: 'none', height: 655, border: 0 }}/>
        </div>
    </div>;
}

export function QualityPanel({ draft, clearBaseline, adopt }: { draft: Draft; clearBaseline: () => void; adopt: (keys: string) => void }) {
    const [run, setRun] = useState(0);
    return <section className="author-panel">
        <div className="author-bar"><h2>問題の品質</h2>
            <button className="dojo-button" disabled={!draft.reference} onClick={() => setRun(run + 1)}>品質チェック</button>
        </div>
        {draft.baseline ? <div className="author-bar"><code>基礎解法 {draft.baseline}</code>
            <button className="dojo-button" onClick={clearBaseline}>基礎解法を外す</button></div> :
            <p>試遊で第11章までの操作を使って解き、基礎解法に登録できます。未登録なら上級操作を検出しなかった参考解答と比較します。</p>}
        {run > 0 && <Run key={run} draft={draft} adopt={adopt}/>}
    </section>;
}
