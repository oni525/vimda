import { soundEngine } from '../../shared/audio/sound';
import { useCallback, useLayoutEffect, useRef, useState } from 'react';
import { Check, Lightbulb } from 'lucide-react';
import { GoalBuffer } from '../curriculum/components/GoalBuffer';
import { VimmySpeech } from '../../shared/ui/VimmySpeech';
import { ComparisonLine, KeyComparison } from './KeyComparison';
import { comparisons, type Frame } from './comparisons';

const insertFrames: Frame[] = [
    { text: 'ct', cursor: 1, key: '', mode: 'NORMAL', changed: [] },
    { text: 'ct', cursor: 1, key: 'i', mode: 'INSERT', changed: [] },
    { text: 'cat', cursor: 2, key: 'a', mode: 'INSERT', changed: [1] },
    { text: 'cat', cursor: 1, key: 'Esc', mode: 'NORMAL', changed: [1] },
];

const practices = [
    {
        title: 'カーソルを動かそう',
        goal: 'blue の先頭に移動する',
        text: 'red blue',
        cursor: 4,
        frames: comparisons[1].routes[1].frames,
        prompts: ['`w` を押して、次の単語に移動しよう。'],
        hints: ['緑の四角がカーソルだよ。`w` を押すと、blue の b に移るよ。'],
        success: '`w` で次の単語の先頭に移動できたね！',
        next: '次の練習へ',
    },
    {
        title: '文字を入れよう',
        goal: 'ct を cat に直す',
        text: 'cat',
        frames: insertFrames,
        prompts: [
            '`i` を押すと、文字を入力できるよ。',
            '次は `a` を押して、cat にしよう。',
            '最後に `Esc` を押して、入力を終えよう。',
        ],
        hints: [
            '`i` を押すと、カーソルのある文字の前に入力できるよ。',
            '今は入力モード（INSERT）だよ。`a` を押すと、c と t の間に入るよ。',
            '`Esc` を押すと、入力モードからノーマルモード（NORMAL）に戻るよ。',
        ],
        success: '`i` で入力を始めて、`Esc` で終える。これが基本だよ！',
        next: 'デモを見る',
    },
];

