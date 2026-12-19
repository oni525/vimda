import { type FC, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Images, X } from 'lucide-react';
import { ChapterDiagram } from './ChapterDiagram';

interface CheatSheetModalProps {
    isOpen: boolean;
    onClose: () => void;
}

interface Command {
    key: string;
    desc: string;
    chapter?: number;
    highlight?: string[];
}

function diagramFor(command: Command) {
    if (!command.chapter) return;
    return { key: command.key, chapter: command.chapter, highlight: command.highlight ?? command.key.split(' / ') };
}

type Diagram = NonNullable<ReturnType<typeof diagramFor>>;

export const CheatSheetModal: FC<CheatSheetModalProps> = ({ isOpen, onClose }) => {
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
        if (isOpen) dialogRef.current?.showModal();
    }, [isOpen]);

    if (!isOpen) return null;

    const commandSections: { title: string; commands: Command[] }[] = [
        {
            title: "カーソル移動",
            commands: [
                { key: "h", desc: "左に移動" },
                { key: "j", desc: "下に移動" },
                { key: "k", desc: "上に移動" },
                { key: "+", desc: "次の行の空白を除いた先頭へ" },
                { key: "l", desc: "右に移動" },
                { key: "w", chapter: 4, desc: "次の単語の先頭へ" },
                { key: "b", chapter: 4, desc: "前の単語の先頭へ" },
                { key: "e", chapter: 4, desc: "単語の末尾へ" },
                { key: "0", desc: "行の先頭へ" },
                { key: "^", desc: "行の最初の空白でない文字へ" },
                { key: "$", desc: "行の末尾へ" },
                { key: "gg", desc: "ファイルの先頭へ" },
                { key: "G", desc: "ファイルの末尾へ" },
                { key: "{数字}j", desc: "指定した行数だけ下へ移動（3j で3行下へ）" },
                { key: "f{文字}", desc: "行内の指定文字へ。;で次へ" },
                { key: "{数字}f{文字}", desc: "右にある指定の文字を数えて移動（3f, で3つ目のカンマへ）" },
                { key: "t{文字}", desc: "行内の指定文字の手前へ" },
                { key: "%", desc: "対応する括弧へ移動" },
                { key: "*", desc: "カーソル下の単語を前方検索" },
                { key: "/語句 → Enter", desc: "語句を検索。nで次、Nで反対へ" },
            ]
        },
        {
            title: "編集・削除",
            commands: [
                { key: "i", chapter: 5, desc: "インサートモードに入る (カーソル位置)" },
                { key: "a", chapter: 5, desc: "インサートモードに入る (カーソルの次)" },
                { key: "I / A", chapter: 5, desc: "本文の先頭 / 行末から入力" },
                { key: "o / O", chapter: 5, desc: "下 / 上に行を作って入力" },
                { key: "x", desc: "カーソル位置の1文字を削除" },
                { key: "{数字}x", desc: "指定した文字数を削除" },
                { key: "r{文字}", desc: "1文字を置き換える" },
                { key: "{数字}r{文字}", desc: "指定した文字数を同じ文字で置き換える（3r- で ---）" },
                { key: "s", desc: "1文字消して入力を始める" },
                { key: "{数字}s", desc: "指定した文字数を消して入力を始める" },
                { key: "dd", desc: "1行削除" },
                { key: "{数字}dd", desc: "今の行から指定した行数を削除" },
                { key: "dw", chapter: 7, desc: "次の単語の先頭まで削除" },
                { key: "ce", desc: "単語の末尾まで書き換える" },
                { key: "cw", desc: "単語の中では、今の位置から単語の末尾まで書き換える" },
                { key: "ct,", desc: "次のカンマの直前まで書き換える" },
                { key: "cc", desc: "一行を書き換える" },
                { key: "ciw", chapter: 8, highlight: ["iw"], desc: "単語全体を書き換える" },
                { key: "daw", chapter: 8, highlight: ["aw"], desc: "単語と隣接する空白を削除" },
                { key: 'ci" / ci( / ci[', chapter: 8, highlight: ["i\"","i(","i["], desc: "引用符 / 丸括弧 / 角括弧の中を書き換える" },
                { key: "d%", desc: "対応する括弧まで、括弧ごと削除" },
                { key: "D", desc: "カーソルから行末まで削除" },
                { key: "u", desc: "取り消し (Undo)" },
                { key: "<C-r>", desc: "やり直し (Redo)" },
                { key: ".", desc: "直前の変更を繰り返す" },
                { key: "J", desc: "次の行とつなぐ" },
            ]
        },
        {
            title: "コピーと貼り付け",
            commands: [
                { key: "yy", desc: "1行コピー (ヤンク)" },
                { key: "yiw", chapter: 8, highlight: ["iw"], desc: "単語の途中からでも、その単語全体をコピー" },
                { key: "yw", desc: "今の位置から次の単語の直前までコピー" },
                { key: "ddp", desc: "行を切り取り、下の行と入れ替える" },
                { key: "p", desc: "文字は後ろ、行は下に貼り付け" },
                { key: "P", desc: "文字は前、行は上に貼り付け" },
            ]
        },
        {
            title: "モード変更",
            commands: [
                { key: "<Esc>", chapter: 1, highlight: ["Esc"], desc: "ノーマルモードに戻る" },
                { key: "v", chapter: 6, desc: "ビジュアルモードに入る" },
                { key: "V", desc: "行単位のビジュアルモード" },
                { key: "d / c / y", desc: "選択範囲を削除 / 変更 / コピー" },
                { key: "> / <", desc: "選択した行を字下げ / 戻す" },
            ]
        }
    ];

    return (
        <dialog ref={dialogRef} aria-labelledby="dictionary-title"
            onScroll={dismiss}
            onCancel={(event) => { event.preventDefault(); if (preview) dismiss(); else close(); }}
            onClick={event => { if (event.target === event.currentTarget) close(); }} className="dojo-dialog dojo-dictionary">
            <header className="dojo-dialog-header">
                <h2 id="dictionary-title">コマンド辞書</h2>
                <button type="button" autoFocus onClick={close} className="dojo-button dojo-button-quiet"><X size={16} aria-hidden="true" />閉じる</button>
            </header>
            <div className="dojo-dialog-content dojo-dictionary-content">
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
