import { useLayoutEffect, useRef, useState } from 'react';
import { Check, ChevronLeft, Flag, Lightbulb, Sparkles } from 'lucide-react';
import { soundEngine } from '../../shared/audio/sound';
import { VimmySpeech } from '../../shared/ui/VimmySpeech';
import { VimKey } from '../../shared/ui/VimKey';
import { GoalBuffer } from '../curriculum/components/GoalBuffer';
import { chapters, lessons } from '../curriculum/lessons';
import { ComparisonLine, KeyComparison } from './KeyComparison';
import { comparisons } from './comparisons';

const frames = comparisons[1].routes[1].frames;
const core = lessons.filter(lesson => lesson.kind !== 'golf').length;
const demoPrompt = '3つの old を new に変えるには、何回キーを押せばいいでしょう？';
const pages = [
    { scene: 'demo', text: 'Vimは、キーボードで文章やコードを編集するテキストエディタです！' },
    { scene: 'demo', text: <><strong>Vim打</strong>では、できるだけ少ない打鍵で文章をお手本どおりに書き換えます！</> },
    { scene: 'demo', text: demoPrompt, next: 'デモを再生' },
    { scene: 'demo', text: <>Vimなら new と打つのは最初だけ！ あとは次に移動し、<VimKey value="." /> を押すと同じ編集を繰り返せます！</>, playing: true, next: '操作を試す' },
    { scene: 'move', text: <><VimKey value="w" /> を押して、次の単語の先頭に移動してみましょう！</> },
    { scene: 'guide', text: <>Vimの使い方がわからないと、問題も解けません。そこで、<strong>チュートリアル</strong>を用意しました！</> },
    { scene: 'guide', text: <>初級編と中級編で全{chapters.length}章、{core}問。各章の最後には<strong>章末チャレンジ</strong>があります！</> },
    { scene: 'guide', text: '少し長いので頑張ってください！では始めます！' },
] as const;
const headings = { demo: 'Vimってなに？', move: '単語から単語へ', guide: 'チュートリアルの進め方' };

interface Props {
    blocked: boolean;
    replay: boolean;
    hasReview: boolean;
    onPlay: () => void;
}

function StageGuide({ hasReview }: { hasReview: boolean }) {
    return <section aria-label="ステージ一覧の見方" className="dojo-stage-legend">
        <h2>ステージ一覧の見方</h2>
        <dl>
            <div><dt>L01</dt><dd>通常の問題</dd></div>
            <div><dt><Sparkles size={14} aria-label="星" />40</dt><dd>覚えた操作を組み合わせて解く練習問題！</dd></div>
            <div><dt><Flag size={16} aria-label="旗" /></dt><dd>章末チャレンジ</dd></div>
        </dl>
        {hasReview && <p className="dojo-note">「復習に追加」は、習った範囲に増えた問題です。後回しでも大丈夫です！</p>}
    </section>;
}

