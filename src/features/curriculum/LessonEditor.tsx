import { useEffect, useRef, useState, useMemo } from 'react';
import CodeMirror from '@uiw/react-codemirror';
import { EditorState } from '@codemirror/state';
import { Decoration, EditorView, ViewPlugin, type ViewUpdate } from '@codemirror/view';
import { vim, getCM, Vim } from '@replit/codemirror-vim';
import { cpp } from '@codemirror/lang-cpp';
import { soundEngine } from '../../shared/audio/sound';
import { vscodeDark } from '../../shared/editor/vscode-dark';
import { TouchPad } from './components/TouchPad';
import { commandsFor } from './keystrokes';
import type { Lesson, Mode, Observation, Snapshot } from './types';

interface Props {
    lesson: Lesson;
    disabled: boolean;
    touchKeys?: boolean;
    language?: 'cpp';
    keystrokes?: number;
    onObserve: (event: Observation) => void;
}

const selectedText = Decoration.mark({ class: 'cm-dojo-selected-text' });

function selectionMarks(state: EditorState) {
    return Decoration.set(state.selection.ranges.filter(range => !range.empty).map(range => selectedText.range(range.from, range.to)));
}

const markSelection = ViewPlugin.fromClass(class {
    decorations;

    constructor(view: EditorView) {
        this.decorations = selectionMarks(view.state);
    }

    update(update: ViewUpdate) {
        if (update.selectionSet || update.docChanged) this.decorations = selectionMarks(update.state);
    }
}, { decorations: plugin => plugin.decorations });

function snapshot(view: EditorView, root: HTMLDivElement | null): Snapshot {
    const cm = getCM(view);
    const state = cm?.state.vim;
    const input = state?.inputState;
    const search = !!root?.querySelector('.cm-vim-panel input');
    const pending = !!(state?.expectLiteralNext || input?.operator || input?.keyBuffer.length || input?.prefixRepeat.length);
    const mode: Mode = search ? 'SEARCH' : state?.insertMode ? 'INSERT' : state?.visualMode ? state.visualLine ? 'VISUAL LINE' : 'VISUAL' : pending ? 'PENDING' : 'NORMAL';
    const range = view.state.selection.main;
    return { text: view.state.doc.toString(), cursor: range.head, mode,
        selection: state?.visualMode ? { from: range.from, to: range.to } : null };
}

function positionAt(text: string, offset: number) {
    const lines = text.slice(0, offset).split('\n');
    return { line: lines.length, column: lines[lines.length - 1].length + 1 };
}

