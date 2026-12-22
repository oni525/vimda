import { useLayoutEffect, useRef, useState, type ReactNode } from 'react';
import { ChevronRight, RotateCcw } from 'lucide-react';
import { VimInstruction } from './VimKey';

function SpeechText({ children }: { children: ReactNode }) {
    const frame = useRef<HTMLDivElement>(null);
    const message = useRef<HTMLParagraphElement>(null);
    const [page, setPage] = useState(0);
    const [pages, setPages] = useState(1);

    useLayoutEffect(() => {
        const box = frame.current!;
        const text = message.current!;
        const measure = () => {
            // Measure ordinary wrapping before reserving space for the pager.
            box.removeAttribute('data-paged');
            const compact = box.closest('[data-touch-keys="true"]');
            if (compact && text.scrollHeight > text.clientHeight + 1) {
                box.setAttribute('data-paged', '');
            }
            setPages(compact && text.clientWidth ? Math.max(1, Math.round(text.scrollWidth / text.clientWidth)) : 1);
            text.scrollLeft = 0;
            setPage(0);
        };
        const observer = new ResizeObserver(measure);
        observer.observe(box);
        return () => observer.disconnect();
    }, []);

    const last = page === pages - 1;
    return <div ref={frame} className="dojo-speech-text">
        <p ref={message} className="dojo-guide-message" role="status" aria-atomic="true">
            {typeof children === 'string' ? <VimInstruction text={children} /> : children}
        </p>
        {pages > 1 && <button type="button" className="dojo-speech-page"
            aria-label={last ? 'セリフの最初に戻る' : 'セリフの続きを読む'}
            onMouseDown={event => event.preventDefault()} onClick={() => {
                const text = message.current!;
                const next = last ? 0 : page + 1;
                text.scrollLeft = next * text.clientWidth;
                setPage(next);
            }}>
            <span>{page + 1}/{pages}</span>
            {last ? <RotateCcw size={14} /> : <ChevronRight size={16} />}
        </button>}
    </div>;
}

export function VimmySpeech({ cue, children, actions }: { cue?: string | number; children: ReactNode; actions?: ReactNode }) {
    return <div className="dojo-guide">
        <img src={import.meta.env.BASE_URL + 'guide-dog.png'} className="dojo-guide-dog" alt="" width="56" height="56" />
        <div className="dojo-guide-dialogue">
            <div className="dojo-guide-bubble">
                <div className="dojo-guide-heading">
                    {actions}
                </div>
                <SpeechText key={cue}>{children}</SpeechText>
            </div>
        </div>
    </div>;
}