export function Introduction({ blocked, replay, hasReview, onPlay }: Props) {
    const [step, setStep] = useState(0);
    const [demoDone, setDemoDone] = useState(false);
    const page = pages[step];
    const playing = 'playing' in page && page.playing;
    const [cleared, setCleared] = useState(false);
    const [hint, setHint] = useState(false);
    const heading = useRef<HTMLHeadingElement>(null);
    const nextButton = useRef<HTMLButtonElement>(null);
    const moving = page.scene === 'move';
    const last = step === pages.length - 1;
    const nextLabel = last ? (replay ? 'ゲームに戻る' : 'チュートリアルへ') : 'next' in page ? page.next : '次へ';
    const visit = (target: number) => {
        soundEngine.play('navigate');
        setStep(target);
        setDemoDone(false);
        setCleared(false);
        setHint(false);
    };
    const move = () => {
        soundEngine.play('levelClear');
        setCleared(true);
        setHint(false);
    };
    const retry = () => {
        soundEngine.play('retry');
        setCleared(false);
        heading.current?.focus({ preventScroll: true });
    };

    useLayoutEffect(() => {
        window.scrollTo(0, 0);
        heading.current?.focus({ preventScroll: true });
    }, [step]);
    useLayoutEffect(() => { if (cleared) nextButton.current?.focus({ preventScroll: true }); }, [cleared]);
    useLayoutEffect(() => {
        if (blocked) return;
        const handle = (event: KeyboardEvent) => {
            if (event.defaultPrevented || event.repeat || event.ctrlKey || event.metaKey || event.altKey || event.isComposing) return;
            if (moving && !cleared && event.key === 'w') {
                event.preventDefault();
                move();
            } else if (event.key === 'Enter' && !event.shiftKey && nextButton.current) {
                if (event.target instanceof Element && event.target.closest('button, a[href], summary, input, select, textarea')) return;
                event.preventDefault();
                nextButton.current.click();
            }
        };
        window.addEventListener('keydown', handle);
        return () => window.removeEventListener('keydown', handle);
    }, [blocked, cleared, moving]);

    const actions = moving && (cleared ? <>
        <div className="dojo-clear-score">
            <span role="status" className="dojo-clear-title"><Check size={16} aria-hidden="true" />クリア</span>
            <strong className="dojo-mono">1 打鍵</strong>
        </div>
        <div className="dojo-guide-advance">
            <button type="button" className="dojo-button" onClick={retry}>再挑戦</button>
            <button ref={nextButton} type="button" className="dojo-button dojo-button-primary" onClick={() => visit(step + 1)}>
                次へ<kbd aria-hidden="true">Enter</kbd>
            </button>
        </div>
    </> : <div className="dojo-guide-controls">
        <button type="button" aria-pressed={hint} onClick={() => {
            soundEngine.play(hint ? 'toggle' : 'hint');
            setHint(!hint);
        }}><Lightbulb size={14} aria-hidden="true" />ヒント</button>
    </div>);

    const message = playing && !demoDone ? demoPrompt :
        moving && cleared ? '1回で blue の先頭に着きました！' :
        moving && hint ? '今いるのは red の r です。小文字の `w` で、次の単語の先頭に移動できます！' : page.text;

    return <main onClick={event => {
        if (blocked || (playing && !demoDone) || (moving && !cleared)) return;
        if (!(event.target instanceof Element) || event.target.closest('button, a, input, summary, select, textarea, [role="button"]')) return;
        if (window.getSelection()?.isCollapsed === false) return;
        nextButton.current?.click();
    }} className={moving ? 'dojo-intro dojo-intro-practice' : 'dojo-intro'}>
        <header className="dojo-intro-header">
            <button type="button" className="dojo-button dojo-button-quiet" disabled={step === 0}
                style={{ visibility: step === 0 ? 'hidden' : 'visible' }} onClick={() => visit(step - 1)}>
                <ChevronLeft size={15} />戻る
            </button>
            <span className="dojo-stage-context">遊び方 · {step + 1}/{pages.length}</span>
            {replay && !last && <button type="button" className="dojo-button dojo-button-quiet" onClick={onPlay}>ゲームに戻る</button>}
        </header>
        <h1 ref={heading} tabIndex={-1}>{headings[page.scene]}</h1>
        {moving && <div className="dojo-task-bar">
                <p>blue の先頭に移動する</p>
                <button type="button" className="dojo-button dojo-retry" style={{ visibility: cleared ? 'hidden' : 'visible' }} onClick={retry}>やり直す</button>
            </div>}
        <VimmySpeech key={`speech-${step}`} actions={actions} cue={`${demoDone}-${cleared}-${hint}`}>{message}</VimmySpeech>
        {page.scene === 'demo' && <KeyComparison key={playing ? 'playing' : 'preview'} playing={playing} onDone={setDemoDone} />}
        {moving && <>
            <div className="dojo-buffer-pair">
                <GoalBuffer text="red blue" point={{ label: 'blue の先頭', mode: 'NORMAL', cursor: 4 }} />
                <section className="dojo-pane dojo-editor-pane" aria-label="エディタ">
                    <h2 className="dojo-pane-heading">エディタ</h2>
                    <ComparisonLine frame={frames[cleared ? 1 : 0]} lineNumber />
                    <div className="dojo-statusline dojo-mono">
                        <span className="dojo-status-mode" data-mode="NORMAL">NORMAL</span>
                        <span className="dojo-status-position">1:{cleared ? 5 : 1}</span>
                    </div>
                </section>
            </div>
            {!cleared && <button type="button" className="dojo-button dojo-intro-next" onClick={move}><kbd>w</kbd> を押す</button>}
        </>}
        {page.scene === 'guide' && <StageGuide hasReview={hasReview} />}
        {!moving && <button type="button" ref={nextButton} className="dojo-button dojo-button-primary dojo-intro-next"
            onClick={last ? onPlay : () => visit(step + 1)}>{nextLabel}<kbd aria-hidden="true">Enter</kbd></button>}
    </main>;
}
