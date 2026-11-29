import type { ReactNode } from 'react';
import { VimInstruction } from './VimKey';

export function VimmySpeech({ cue, children, explanation }: { cue?: string | number; children: ReactNode; explanation?: string }) {
    return <div className="dojo-guide">
        <img src="/vimmy.png" alt="" width="56" height="56" />
        <div className="dojo-guide-dialogue" role="status">
            <div className="dojo-guide-bubble" key={cue}>
                <span className="dojo-guide-name dojo-mono">Vimmy</span>
                <p>{typeof children === 'string' ? <VimInstruction text={children} /> : children}</p>
                {explanation && <details className="dojo-guide-explanation">
                    <summary onMouseDown={event => event.preventDefault()}>なぜこの順番？</summary>
                    <p><VimInstruction text={explanation} /></p>
                </details>}
            </div>
        </div>
    </div>;
}