export function LessonEditor({ lesson, disabled, touchKeys, language, keystrokes, onObserve }: Props) {
    const viewRef = useRef<EditorView | null>(null);
    const rootRef = useRef<HTMLDivElement>(null);
    const callbacks = useRef({ onObserve, disabled });
    useEffect(() => { callbacks.current = { onObserve, disabled }; }, [onObserve, disabled]);
    const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
    const keys = useRef<string[]>([]);
    const buffer = useRef('');
    const didCommand = useRef(false);
    const external = useRef(false);
    const last = useRef<Snapshot>(lesson.initialState);
    const [status, setStatus] = useState<Snapshot>(lesson.initialState);
    const [pendingKeys, setPendingKeys] = useState('');
    const flush = () => {
        if (timer.current) clearTimeout(timer.current);
        timer.current = null;
        const view = viewRef.current;
        if (!view || callbacks.current.disabled || (!keys.current.length && !external.current)) return;
        const next = snapshot(view, rootRef.current);
        const executed = didCommand.current || next.text !== last.current.text || next.cursor !== last.current.cursor || next.mode !== last.current.mode;
        const completed = next.mode !== 'PENDING' && next.mode !== 'SEARCH';
        const commands = completed ? commandsFor(buffer.current, executed) : [];
        const observation = { ...next, time: Date.now(), commands, keys: keys.current, externalInput: external.current };
        keys.current = [];
        external.current = false;
        if (completed) { buffer.current = ''; didCommand.current = false; }
        last.current = next;
        setStatus(next);
        setPendingKeys(buffer.current);
        callbacks.current.onObserve(observation);
    };
    const schedule = () => {
        if (timer.current) clearTimeout(timer.current);
        timer.current = setTimeout(flush, 0);
    };
    useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);
    useEffect(() => {
        viewRef.current?.requestMeasure();
        if (!disabled) viewRef.current?.focus();
    }, [disabled]);
    // A new instance isolates local history; Vim's global registers/search/repeat are reset on creation.
    const extensions = useMemo(() => [
        vim(), markSelection, ...(language === 'cpp' ? [cpp()] : []), EditorState.tabSize.of(2), EditorView.contentAttributes.of({ 'aria-label': 'Vimエディタ', inputmode: touchKeys ? 'none' : 'text' }),
        EditorView.domEventHandlers({ mousedown: (event, view) => { event.preventDefault(); view.focus(); return true; } }),
    ], [language, touchKeys]);
    const record = (key: string, mode: Mode) => {
        keys.current.push(key);
        soundEngine.unlock();
        if (mode !== 'INSERT' || key === 'Esc') buffer.current += key;
        schedule();
    };
    const tap = (key: string) => {
        const view = viewRef.current;
        const cm = view && getCM(view);
        if (!view || !cm || disabled) return;
        flush();
        const { mode, cursor } = snapshot(view, rootRef.current);
        const prompt = rootRef.current?.querySelector<HTMLInputElement>('.cm-vim-panel input');
        if (prompt) {
            // The panel's own keydown handler commits/cancels the search. Capture counts the key.
            const event = { key: key === 'Esc' ? 'Escape' : key, bubbles: true, cancelable: true,
                keyCode: key === 'Enter' ? 13 : key === 'Esc' ? 27 : key === 'Backspace' ? 8 : 0 };
            if (prompt.dispatchEvent(new KeyboardEvent('keydown', event)) && prompt.isConnected) {
                const start = prompt.selectionStart ?? prompt.value.length;
                const end = prompt.selectionEnd ?? start;
                if (key === 'Backspace') prompt.setRangeText('', start === end ? Math.max(0, start - 1) : start, end, 'end');
                else if (key.length === 1) prompt.setRangeText(key, start, end, 'end');
                prompt.dispatchEvent(new KeyboardEvent('keyup', event));
            }
        } else if (mode === 'INSERT' && key !== 'Esc') {
            record(key, mode);
            if (key === 'Backspace') {
                if (cursor > 0) view.dispatch({ changes: { from: cursor - 1, to: cursor }, userEvent: 'delete.backward' });
            } else {
                view.dispatch(view.state.replaceSelection(key === 'Enter' ? '\n' : key), { userEvent: 'input.type', scrollIntoView: true });
            }
        } else {
            record(key, mode);
            const vimKeys: Record<string, string> = { Esc: '<Esc>', 'Ctrl+r': '<C-r>', Enter: '<CR>', Backspace: '<BS>' };
            Vim.handleKey(cm, vimKeys[key] ?? key, 'user');
        }
        flush();
    };
    const { line, column } = positionAt(status.text, status.cursor);
    return <div ref={rootRef} className="h-full flex flex-col min-h-0"
        onFocusCapture={event => {
            if (touchKeys && event.target instanceof HTMLInputElement) event.target.inputMode = 'none';
        }}
        onKeyDownCapture={event => {
            // Let macOS switch input sources without sending a key to Vim.
            if (event.key === 'Eisu' || event.code === 'Lang2') {
                event.stopPropagation();
                return;
            }
            if ((event.target as Element).closest('.dojo-touch-pad, .dojo-keyboard')) return;
            flush();
            if (disabled) { event.preventDefault(); event.stopPropagation(); return; }
            if (['Shift', 'Control', 'Meta', 'Alt', 'CapsLock'].includes(event.key)) return;
            const before = viewRef.current ? snapshot(viewRef.current, rootRef.current) : last.current;
            // Keep Ex/macros out of this curriculum; search and its prompt remain usable.
            if (before.mode === 'NORMAL' && [':', 'q', 'Q'].includes(event.key)) { event.preventDefault(); event.stopPropagation(); return; }
            if (event.metaKey || event.altKey || (event.ctrlKey && event.key.toLowerCase() !== 'r')) return;
            if (event.nativeEvent.isComposing || event.key === 'Process' || event.key === 'Dead') { external.current = true; schedule(); return; }
            const key = event.ctrlKey ? 'Ctrl+r' : event.key === 'Escape' ? 'Esc' : event.key;
            record(key, before.mode);
        }}
        onInputCapture={schedule}
        onPasteCapture={() => { external.current = true; schedule(); }}
        onDropCapture={() => { external.current = true; schedule(); }}
        onCompositionStart={() => { external.current = true; schedule(); }}
        onCompositionEnd={() => { external.current = true; schedule(); }}>
        <div className="dojo-edit-area flex-1 min-h-0 overflow-auto">
            <CodeMirror value={lesson.initialState.text} height="100%" theme={vscodeDark} extensions={extensions}
                editable={!disabled} readOnly={disabled} autoFocus={!disabled} onUpdate={schedule}
                onCreateEditor={view => {
                    viewRef.current = view;
                    Vim.resetVimGlobalState_();
                    view.dispatch({ selection: { anchor: lesson.initialState.cursor } });
                    const cm = getCM(view);
                    if (cm) {
                        cm.setOption('indentUnit', 2);
                        cm.setOption('indentWithTabs', false);
                        cm.on('vim-command-done', () => { didCommand.current = true; });
                    }
                    last.current = snapshot(view, rootRef.current);
                }}
                basicSetup={{ lineNumbers: true, foldGutter: false, highlightActiveLine: true, indentOnInput: false, autocompletion: false, closeBrackets: false }}
                className="h-full" />
        </div>
        <div className="dojo-statusline dojo-mono" aria-label="エディタの状態">
            <span className="dojo-status-mode" data-mode={status.mode}>{status.mode}</span>
            {pendingKeys && status.mode !== 'SEARCH' && <span className="dojo-status-pending" aria-label={`入力待ち ${pendingKeys}`}>{pendingKeys}…</span>}
            <span className="dojo-status-position" aria-label={`${line}行 ${column}列`}>{line}:{column}</span>
            {keystrokes !== undefined && <span>{keystrokes} 打鍵</span>}
        </div>
        {touchKeys && <TouchPad lesson={lesson} mode={status.mode} disabled={disabled} onKey={tap} />}
    </div>;
}
