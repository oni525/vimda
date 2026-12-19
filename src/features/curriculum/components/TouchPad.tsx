import { useLayoutEffect, useRef, useState } from 'react';
import { ArrowBigUp, Keyboard, X } from 'lucide-react';
import { useKeyboardLayout } from '../../settings/useKeyboardLayout';
import { keyEnabled, letterRows, symbolRows, touchLayout } from '../touchKeys';
import type { Lesson, Mode } from '../types';

interface Props {
    lesson: Lesson;
    mode: Mode;
    disabled: boolean;
    onKey: (key: string) => void;
}

export function TouchPad({ lesson, mode, disabled, onKey }: Props) {
    const [expanded, setExpanded] = useState(false);
    const panel = useRef<HTMLDivElement>(null);
    const [layout, select] = useKeyboardLayout();
    const [symbols, setSymbols] = useState(false);
    const [shift, setShift] = useState(false);
    const { main, compact } = touchLayout(lesson, mode);
    const rows = symbols ? symbolRows : letterRows[layout];
    useLayoutEffect(() => {
        if (expanded) panel.current?.scrollIntoView({ block: 'nearest' });
    }, [expanded]);

    const button = (key: string) => <button type="button" key={key} disabled={disabled || !keyEnabled(key, mode)}
        className="dojo-mono" data-key={key} onClick={() => {
            setShift(false);
            onKey(key);
        }}>
        {key === ' ' ? 'Space' : key}
    </button>;
    if (!expanded) return <div className="dojo-touch-pad" data-full={!compact} role="group" aria-label="操作キー"
        onMouseDown={event => event.preventDefault()}>
        {main.map(button)}
        <button type="button" className="dojo-more-keys" aria-label="キーボードを開く"
            disabled={disabled} onClick={() => { setSymbols(false); setShift(false); setExpanded(true); }}>
            <Keyboard size={21} aria-hidden="true" />
        </button>
        {button('Esc')}
    </div>;
    return <div ref={panel} className="dojo-keyboard" role="group" aria-label="キーボード"
        onMouseDown={event => event.preventDefault()}>
        <div className="dojo-layout-options" role="group" aria-label="キー配列">
            {(['abc', 'qwerty'] as const).map(value => <button type="button" key={value}
                aria-pressed={!symbols && layout === value} onClick={() => {
                    select(value); setSymbols(false); setShift(false);
                }}>{value === 'abc' ? 'ABC順' : 'QWERTY'}</button>)}
            <button type="button" aria-pressed={symbols} onClick={() => setSymbols(true)}>数字・記号</button>
            <button type="button" aria-label="キーボードを閉じる" onClick={() => setExpanded(false)}><X size={19} /></button>
        </div>
        <div className="dojo-key-rows" data-layout={symbols ? 'symbols' : layout}>
            {rows.map((row, index) => <div key={row}>
                {!symbols && index === rows.length - 1 && <button type="button" aria-label="Shift"
                    aria-pressed={shift} onClick={() => setShift(!shift)}><ArrowBigUp size={21} /></button>}
                {[...row].map(key => button(!symbols && shift ? key.toUpperCase() : key))}
            </div>)}
        </div>
        <div className="dojo-special-keys">
            {['Esc', 'Ctrl+r', ' ', 'Backspace', 'Enter'].map(button)}
        </div>
    </div>;
}
