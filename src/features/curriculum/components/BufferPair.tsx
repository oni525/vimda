import { useRef, useState, type CSSProperties, type ReactNode } from 'react';

const widthRange = { min: 20, max: 75, step: 5 };
const goalHeightRange = { min: 100, max: 420, step: 24 };
const codeHeightRange = { min: 140, max: 1600, step: 32 };

interface ResizeHandleProps {
    label: string;
    controls: string;
    vertical?: boolean;
    range: { min: number; max: number; step: number };
    value?: number;
    onResize: (value: number) => void;
    measure?: (handle: HTMLDivElement) => number | undefined;
    bottom?: boolean;
}

function ResizeHandle({ label, controls, vertical, range, value, onResize, measure, bottom }: ResizeHandleProps) {
    const drag = useRef<{ pointerId: number; start: number; size: number; scale: number } | null>(null);
    const currentSize = (handle: HTMLDivElement) => value ?? measure?.(handle) ?? range.min;
    const resize = (size: number) => onResize(Math.round(Math.min(range.max, Math.max(range.min, size))));

    return <div className={`dojo-buffer-divider${bottom ? ' dojo-buffer-bottom' : ''}`} role="separator" tabIndex={0}
            aria-label={label} aria-controls={controls} aria-orientation={vertical ? 'vertical' : 'horizontal'}
            aria-valuemin={range.min} aria-valuemax={range.max} aria-valuenow={value ?? range.min}
            aria-valuetext={value === undefined ? '自動' : `${value} ${vertical ? 'パーセント' : 'ピクセル'}`}
            onPointerDown={event => {
                if (event.button !== 0 || drag.current) return;
                event.preventDefault();
                const divider = event.currentTarget;
                const availableWidth = (divider.parentElement?.clientWidth ?? 0) - divider.offsetWidth;
                drag.current = {
                    pointerId: event.pointerId,
                    start: vertical ? event.clientX : event.pageY,
                    size: currentSize(divider),
                    scale: vertical ? 100 / Math.max(1, availableWidth) : 1,
                };
                divider.setPointerCapture(event.pointerId);
            }}
            onPointerMove={event => {
                const active = drag.current;
                if (active?.pointerId !== event.pointerId) return;
                const point = vertical ? event.clientX : event.pageY;
                resize(active.size + (point - active.start) * active.scale);
            }}
            onLostPointerCapture={event => {
                if (drag.current?.pointerId === event.pointerId) drag.current = null;
            }}
            onKeyDown={event => {
                const decrease = vertical ? 'ArrowLeft' : 'ArrowUp';
                const increase = vertical ? 'ArrowRight' : 'ArrowDown';
                if (![decrease, increase, 'Home', 'End'].includes(event.key)) return;
                event.preventDefault();
                if (event.key === 'Home') resize(range.min);
                else if (event.key === 'End') resize(range.max);
                else resize(currentSize(event.currentTarget) + (event.key === increase ? range.step : -range.step));
            }} />;
}

export function BufferPair({ stacked, goal, children }: { stacked: boolean; goal: ReactNode; children: ReactNode }) {
    const [width, setWidth] = useState(40);
    const [goalHeight, setGoalHeight] = useState<number>();
    const [codeHeight, setCodeHeight] = useState<number>();
    const goalPane = useRef<HTMLDivElement>(null);
    const style = {
        '--dojo-goal-share': width / 100,
        '--dojo-goal-height': goalHeight === undefined ? undefined : `${goalHeight}px`,
        '--dojo-code-height': codeHeight === undefined ? undefined : `${codeHeight}px`,
    } as CSSProperties;

    return <div id="lesson-buffers" className="dojo-buffer-pair" data-layout={stacked ? 'stacked' : 'split'} style={style}>
        <div id="lesson-goal-pane" className="dojo-resizable-goal" ref={goalPane}>{goal}</div>
        {stacked
            ? <ResizeHandle key="stacked" label="目標の高さを調整" controls="lesson-goal-pane" range={goalHeightRange}
                value={goalHeight} onResize={setGoalHeight} measure={() => goalPane.current?.offsetHeight} />
            : <ResizeHandle key="split" label="目標とエディタの幅を調整" controls="lesson-goal-pane" range={widthRange}
                value={width} onResize={setWidth} vertical />}
        {children}
        <ResizeHandle bottom label={stacked ? 'エディタの高さを調整' : '目標とエディタの高さを調整'}
            controls={stacked ? 'lesson-editor-buffer' : 'lesson-goal-pane lesson-editor-buffer'} range={codeHeightRange}
            value={codeHeight} onResize={setCodeHeight}
            measure={handle => handle.parentElement?.querySelector<HTMLElement>('#lesson-editor-buffer')?.offsetHeight} />
    </div>;
}
