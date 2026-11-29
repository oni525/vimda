import { useEffect } from 'react';
import { Check } from 'lucide-react';
import { soundEngine } from '../../../shared/audio/sound';
import { VimmySpeech } from '../../../shared/ui/VimmySpeech';
import { VimKey } from '../../../shared/ui/VimKey';
import { splitKeystrokes } from '../keystrokes';

interface Props {
    isVisible: boolean;
    onNextLevel?: () => void;
    onOpenPractice?: () => void;
    referenceSolution?: string;
    onRetry: () => void;
    successMessage: string;
    keyHistory: string[];
    bestScore?: number;
    previousBest?: number;
    par: number;
    practice: boolean;
    beginner: boolean;
    eligible: boolean;
    resultLabel?: string;
    completionMessage?: string;
}

function BestScore({ value }: { value?: number }) {
    return <div><dt>自己ベスト</dt><dd className="dojo-mono">{value ?? '—'}</dd></div>;
}

function KeySequence({ title, keys }: { title: string; keys: string[] }) {
    return <section className="dojo-key-sequence">
        <h3>{title}<span className="dojo-mono">{keys.length} 打鍵</span></h3>
        {keys.length ? <ol className="dojo-keys" role="list">
            {keys.map((key, index) => <li key={index}><VimKey value={key} /></li>)}
        </ol> : <p className="dojo-note">記録された打鍵はありません。</p>}
    </section>;
}

export function LevelClearResult({
    isVisible, onNextLevel, onOpenPractice, successMessage, onRetry, keyHistory, bestScore, previousBest, par,
    practice, beginner, eligible, resultLabel, completionMessage, referenceSolution,
}: Props) {
    useEffect(() => {
        if (isVisible) soundEngine.play('levelClear');
    }, [isVisible]);

    const keystrokes = keyHistory.length;
    const referenceKeys = isVisible && referenceSolution ? splitKeystrokes(referenceSolution) : undefined;
    const difference = referenceKeys ? keystrokes - referenceKeys.length : 0;

    return <>
        <p role="status" className="sr-only">{isVisible && 'ステージクリア！'}</p>
        {!isVisible && previousBest !== undefined && <section aria-label="自己ベスト" className="dojo-clear-score">
            <dl><BestScore value={previousBest} /></dl>
        </section>}
        {isVisible && <section aria-labelledby="level-clear-title" className="dojo-clear">
            <div className="dojo-clear-row">
                <div className="dojo-clear-score">
                    <h2 id="level-clear-title"><Check size={16} aria-hidden="true" />クリア</h2>
                    <dl>
                        <div><dt>今回の打鍵数</dt><dd><strong className="dojo-mono">{keystrokes}</strong></dd></div>
                        {(!beginner || previousBest !== undefined) && <BestScore value={bestScore} />}
                        {!practice && <div><dt>目安の打鍵数</dt><dd className="dojo-mono">{par}</dd></div>}
                    </dl>
                </div>
                <div className="dojo-actions">
                    <button type="button" className="dojo-button" onClick={onRetry}>再挑戦</button>
                    {onOpenPractice && <button type="button" className={`dojo-button${onNextLevel ? '' : ' dojo-button-primary'}`} onClick={onOpenPractice}>実践へ</button>}
                    {onNextLevel && <button type="button" className="dojo-button dojo-button-primary" aria-keyshortcuts="Enter" onClick={onNextLevel}>次のステージへ<kbd aria-hidden="true">Enter</kbd></button>}
                </div>
            </div>
            <VimmySpeech>{successMessage}</VimmySpeech>
            <details className="dojo-guide-explanation">
                <summary>{referenceKeys ? '打鍵履歴と参考手順を比べる' : '打鍵履歴を見る'}
                    {eligible && referenceKeys && <span className="dojo-key-difference" data-shorter={difference < 0}>
                        {difference === 0 ? '同じ打鍵数' : `参考手順より ${Math.abs(difference)} 打鍵${difference < 0 ? '少ない' : '多い'}`}
                    </span>}
                </summary>
                <div className="dojo-key-comparison">
                    <KeySequence title="今回の打鍵履歴" keys={keyHistory} />
                    {referenceKeys && <KeySequence title="参考手順" keys={referenceKeys} />}
                </div>
            </details>
            {((!beginner && resultLabel) || (!practice && eligible && keystrokes <= par)) && <div className="dojo-clear-feedback">
                {!beginner && resultLabel && <span>{resultLabel}</span>}
                {!practice && eligible && keystrokes <= par && <span>目安の打鍵数を達成</span>}
            </div>}
            {!eligible && <p className="dojo-note">貼り付け・IME入力を使用したため、ベスト記録の更新対象外です。</p>}
            {completionMessage && <p className="dojo-note">{completionMessage}</p>}
        </section>}
    </>;
}
