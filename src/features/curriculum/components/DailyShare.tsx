import { useRef, useState } from 'react';
import { Share2, X } from 'lucide-react';
import { dailyUrl } from '../daily';

export function DailyShare({ date, score }: { date: string; score?: number }) {
    const dialog = useRef<HTMLDialogElement>(null);
    const [status, setStatus] = useState('');
    const link = dailyUrl(location.origin + location.pathname, date);
    const text = `Vim打｜${date.replaceAll('-', '.')}\n${score === undefined ? '' : score + '打鍵で'}クリア！ #Vim打`;
    const result = text + '\n' + link;
    const copy = async () => {
        try {
            await navigator.clipboard.writeText(result);
            setStatus('コピーしました！');
        } catch {
            dialog.current?.querySelector('textarea')?.select();
            setStatus('選択した結果をコピーしてください。');
        }
    };
    return <>
        <button type="button" className="dojo-button dojo-button-primary" aria-haspopup="dialog"
            onClick={() => { setStatus(''); dialog.current?.showModal(); }}><Share2 size={15} />共有</button>
        <dialog className="dojo-dialog dojo-share" aria-labelledby="share-title" ref={dialog}
            onClick={e => { if (e.target === e.currentTarget) dialog.current?.close(); }}>
            <header className="dojo-dialog-header">
                <h2 id="share-title">結果を共有</h2>
                <button type="button" className="dojo-button dojo-button-quiet" onClick={() => dialog.current?.close()}><X size={16} />閉じる</button>
            </header>
            <div className="dojo-dialog-content">
                <textarea aria-label="共有する内容" readOnly value={result} rows={5} onFocus={e => e.target.select()} />
                <div className="dojo-actions">
                    <button type="button" className="dojo-button" onClick={copy}>コピー</button>
                    <a className="dojo-button dojo-button-primary" target="_blank" rel="noopener noreferrer"
                        href={'https://twitter.com/intent/tweet?' + new URLSearchParams({ text, url: link })}>Xで共有</a>
                </div>
                <p role="status">{status}</p>
            </div>
        </dialog>
    </>;
}
