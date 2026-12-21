import { useCallback, useEffect, useRef, useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { VimInstruction } from '../../shared/ui/VimKey';
import { VimmySpeech } from '../../shared/ui/VimmySpeech';
import { LessonEditor } from '../curriculum/LessonEditor';
import { advance, startAttempt } from '../curriculum/engine';
import { splitKeystrokes } from '../curriculum/keystrokes';
import { makeTrial, type Draft } from './authoring';
import { checkRoutes, type CheckRoute, type Result } from './quality';

function Replay({ draft, route, done }: { draft: Draft; route: CheckRoute; done: (result: Result) => void }) {
    const [lesson] = useState(() => makeTrial(draft));
    const input = useRef<((key: string) => void) | null>(null);
    const attempt = useRef(startAttempt(lesson, {}));
    const advanced = useRef(false);
    useEffect(() => {
        let cancelled = false;
        const timer = setTimeout(async () => {
            const keys = splitKeystrokes(route.sequence);
            try {
                for (const token of keys) {
                    if (cancelled || attempt.current.cleared) break;
                    input.current!(token.replace(/^<(Esc|Enter)>$/, '$1').replace(/^<C-([ravx])>$/, 'Ctrl+$1'));
                    await new Promise(resolve => setTimeout(resolve, 0));
                }
                const state = attempt.current;
                if (!cancelled) done({ ...route, count: keys.length, advanced: advanced.current,
                    clear: state.cleared && state.keystrokes === keys.length && !state.externalInput });
            } catch {
                if (!cancelled) window.parent.postMessage({ type: 'quality-error' }, location.origin);
            }
        }, 60);
        return () => { cancelled = true; clearTimeout(timer); };
    }, [route, done]);

    return <div style={{ height: 240 }}>
        <LessonEditor lesson={lesson} disabled={false} inputRef={input} onObserve={event => {
            if (event.recording || event.mode === 'COMMAND' || event.mode === 'VISUAL BLOCK' ||
                event.commands.some(key => /^("|@|q.|g?Ctrl\+[avx])/.test(key)) ||
                (attempt.current.snapshot.mode === 'SEARCH' && event.keys.some(key => /[.*^$[\\]/.test(key)))) advanced.current = true;
            attempt.current = advance(lesson, attempt.current, event);
        }}/>
    </div>;
}

function Check({ draft }: { draft: Draft }) {
    const [routes] = useState(() => checkRoutes(draft));
    const [results, setResults] = useState<Result[]>([]);
    const done = useCallback((row: Result) => setResults(old => [...old, row]), []);
    const route = routes[results.length];
    useEffect(() => {
        if (route) return;
        const timer = setTimeout(() => {
            const overflow: string[] = [];
            const label = document.querySelector<HTMLElement>('.dojo-task-bar p')!;
            if (label.scrollHeight > label.clientHeight + 1 || label.scrollWidth > label.clientWidth + 1) overflow.push('問題文');
            document.querySelectorAll<HTMLElement>('[data-copy]').forEach(box => {
                if (box.querySelector('[data-paged]')) overflow.push(box.dataset.copy!);
            });
            window.parent.postMessage({ type: 'quality-result', report: { results, overflow } }, location.origin);
        }, 100);
        return () => clearTimeout(timer);
    }, [results, route]);

    return <div className="dojo-shell dojo-layout" data-touch-keys="true" style={{ display: 'block', height: 'auto' }}>
        <main className="dojo-workspace" style={{ display: 'block' }}>
            <div className="dojo-task-bar">
                <p><VimInstruction text={draft.label.trim() || draft.title}/></p>
                <button className="dojo-button dojo-retry"><RotateCcw size={14}/>やり直す</button>
            </div>
            {[['セリフ', draft.task], ['ヒント1', draft.clue], ['ヒント2', draft.hint], ['解説', draft.takeaway], ['最短手順の解説', draft.explanation]].map(([name, copy]) =>
                copy && <div key={name} data-copy={name}><VimmySpeech>{copy}</VimmySpeech></div>)}
            {route && <Replay key={results.length} draft={draft} route={route} done={done}/>}
        </main>
    </div>;
}

// CodeMirror Vim shares registers and macro state across editors in the same window.
export default function QualityRunner() {
    const [draft, setDraft] = useState<Draft>();
    useEffect(() => {
        function receive(event: MessageEvent) {
            if (event.origin !== location.origin || event.source !== window.parent || event.data?.type !== 'quality-start') return;
            window.removeEventListener('message', receive);
            setDraft(event.data.draft);
        }
        window.addEventListener('message', receive);
        window.parent.postMessage({ type: 'quality-ready' }, location.origin);
        return () => window.removeEventListener('message', receive);
    }, []);
    return draft ? <Check draft={draft}/> : null;
}
