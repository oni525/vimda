import { createContext, type ReactNode, useContext } from 'react';
import { ArrowRight } from 'lucide-react';
import { ModeDiagram } from './ModeDiagram';
const Highlight = createContext<readonly string[]>([]);

function Row({ keys, label, children }: { keys: string; label: string; children: ReactNode }) {
    const highlighted = useContext(Highlight).includes(keys);
    return <div className="dojo-diagram-row" data-highlight={highlighted || undefined}>
        <kbd>{keys}</kbd><span>{label}</span><samp>{children}</samp>
    </div>;
}

function Motion() {
    return <>
        <Row keys="w" label="次の単語の先頭"><mark>r</mark>ed blue <ArrowRight />red <mark>b</mark>lue</Row>
        <Row keys="b" label="前の単語の先頭">red <mark>b</mark>lue <ArrowRight /><mark>r</mark>ed blue</Row>
        <Row keys="e" label="単語の末尾"><mark>r</mark>ed blue <ArrowRight />re<mark>d</mark> blue</Row>
    </>;
}

function Insertion() {
    return <>
        <Row keys="i" label="カーソルの前">c<em/><mark>a</mark>t</Row>
        <Row keys="a" label="カーソルの後ろ">c<mark>a</mark><em/>t</Row>
        <Row keys="I" label="本文の先頭"><em/>c<mark>a</mark>t</Row>
        <Row keys="A" label="行末">c<mark>a</mark>t<em/></Row>
        <Row keys="o" label="下に行を追加">c<mark>a</mark>t<br/><em/></Row>
        <Row keys="O" label="上に行を追加"><em/><br/>c<mark>a</mark>t</Row>
        <p><mark>a</mark> 現在位置 &emsp; <em/> 入力位置</p>
    </>;
}

function Operator() {
    return <>
        <div className="dojo-equation">
            <span><kbd>d</kbd>削除</span>＋<span><kbd>w</kbd>次の単語まで</span>＝<span data-highlight={useContext(Highlight).includes("dw") || undefined}><kbd>dw</kbd>まとめて削除</span>
        </div>
        <div className="dojo-delete-example">
            <samp><mark>red␣</mark>blue</samp><ArrowRight/><samp>blue</samp>
        </div>
        <p>red と後ろの空白が消えます。</p>
    </>;
}

function Objects() {
    return <>
        <Row keys="iw" label="単語だけ"><mark>red</mark>␣blue</Row>
        <Row keys="aw" label="空白も含む"><mark>red␣</mark>blue</Row>
        <Row keys={'i"'} label="引用符の中">"<mark>hello</mark>"</Row>
        <Row keys="i(" label="丸括弧の中">(<mark>a, b</mark>)</Row>
        <Row keys="i[" label="角括弧の中">[<mark>12</mark>]</Row>
        <p>色の付いた部分が対象です。␣ は空白です。</p>
    </>;
}

const diagrams: Partial<Record<number, () => ReactNode>> = {
    1: () => <ModeDiagram visual={false} />,
    4: Motion, 5: Insertion,
    6: () => <ModeDiagram visual />,
    7: Operator, 8: Objects,
};

export function ChapterDiagram({ chapterId, children, highlight = [] }: { chapterId: number; children?: ReactNode; highlight?: readonly string[] }) {
    const Diagram = diagrams[chapterId];
    if (!Diagram) return children;
    return <Highlight.Provider value={highlight}>
        <div className="dojo-diagram" data-mode-key={highlight[0]}><Diagram /></div>
    </Highlight.Provider>;
}
