import { useLayoutEffect, useRef, useState } from 'react';
import { VimInstruction } from '../../../shared/ui/VimKey';
import { ArrowDown, X } from 'lucide-react';
import type { Lesson } from '../types';
import './TechniqueIntro.css';

import { examples, topics } from '../techniques';

export function TechniqueIntro({ lesson, onClose, onStart }: { lesson: Lesson; onClose: () => void; onStart: () => void }) {
    const dialog = useRef<HTMLDialogElement>(null);
    useLayoutEffect(() => {
        const box = dialog.current!;
        box.showModal();
        return () => box.close();
    }, []);
    const [page, setPage] = useState(0);
    const [name, ...lines] = topics[lesson.chapterId - 1];
    const last = page === lines.length - 1;
    const [before, after, first, action, second, other] = examples[lesson.chapterId - 1];
    return <dialog ref={dialog} className="dojo-dialog technique-intro" aria-labelledby="technique-title" onCancel={onClose}>
        <header className="dojo-dialog-header">
            <h2 id="technique-title">{name}とは？</h2>
            <button type="button" className="dojo-button dojo-button-quiet" aria-label="閉じる" onClick={onClose}><X size={18}/></button>
        </header>
        <div className="dojo-dialog-content">
            <div className="technique-conversation" aria-live="polite">
                <img width="48" height="48" src={import.meta.env.BASE_URL + 'guide-dog.png'} alt="" draggable={false}/>
                {lines.map((line, index) => <p key={index} aria-hidden={page !== index}><VimInstruction text={line}/></p>)}
            </div>
            <div className="technique-example">
                <pre aria-label="編集前">{before}</pre>
                <ArrowDown size={18} aria-hidden="true"/>
                <pre aria-label="編集後">{after}</pre>
            </div>
            <dl>
                <dt>{first}</dt><dd>{action}</dd>
                <dt>{second}</dt><dd>{other}</dd>
            </dl>
            <footer>
                <button type="button" className="dojo-button dojo-button-quiet" disabled={!page} onClick={() => setPage(page - 1)}>戻る</button>
                <span>{page + 1} / {lines.length}</span>
                <button type="button" className="dojo-button dojo-button-primary" autoFocus onClick={() => last ? onStart() : setPage(page + 1)}>
                    {last ? 'A' + String(lesson.order).padStart(2, '0') + ' を練習する' : '次へ'}
                </button>
            </footer>
        </div>
    </dialog>;
}
