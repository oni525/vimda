import { findCommands, type Command } from '../dictionary';
import { type FC, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Images, X } from 'lucide-react';
import { ChapterDiagram } from './ChapterDiagram';

interface CheatSheetModalProps {
    startAdvanced: boolean;
    onClose: () => void;
}

function diagramFor(command: Command) {
    if (!command.chapter) return;
    return { key: command.key, chapter: command.chapter, highlight: command.highlight ?? command.key.split(' / ') };
}

type Diagram = NonNullable<ReturnType<typeof diagramFor>>;

export const CheatSheetModal: FC<CheatSheetModalProps> = ({ onClose, startAdvanced }) => {
    const [upper, setUpper] = useState(startAdvanced);
    const [query, setQuery] = useState('');
    const [selected, setSelected] = useState<Diagram>();
    const [preview, setPreview] = useState<{ diagram: Diagram; row: DOMRect }>();
    const popover = useRef<HTMLElement>(null);
    useLayoutEffect(() => {
        const box = popover.current;
        if (!preview || !box) return;
        const { row } = preview;
        const { width, height } = box.getBoundingClientRect();
        const right = row.right + 8;
        const left = row.left - width - 8;
        const beside = right + width <= window.innerWidth - 8 || left >= 8;
        const x = right + width <= window.innerWidth - 8 ? right : left >= 8 ? left : (window.innerWidth - width) / 2;
        const y = beside ? row.top + (row.height - height) / 2 :
            row.top > window.innerHeight - row.bottom ? row.top - height - 8 : row.bottom + 8;
        box.style.left = x + 'px';
        box.style.top = Math.max(8, Math.min(y, window.innerHeight - height - 8)) + 'px';
    }, [preview]);
    const dismiss = () => setPreview(undefined);
    const close = () => { dismiss(); onClose(); };
    const diagram = useRef<HTMLDialogElement>(null);
    useEffect(() => {
        if (selected) diagram.current?.showModal();
    }, [selected]);
    const dialogRef = useRef<HTMLDialogElement>(null);
    useEffect(() => {
        dialogRef.current?.showModal();
    }, []);
    const term = query.trim();
    const commandSections = findCommands(term, upper);

    return (
        <dialog ref={dialogRef} aria-labelledby="dictionary-title"
            onScroll={dismiss}
            onCancel={(event) => { event.preventDefault(); if (preview) dismiss(); else close(); }}
            onClick={event => { if (event.target === event.currentTarget) close(); }} className="dojo-dialog dojo-dictionary">
            <header className="dojo-dialog-header">
                <h2 id="dictionary-title">コマンド辞書</h2>
                <button type="button" autoFocus onClick={close} className="dojo-button dojo-button-quiet"><X size={16} aria-hidden="true" />閉じる</button>
            </header>
            <div className="dojo-dictionary-tools">
                <div className="dojo-layout-options" role="group" aria-label="辞書の範囲">
                    {['初級・中級', '上級'].map((label, index) => <button type="button" key={label}
                        aria-pressed={!term && upper === Boolean(index)} onClick={() => {
                            dismiss(); setQuery(''); setUpper(Boolean(index));
                        }}>{label}</button>)}
                </div>
                <input type="search" aria-label="全コマンドを検索" placeholder="全コマンドを検索" value={query}
                    onChange={event => { dismiss(); setQuery(event.target.value); }}/>
            </div>
            <div className="dojo-dialog-content dojo-dictionary-content">
                {!commandSections.length && <p>該当するコマンドはありません。</p>}
                {commandSections.map(section => <section key={section.title}>
                    <h3>{section.title}</h3>
                    <dl>
                        {section.commands.map(command => <div key={command.key}
                            onPointerLeave={dismiss}
                            onPointerEnter={event => {
                                const diagram = diagramFor(command);
                                if (!diagram || selected || event.pointerType !== 'mouse') return;
                                setPreview({ diagram, row: event.currentTarget.getBoundingClientRect() });
                            }}>
                            <dt><kbd className="dojo-mono">{command.key}</kbd></dt>
                            <dd>{command.desc}
                                {command.chapter && <button type="button" className="dojo-diagram-link"
                                    aria-label={`${command.key} の図解`} aria-haspopup="dialog"
                                    onClick={() => { dismiss(); setSelected(diagramFor(command)); }}>
                                    <Images size={15} aria-hidden="true" />
                                </button>}
                            </dd>
                        </div>)}
                    </dl>
                </section>)}
            </div>
            {preview && <aside key={preview.diagram.key} ref={popover} className="dojo-diagram-preview" aria-hidden="true">
                <h3>{preview.diagram.key} の図解</h3>
                <ChapterDiagram chapterId={preview.diagram.chapter} highlight={preview.diagram.highlight} />
            </aside>}
            {selected && <dialog className="dojo-dialog dojo-library" ref={diagram} aria-labelledby="diagram-title"
                onCancel={event => event.stopPropagation()} onClose={() => setSelected(undefined)}
                onClick={event => { if (event.target === event.currentTarget) diagram.current?.close(); }}>
                <header className="dojo-dialog-header">
                    <h3 id="diagram-title">{selected.key} の図解</h3>
                    <button type="button" className="dojo-button dojo-button-quiet" onClick={() => diagram.current?.close()}>戻る</button>
                </header>
                <div className="dojo-library-content">
                    <ChapterDiagram chapterId={selected.chapter} highlight={selected.highlight} />
                </div>
            </dialog>}
        </dialog>
    );
};
