import { useId } from 'react';
import type { Checkpoint } from '../types';

export function GoalBuffer({ text, point }: { text: string; point: Checkpoint }) {
    const headingId = useId();
    const lines = [];
    let start = 0;
    for (const line of text.split('\n')) {
        const characters = [];
        let end = start;
        for (const char of line) {
            characters.push({ char, index: end });
            end += char.length;
        }
        lines.push({ start, end, characters });
        start = end + 1;
    }

    return <section aria-labelledby={headingId} className="dojo-pane dojo-goal-pane">
        <h2 id={headingId} className="dojo-pane-heading">目標</h2>
        <div className="dojo-goal-buffer dojo-mono" aria-label="目標のテキスト">
            {lines.map(({ start, end, characters }, row) =>
                <div className="dojo-goal-line" key={start}>
                    <span aria-hidden="true" className="dojo-line-number">{row + 1}</span>
                    <span className="dojo-goal-line-text">
                        {characters.map(({ char, index }) => {
                            const selected = point.selection && index < point.selection.to && index + char.length > point.selection.from;
                            return <span key={index} className={point.cursor === index ? 'dojo-goal-cursor' : selected ? 'dojo-goal-selection' : undefined}>{char}</span>;
                        })}
                        {point.cursor === end && <span aria-hidden="true" className="dojo-goal-cursor">&nbsp;</span>}
                    </span>
                </div>
            )}
        </div>
    </section>;
}
