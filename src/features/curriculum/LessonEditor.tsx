import { useImperativeHandle, useEffect, useRef, useState, useMemo } from 'react';
import CodeMirror from '@uiw/react-codemirror';
import { EditorState } from '@codemirror/state';
import { Decoration, EditorView, ViewPlugin, type ViewUpdate } from '@codemirror/view';
import { vim, getCM, Vim } from '@replit/codemirror-vim';
import { cpp } from '@codemirror/lang-cpp';
import { soundEngine } from '../../shared/audio/sound';
import { vscodeDark } from '../../shared/editor/vscode-dark';
import { TouchPad } from './components/TouchPad';
import './visualNumbers';
import { ctrlLetters } from './touchKeys';
import { supportedEx } from './ex';
import { commandsFor } from './keystrokes';
import type { Lesson, Mode, Observation, Snapshot } from './types';

interface Props {
    lesson: Lesson;
    disabled: boolean;
    touchKeys?: boolean;
    language?: 'cpp';
    keystrokes?: number;
    inputRef?: React.Ref<(key: string) => void>;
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

function snapshot(view: EditorView, root: HTMLDivElement | null): Snapshot & { pending: boolean } {
    const cm = getCM(view);
    const state = cm?.state.vim;
    const input = state?.inputState;
    const prompt = root?.querySelector('.cm-vim-panel input');
    const pending = !!(state?.expectLiteralNext || input?.registerName || input?.operator || input?.keyBuffer.length || input?.prefixRepeat.length);
    let mode: Mode = pending ? 'PENDING' : 'NORMAL';
    if (prompt) mode = prompt.parentElement?.textContent === ':' ? 'COMMAND' : 'SEARCH';
    else if (state?.insertMode) mode = 'INSERT';
    else if (state?.visualMode) mode = state.visualBlock ? 'VISUAL BLOCK' : state.visualLine ? 'VISUAL LINE' : 'VISUAL';
    const range = view.state.selection.main;
    const macro = Vim.getVimGlobalState_().macroModeState;
    return { pending, recording: macro.isRecording ? macro.latestRegister : undefined, text: view.state.doc.toString(), cursor: range.head, mode,
        selection: state?.visualMode ? { from: range.from, to: range.to } : null };
}

function positionAt(text: string, offset: number) {
    const lines = text.slice(0, offset).split('\n');
    return { line: lines.length, column: lines[lines.length - 1].length + 1 };
}

export function LessonEditor({ lesson, disabled, touchKeys, language, keystrokes, onObserve, inputRef }: Props) {
    const viewRef = useRef<EditorView | null>(null);
    const rootRef = useRef<HTMLDivElement>(null);
    const callbacks = useRef({ onObserve, disabled });
    useEffect(() => { callbacks.current = { onObserve, disabled }; }, [onObserve, disabled]);
    const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
    const keys = useRef<string[]>([]);
    const buffer = useRef('');
    // Only play recordings from this attempt, never arbitrary yanked text.
    const recordings = useRef(new Map<string, { keys: string[]; length: number }>());
    const [notice, setNotice] = useState('');
    const didCommand = useRef(false);
    const external = useRef(false);
    const last = useRef<Snapshot>(lesson.initialState);
    const [status, setStatus] = useState<Snapshot>(lesson.initialState);
    const [recordedKeys, setRecordedKeys] = useState('');
    const [pendingKeys, setPendingKeys] = useState('');
    const flush = () => {
        if (timer.current) clearTimeout(timer.current);
        timer.current = null;
        const view = viewRef.current;
        if (!view || callbacks.current.disabled || (!keys.current.length && !external.current)) return;
        const next = snapshot(view, rootRef.current);
        // Keep the literal input (including insert-mode text) separate from Vim's command buffer.
        if (!next.recording) setRecordedKeys('');
        else if (last.current.recording && keys.current.length) {
            const added = keys.current.map(key => key === ' ' ? 'Space' : key).join(' ');
            setRecordedKeys(previous => previous ? previous + ' ' + added : added);
        }
        const stopped = last.current.recording;
        if (stopped && !next.recording) {
            const keys = Vim.getRegisterController().getRegister(stopped).keyBuffer;
            recordings.current.set(stopped, { keys, length: keys.length });
        }
        const executed = next.recording !== last.current.recording || didCommand.current || next.text !== last.current.text || next.cursor !== last.current.cursor || next.mode !== last.current.mode;
        const completed = !next.pending && next.mode !== 'SEARCH' && next.mode !== 'COMMAND';
        const commands = completed ? commandsFor(buffer.current, executed) : [];
        if (commands.length) {
            const register = /^(?:[1-9]\d*)?"([a-zA-Z0])/.exec(buffer.current);
            if (register) commands.push(register[1] === '0' ? '"0' : '"a');
        }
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
        if (!disabled && !inputRef) viewRef.current?.focus();
    }, [disabled, inputRef]);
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
    const blockedMacro = (key: string, before: Snapshot) => {
        setNotice('');
        if (before.mode === 'INSERT' || before.mode === 'SEARCH' || before.mode === 'COMMAND') return false;
        const cm = viewRef.current && getCM(viewRef.current);
        if (!cm) return false;
        const input = cm.state.vim?.inputState;
        const prefix = input?.keyBuffer.join('') ?? '';
        if (before.recording && key === '@' && /^\d*$/.test(prefix)) {
            setNotice('録画中は再生できません');
            return true;
        }
        if (!/^\d*@$/.test(prefix) || key === 'Esc' || key === 'Escape') return false;
        const name = key === '@' ? Vim.getVimGlobalState_().macroModeState.latestRegister : key;
        const saved = name && recordings.current.get(name);
        const count = Number(prefix.slice(0, -1) || 1);
        // CodeMirror replaces keyBuffer on overwrite and grows it on append.
        if (!saved || saved.keys !== Vim.getRegisterController().getRegister(name).keyBuffer || saved.length !== saved.keys.length) {
            setNotice('録画がありません');
        } else if (count > 1000 || saved.length * count > 10000) {
            setNotice('再生回数を減らしてください');
        } else {
            return false;
        }
        Vim.handleKey(cm, '<Esc>', 'user');
        return true;
    };
    const tap = (key: string) => {
        const view = viewRef.current;
        const cm = view && getCM(view);
        if (!view || !cm || disabled) return;
        flush();
        const before = snapshot(view, rootRef.current);
        const { mode } = before;
        if (blockedMacro(key, before)) {
            record(key, mode);
            flush();
            return;
        }
        const prompt = rootRef.current?.querySelector<HTMLInputElement>('.cm-vim-panel input');
        if (prompt) {
            // The panel's own keydown handler commits/cancels the prompt. Capture counts the key.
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
                const changes = view.state.selection.ranges.flatMap(range =>
                    range.from > 0 ? [{ from: range.from - 1, to: range.from }] : []);
                if (changes.length) view.dispatch({ changes, userEvent: 'delete.backward' });
            } else if (cm.state.overwrite && key.length === 1) {
                cm.overWriteSelection(key);
            } else {
                view.dispatch(view.state.replaceSelection(key === 'Enter' ? '\n' : key), { userEvent: 'input.type', scrollIntoView: true });
            }
        } else {
            record(key, mode);
            const vimKeys: Record<string, string> = { Esc: '<Esc>', Enter: '<CR>', Backspace: '<BS>' };
            const vimKey = key.startsWith('Ctrl+') ? '<C-' + key.slice(5) + '>' : vimKeys[key] ?? key;
            Vim.handleKey(cm, vimKey, 'user');
        }
        flush();
    };
    useImperativeHandle(inputRef, () => tap);
    const { line, column } = positionAt(status.text, status.cursor);
    return <div ref={rootRef} data-recording={status.recording} className="h-full flex flex-col min-h-0"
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
            if (before.mode === 'COMMAND' && event.key === 'Enter' && event.target instanceof HTMLInputElement
                && event.target.value && !supportedEx(event.target.value)) {
                event.preventDefault();
                event.stopPropagation();
                setNotice('コマンドを確認してください');
                record('Enter', before.mode);
                return;
            }
            if (before.mode === 'NORMAL' && event.key === 'Q') { event.preventDefault(); event.stopPropagation(); return; }
            if (event.metaKey || event.altKey) return;
            if (before.mode === 'NORMAL' && event.key === 'Enter' && !event.ctrlKey && !event.nativeEvent.isComposing
                && !(event.target instanceof HTMLInputElement)) {
                event.preventDefault();
                event.stopPropagation();
                tap('Enter');
                return;
            }
            if (event.ctrlKey) {
                const letter = event.key.toLowerCase();
                if (event.shiftKey || !ctrlLetters.includes(letter) || ['INSERT', 'COMMAND', 'SEARCH'].includes(before.mode)) return;
                event.preventDefault();
                event.stopPropagation();
                tap('Ctrl+' + letter);
                return;
            }
            // Multiple cursors after block I/A must leave INSERT in one Vim operation.
            if (event.key === 'Escape' && before.mode === 'INSERT' && (viewRef.current?.state.selection.ranges.length ?? 0) > 1) {
                event.preventDefault();
                event.stopPropagation();
                tap('Esc');
                return;
            }
            if (event.nativeEvent.isComposing || event.key === 'Process' || event.key === 'Dead') { external.current = true; schedule(); return; }
            const key = event.key === 'Escape' ? 'Esc' : event.key;
            if (blockedMacro(key, before)) { event.preventDefault(); event.stopPropagation(); }
            record(key, before.mode);
        }}
        onInputCapture={schedule}
        onPasteCapture={() => { external.current = true; schedule(); }}
        onDropCapture={() => { external.current = true; schedule(); }}
        onCompositionStart={() => { external.current = true; schedule(); }}
        onCompositionEnd={() => { external.current = true; schedule(); }}>
        <div className="dojo-edit-area flex-1 min-h-0 overflow-auto">
            <CodeMirror value={lesson.initialState.text} height="100%" theme={vscodeDark} extensions={extensions}
                editable={!disabled} readOnly={disabled} autoFocus={!disabled && !inputRef} onUpdate={schedule}
                onCreateEditor={view => {
                    viewRef.current = view;
                    Vim.resetVimGlobalState_();
                    Vim.setOption('pcre', false);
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
            {status.recording && <>
                <span className="dojo-recording" role="status">● REC @{status.recording}</span>
                {recordedKeys && <span className="dojo-recorded-keys" dir="rtl" title={recordedKeys}>
                    <bdi dir="ltr">{recordedKeys}</bdi>
                </span>}
            </>}
            {notice && <span role="status" className="dojo-macro-notice">{notice}</span>}
            {!status.recording && pendingKeys && status.mode !== 'SEARCH' && status.mode !== 'COMMAND' && <span className="dojo-status-pending" aria-label={`入力待ち ${pendingKeys}`}>{pendingKeys}…</span>}
            <span className="dojo-status-position" aria-label={`${line}行 ${column}列`}>{line}:{column}</span>
            {keystrokes !== undefined && <span>{keystrokes} 打鍵</span>}
        </div>
        {touchKeys && <TouchPad lesson={lesson} mode={status.mode} disabled={disabled} onKey={tap} />}
    </div>;
}
