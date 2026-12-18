import { soundEngine } from '../../shared/audio/sound';
import { useCallback, useLayoutEffect, useRef, useState } from 'react';
import { Check } from 'lucide-react';
import { GoalBuffer } from '../curriculum/components/GoalBuffer';
import { VimmySpeech } from '../../shared/ui/VimmySpeech';
import { VimInstruction, VimKey } from '../../shared/ui/VimKey';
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
        title: 'カーソルを目標へ動かそう',
        goal: 'カーソルを blue の先頭へ',
        text: 'red blue',
        cursor: 4,
        frames: comparisons[1].routes[1].frames,
        prompts: [<>目標では <code>b</code> に印が付いているね。<VimKey value="w" /> を押して、エディタのカーソルを次の単語の先頭まで動かそう。</>],
        hints: ['緑の四角が今のカーソル。`w` を1回押すと、目標の印と同じ位置に移るよ。'],
        success: 'カーソルが目標の位置に着いたよ。`Enter` で次に進もう。',
        next: '文字を直す練習へ',
    },
    {
        title: '目標と同じ文字に直そう',
        goal: 'ct を cat にして、Normal に戻る',
        text: 'cat',
        frames: insertFrames,
        prompts: [
            <>目標は <code>cat</code>。エディタの <code>ct</code> に一文字足そう。まず <VimKey value="i" /> を押して、文字を入力できるモードに切り替えてね。</>,
            <>下の表示が <code>INSERT</code> に変わったね。<VimKey value="a" /> を入力して、目標と同じ文字にしよう。</>,
            <>文字はそろったよ。Normal に戻るとクリアになるから、<VimKey value="Esc" /> を押してね。</>,
        ],
        hints: [
            'Normal ではキーが編集の指示になるよ。`i` を押すと、カーソルの手前から文字を入力できるよ。',
            '今なら `a` を押すと、c と t の間に a が入るよ。',
            '`Esc` を押すと、下の表示が INSERT から NORMAL に戻るよ。',
        ],
        success: '文字がそろって Normal に戻れたね。本編でも、クリアすると結果はエディタの下に表示されるよ。',
        next: '打鍵数の比較へ',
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

    return <main className="dojo-intro">
        <header className="dojo-intro-header">
            <span className="dojo-stage-context">遊び方 · {step + 1}/{practices.length + 2}</span>
            <button type="button" className="dojo-button dojo-button-quiet" onClick={onComplete}>導入をスキップ</button>
        </header>
        <h1 ref={heading} tabIndex={-1}>{welcome ? 'Vim打の遊び方' : practice?.title ?? '同じゴールを、少ない打鍵で'}</h1>

        <VimmySpeech cue={`${step}-${tick}`}>
            {welcome ? 'やあ、Vimmyだよ。ここではキーボードだけでカーソルを動かしたり文字を直したりして、目標どおりの形にするよ。まずは小さな練習を一緒にやってみよう。' :
                cleared ? practice.success :
                practice ? practice.prompts[tick] : '本編ではまず、操作を覚えながら目標どおりに直してみよう。後半の Golf では、少ない打鍵数で解くことにも挑戦できるよ。'}
        </VimmySpeech>

        {welcome ? <>
            <div className="dojo-intro-rules">
                <p><strong>目標を確認する</strong>文章を直したり、カーソルを指定の位置へ動かしたりします。</p>
                <p><strong>キーボードで操作する</strong>迷ったら「ヒント」、最初から試すなら「やり直す」を使えます。</p>
                <p><strong>条件を満たす</strong>クリアが表示されたら、<kbd>Enter</kbd> で次のステージへ進めます。</p>
            </div>
            <button ref={nextButton} type="button" className="dojo-button dojo-button-primary dojo-intro-next" aria-keyshortcuts="Enter" onClick={advance}>練習問題へ<kbd aria-hidden="true">Enter</kbd></button>
        </> : practice && frame ? <>
            <p className="dojo-intro-objective">{practice.goal}</p>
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
            <div className="dojo-intro-controls">
                {cleared ? <>
                    <p role="status" className="dojo-intro-success"><Check size={16} aria-hidden="true" />クリア</p>
                    <button ref={nextButton} type="button" className="dojo-button dojo-button-primary" aria-keyshortcuts="Enter" onClick={advance}>{practice.next}<kbd aria-hidden="true">Enter</kbd></button>
                </> : <>
                    <div className="dojo-actions">
                        <button type="button" className="dojo-button" aria-expanded={hintOpen} aria-controls="intro-hint" onClick={() => { soundEngine.play(hintOpen ? 'toggle' : 'hint'); setHintOpen(!hintOpen); }}>ヒント</button>
                        <button type="button" className="dojo-button dojo-button-quiet" onClick={() => { soundEngine.play('retry'); setTick(0); setHintOpen(false); }}>やり直す</button>
                    </div>
                    <button type="button" className="dojo-button" onClick={playKey}><kbd>{key}</kbd> を押す</button>
                </>}
            </div>
            <p id="intro-hint" hidden={!hintOpen || cleared} className="dojo-hint" role="status"><VimInstruction text={practice.hints[tick] ?? ''} /></p>
        </> : <>
            <KeyComparison />
            <button ref={nextButton} type="button" className="dojo-button dojo-button-primary dojo-intro-next" aria-keyshortcuts="Enter" onClick={onComplete}>本編を始める<kbd aria-hidden="true">Enter</kbd></button>
        </>}
    </main>;
}
