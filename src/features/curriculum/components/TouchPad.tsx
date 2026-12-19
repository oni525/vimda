import { useState } from 'react';
import { touchLayout } from '../touchKeys';
import type { Lesson, Mode } from '../types';

interface Props {
    lesson: Lesson;
    mode: Mode;
    disabled: boolean;
    onKey: (key: string) => void;
}

export function TouchPad({ lesson, mode, disabled, onKey }: Props) {
    const [expanded, setExpanded] = useState(false);
    const { main, extra } = touchLayout(lesson, mode);
    const button = (key: string) => <button type="button" key={key} disabled={disabled}
        className="dojo-mono" data-key={key} onClick={() => { setExpanded(false); onKey(key); }}>
        {key === ' ' ? 'Space' : key}
    </button>;
    return <div className="dojo-touch-pad" data-full={extra.length > 0} role="group" aria-label="操作キー"
        onMouseDown={event => event.preventDefault()}>
        {main.map(button)}
        {extra.length > 0 && <button type="button" className="dojo-more-keys" aria-label="その他のキー"
            disabled={disabled} aria-expanded={expanded} onClick={() => setExpanded(!expanded)}>{expanded ? '閉じる' : '…'}</button>}
        {button('Esc')}
        {expanded && <div className="dojo-extra-keys">{extra.map(button)}</div>}
    </div>;
}