export function Introduction({ onComplete, blocked }: { onComplete: () => void; blocked: boolean }) {
    const [step, setStep] = useState(0);
    const [tick, setTick] = useState(0);
    const [hintOpen, setHintOpen] = useState(false);
    const heading = useRef<HTMLHeadingElement>(null);
    const nextButton = useRef<HTMLButtonElement>(null);
    const practice = practices[step - 1];
    const frame = practice?.frames[tick];
    const key = practice?.frames[tick + 1]?.key;
    const expectedKey = key === 'Esc' ? 'Escape' : key;
    const cleared = Boolean(practice && !key);
    const canAdvance = !practice || cleared;
    const welcome = step === 0;
    const playKey = useCallback(() => {
        soundEngine.play(tick + 2 === practice.frames.length ? 'levelClear' : 'key');
        setTick(tick + 1);
        setHintOpen(false);
    }, [practice, tick]);

    const retry = () => {
        soundEngine.play('retry');
        setTick(0);
        setHintOpen(false);
        heading.current?.focus({ preventScroll: true });
    };

    const advance = () => {
        soundEngine.play('navigate');
        setStep(step + 1);
        setTick(0);
        setHintOpen(false);
    };

    useLayoutEffect(() => { heading.current?.focus({ preventScroll: true }); }, [step]);
    useLayoutEffect(() => { if (cleared) nextButton.current?.focus({ preventScroll: true }); }, [cleared]);
    useLayoutEffect(() => {
        if (blocked) return;
        const onKeyDown = (event: KeyboardEvent) => {
            if (event.defaultPrevented || event.repeat || event.ctrlKey || event.metaKey || event.altKey || event.isComposing) return;
            if (canAdvance && event.key === 'Enter' && !event.shiftKey) {
                if (event.target instanceof Element && event.target.closest('button, a[href], summary, input, select, textarea')) return;
                event.preventDefault();
                nextButton.current?.click();
                return;
            }
            if (event.key !== expectedKey) {
                if (expectedKey && (event.key.length === 1 || ['Escape', 'Enter', 'Backspace'].includes(event.key))) {
                    soundEngine.play('key');
                }
                return;
            }
            event.preventDefault();
            playKey();
        };
        window.addEventListener('keydown', onKeyDown);
        return () => window.removeEventListener('keydown', onKeyDown);
    }, [blocked, canAdvance, expectedKey, playKey]);

    const actions = practice && (cleared ? <>
        <div className="dojo-clear-score">
            <span role="status" className="dojo-clear-title"><Check size={16} aria-hidden="true" />クリア</span>
            <strong className="dojo-mono">{tick} 打鍵</strong>
        </div>
        <div className="dojo-guide-advance">
            <button type="button" className="dojo-button" onClick={retry}>再挑戦</button>
            <button ref={nextButton} type="button" className="dojo-button dojo-button-primary" aria-keyshortcuts="Enter" onClick={advance}>
                {practice.next}<kbd aria-hidden="true">Enter</kbd>
            </button>
        </div>
    </> : <div className="dojo-guide-controls">
        <button type="button" aria-pressed={hintOpen} onClick={() => {
            soundEngine.play(hintOpen ? 'toggle' : 'hint');
            setHintOpen(!hintOpen);
        }}><Lightbulb size={14} aria-hidden="true" />ヒント</button>
    </div>);

    return <main className={practice ? 'dojo-intro dojo-intro-practice' : 'dojo-intro'}>
        <header className="dojo-intro-header">
            <span className="dojo-stage-context">遊び方 · {step + 1}/{practices.length + 2}</span>
            <button type="button" className="dojo-button dojo-button-quiet" onClick={onComplete}>スキップ</button>
        </header>
        <h1 ref={heading} tabIndex={-1}>{welcome ? 'Vim打の遊び方' : practice?.title ?? '同じ編集、何回キーを押す？'}</h1>

        <VimmySpeech key={step} actions={actions} cue={`${tick}-${hintOpen}`}>
            {welcome ? 'やあ、Vimmyだよ！ まずはキーを押して、カーソルを動かしてみよう。' :
                cleared ? practice.success :
                practice ? (hintOpen ? practice.hints[tick] : practice.prompts[tick]) :
                    'Vimなら `.` で直前の変更を繰り返せるよ。今は覚えなくて大丈夫。後で一緒にやってみよう！'}
        </VimmySpeech>

        {welcome ? (
            <button ref={nextButton} type="button" className="dojo-button dojo-button-primary dojo-intro-next" aria-keyshortcuts="Enter" onClick={advance}>練習を始める<kbd aria-hidden="true">Enter</kbd></button>
        ) : practice && frame ? <>
            <div className="dojo-task-bar">
                <p>{practice.goal}</p>
                <button type="button" className="dojo-button dojo-retry" style={{ visibility: cleared ? 'hidden' : 'visible' }} onClick={retry}>やり直す</button>
            </div>
            <div className="dojo-buffer-pair">
                <GoalBuffer text={practice.text} point={{ label: practice.goal, mode: 'NORMAL', cursor: practice.cursor }} />
                <section className="dojo-pane dojo-editor-pane" aria-label="エディタ">
                    <h2 className="dojo-pane-heading"><span className="dojo-active-dot" aria-hidden="true" />エディタ</h2>
                    <ComparisonLine frame={frame} lineNumber />
                    <div className="dojo-statusline dojo-mono">
                        <span className="dojo-status-mode" data-mode={frame.mode}>{frame.mode}</span>
                        <span className="dojo-status-position">1:{frame.cursor + 1}</span>
                    </div>
                </section>
            </div>
            {!cleared && <button type="button" className="dojo-button dojo-intro-next" onClick={playKey}><kbd>{key}</kbd> を押す</button>}
        </> : <>
            <KeyComparison />
            <button ref={nextButton} type="button" className="dojo-button dojo-button-primary dojo-intro-next" aria-keyshortcuts="Enter" onClick={onComplete}>本編を始める<kbd aria-hidden="true">Enter</kbd></button>
        </>}
    </main>;
}
