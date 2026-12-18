import type { ReactNode } from 'react';
import { VimInstruction } from './VimKey';

export function VimmySpeech({ cue, children, actions }: { cue?: string | number; children: ReactNode; actions?: ReactNode }) {
    return <div className="dojo-guide">
        <img src="/guide-dog.png" className="dojo-guide-dog" alt="" width="56" height="56" />
        <div className="dojo-guide-dialogue">
            <div className="dojo-guide-bubble">
                <div className="dojo-guide-heading">
                    <span className="dojo-guide-name dojo-mono">Vimmy</span>
                    {actions}
                </div>
                <div role="status" aria-atomic="true">
                    <p className="dojo-guide-message" key={cue}>
                        {typeof children === 'string' ? <VimInstruction text={children} /> : children}
                    </p>
                </div>
            </div>
        </div>
    </div>;
}
