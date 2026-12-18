import { useRef } from 'react';
import { Check, ChevronDown, X } from 'lucide-react';
import { VimInstruction, VimKey } from '../../../shared/ui/VimKey';
import type { Attempt } from '../engine';
import { solutionKeys } from '../shortest';
import type { Lesson } from '../types';

interface Props {
    attempt: Attempt;
    lesson: Lesson;
    bestScore?: number;
    beginner: boolean;
    completion?: string;
}

function KeySequence({ keys }: { keys: string[] }) {
    return keys.length ? <ol className="dojo-keys" role="list">
        {keys.map((key, index) => <li key={index}><VimKey value={key} /></li>)}
    </ol> : <p className="dojo-note">記録された打鍵はありません。</p>;
}

function Solution({ title, keys }: { title: string; keys: string[] }) {
    return <section className="dojo-key-sequence">
        <h3>{title}<span className="dojo-mono">{keys.length} 打鍵</span></h3>
        <KeySequence keys={keys} />
    </section>;
}

function resultLabel({ firstClear, externalInput, previousBest, keystrokes }: Attempt) {
    if (firstClear) return '初クリア';
    if (externalInput) return;
    if (previousBest === undefined || keystrokes < previousBest) return '自己ベスト更新';
    if (keystrokes === previousBest) return '自己ベストタイ';
}

export function LevelClearResult({ attempt, lesson, bestScore, beginner, completion }: Props) {
    const dialog = useRef<HTMLDialogElement>(null);
    const { previousBest, keyHistory, keystrokes, externalInput } = attempt;
    if (!attempt.cleared) return previousBest === undefined ? null :
        <span className="dojo-guide-best">自己ベスト {previousBest} 打鍵</span>;

    const { reference, shortest, explanation } = solutionKeys(lesson);
    const difference = keystrokes - reference.length;
    const label = beginner ? undefined : resultLabel(attempt);
    const par = lesson.kind === 'golf' ? lesson.par : undefined;
    const metPar = !externalInput && par !== undefined && keystrokes <= par;

    return <div className="dojo-clear-score">
        <span role="status" className="dojo-clear-title"><Check size={16} aria-hidden="true" />{completion ?? 'クリア'}</span>
        <strong className="dojo-mono">{keystrokes} 打鍵</strong>
        {(!beginner || previousBest !== undefined) && <span className="dojo-score-detail">ベスト {bestScore ?? '—'}</span>}
        {par !== undefined && <span className="dojo-score-detail">目安 {par}</span>}
        <button type="button" className="dojo-compare" aria-haspopup="dialog" aria-label="手順比較"
            onMouseDown={event => event.preventDefault()} onClick={() => dialog.current?.showModal()}>
            <span className="dojo-compare-long">手順</span>比較
        </button>
        <dialog ref={dialog} aria-labelledby="comparison-title" className="dojo-dialog dojo-comparison-dialog"
            onClick={event => { if (event.target === event.currentTarget) event.currentTarget.close(); }}>
            <header className="dojo-dialog-header">
                <h2 id="comparison-title">手順比較</h2>
                <button type="button" className="dojo-button dojo-button-quiet" onClick={() => dialog.current?.close()}>
                    <X size={16} aria-hidden="true" />閉じる
                </button>
            </header>
            <div className="dojo-dialog-content">
                <div className="dojo-compare-summary">
                    {label && <strong>{label}</strong>}
                    <span>自己ベスト {bestScore ?? '—'} 打鍵</span>
                    {par !== undefined && <span>目安 {par} 打鍵</span>}
                    {metPar && <strong>目安の打鍵数を達成</strong>}
                </div>
                <div className="dojo-key-comparison">
                    <Solution title="あなたの解答" keys={keyHistory} />
                    <Solution title={explanation ? '参考解答' : '参考解答・最短手順'} keys={reference} />
                </div>
                <p className="dojo-note">{externalInput ? '貼り付け・IME入力を使用したため、ベスト記録の更新対象外です。' :
                    difference === 0 ? '参考解答と同じ打鍵数です。' :
                    `参考解答より ${Math.abs(difference)} 打鍵${difference < 0 ? '少ない' : '多い'}です。`}</p>
                {explanation && <details className="dojo-shortest">
                    <summary>
                        <ChevronDown size={16} aria-hidden="true" />最短手順
                        <span className="dojo-mono">{shortest.length} 打鍵</span>
                    </summary>
                    <KeySequence keys={shortest} />
                    <p><VimInstruction text={explanation} /></p>
                </details>}
                <p className="dojo-note dojo-shortest-scope">
                    最短手順は、掲載中の解答で最も打鍵数が少ない手順です。
                    {!externalInput && keystrokes < shortest.length && <strong> 今回の解答はさらに {shortest.length - keystrokes} 打鍵短いです！</strong>}
                </p>
            </div>
        </dialog>
    </div>;
}
