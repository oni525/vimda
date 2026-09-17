import { type FC, useMemo, useState, useRef, useEffect } from 'react';
import CodeMirror from '@uiw/react-codemirror';
import { cpp } from '@codemirror/lang-cpp';
import { vscodeDark } from '../../../../src/shared/editor/vscode-dark';
import { vim, getCM } from '@replit/codemirror-vim';
import { EditorView, Decoration, ViewPlugin, type DecorationSet, type ViewUpdate } from '@codemirror/view';
import { RangeSetBuilder } from '@codemirror/state';
import { clsx } from 'clsx';

interface EditorAreaProps {
    disabled: boolean;
    initialContent: string;
    targetText: string;
    onCodeChange: (value: string) => void;
    onKeystroke: (key: string) => void;
}

export const EditorArea: FC<EditorAreaProps> = ({ disabled, initialContent, targetText, onCodeChange, onKeystroke }) => {
    const viewRef = useRef<EditorView | null>(null);
    useEffect(() => {
        if (!disabled) viewRef.current?.focus();
    }, [disabled]);
    const [vimMode, setVimMode] = useState<string>('NORMAL');
    const [vimCommand, setVimCommand] = useState<string>('');
    const vimCommandRef = useRef('');
    const isVimInitialized = useRef(false);
    const vimModeRef = useRef('NORMAL');

    const mismatchExtension = useMemo(() => {
        return ViewPlugin.fromClass(class {
            decorations: DecorationSet;
            constructor(view: EditorView) {
                this.decorations = this.computeDecorations(view);
            }
            update(update: ViewUpdate) {
                if (update.docChanged || update.viewportChanged) {
                    this.decorations = this.computeDecorations(update.view);
                }
            }
            computeDecorations(view: EditorView) {
                const builder = new RangeSetBuilder<Decoration>();
                const doc = view.state.doc;
                const targetLines = targetText.split('\n');

                for (let i = 1; i <= doc.lines; i++) {
                    const line = doc.line(i);
                    const lineContent = line.text;
                    const targetLine = targetLines[i - 1];

                    if (targetLine === undefined || lineContent !== targetLine) {
                        builder.add(line.from, line.from, Decoration.line({
                            attributes: { class: "bg-red-500/10" }
                        }));
                    }
                }
                return builder.finish();
            }
        }, {
            decorations: v => v.decorations
        });
    }, [targetText]);

    const preventMouseCursor = useMemo(() => {
        return EditorView.domEventHandlers({
            mousedown: (event, view) => {
                event.preventDefault();
                view.contentDOM.focus();
                return true;
            }
        });
    }, []);

    const extensions = useMemo(() => [cpp(), vim(), mismatchExtension, preventMouseCursor], [mismatchExtension, preventMouseCursor]);

    return (
        <div
            className="h-full w-full bg-[#21252b]"
            onKeyDownCapture={(e) => {
                if (disabled) { e.preventDefault(); e.stopPropagation(); return; }
                const mode = vimModeRef.current;

                // Block keys that open the built-in CodeMirror dialog in normal/visual mode
                if (mode.includes('NORMAL') || mode.includes('VISUAL')) {
                    if ([':', 'q', 'Q', '/'].includes(e.key)) {
                        e.stopPropagation();
                        e.preventDefault();
                        return;
                    }
                }

                if (e.key === 'Escape') {
                    vimCommandRef.current = '';
                    setVimCommand('');
                } else if (e.key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey) {
                    // Accumulate valid characters when in normal or visual mode
                    if (mode.includes('NORMAL') || mode.includes('VISUAL')) {
                        vimCommandRef.current += e.key;
                        setVimCommand(vimCommandRef.current);
                    }
                }

                if (!['Shift', 'Control', 'Alt', 'Meta', 'CapsLock'].includes(e.key)) {
                    onKeystroke(e.key);
                }
            }}
        >
            {/* No Headers, just code */}
            <div className="h-full overflow-hidden font-mono text-sm bg-[#21252b] relative flex flex-col">
                <div className="flex-1 overflow-auto">
                    <CodeMirror
                        autoFocus={!disabled}
                        editable={!disabled}
                        value={initialContent}
                        height="100%"
                        theme={vscodeDark}
                        extensions={extensions}
                        onChange={onCodeChange}
                        onCreateEditor={(view) => {
                            viewRef.current = view;
                            const cm = getCM(view);
                            if (cm && !isVimInitialized.current) {
                                isVimInitialized.current = true;
                                cm.on('vim-mode-change', (e: { mode: string; subMode?: string }) => {
                                    let modeStr = e.mode.toUpperCase();
                                    if (e.subMode) {
                                        modeStr += ` ${e.subMode.toUpperCase()}`;
                                    }
                                    setVimMode(modeStr);
                                    vimModeRef.current = modeStr;
                                    vimCommandRef.current = '';
                                    setVimCommand('');
                                });
                                cm.on('vim-command-done', () => {
                                    vimCommandRef.current = '';
                                    setVimCommand('');
                                });
                            }
                        }}
                        className="h-full text-base"
                        basicSetup={{
                            lineNumbers: true,
                            highlightActiveLine: true,
                            bracketMatching: true,
                            indentOnInput: true,
                            foldGutter: false,
                        }}
                    />
                </div>

                {/* Vim Status Bar */}
                <div className="w-full h-8 bg-[#21252b] border-t border-[#181a1f] flex items-center px-4 font-bold text-xs tracking-wider z-10 select-none shrink-0">
                    <span className={clsx(
                        "mr-4",
                        vimMode.includes('INSERT') ? "text-[#98c379]" :
                            vimMode.includes('VISUAL') ? "text-[#c678dd]" :
                                "text-[#61afef]"
                    )}>
                        -- {vimMode} --
                    </span>
                    <span className="text-[#abb2bf]">
                        {vimCommand}
                    </span>
                </div>
            </div>
        </div>
    );
};
