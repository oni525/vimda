import { recordGain } from '../comparison';
import { DailyShare } from './DailyShare';
import { useState } from 'react';
import { ChevronRight, Lightbulb } from 'lucide-react';
import { soundEngine } from '../../../shared/audio/sound';
import { VimInstruction, VimKey } from '../../../shared/ui/VimKey';
import { LevelClearResult } from './LevelClearResult';
import { VimmySpeech } from '../../../shared/ui/VimmySpeech';
import type { Attempt, guideCue } from '../engine';
import { splitKeystrokes } from '../keystrokes';
import { courses } from '../lessons';
import type { Checkpoint, Lesson } from '../types';

interface Props {
    lesson: Lesson;
    point: Checkpoint;
    attempt: Attempt;
    cue: ReturnType<typeof guideCue>;
    bestScore?: number;
    bestKeys?: string[];
    beginner: boolean;
    touchKeys: boolean;
    completion?: string;
    dailyDate?: string;
    nextChapter?: number;
    startsGolf?: boolean;
    hintVisible: boolean;
    onHideHint: () => void;
    onHint: () => void;
    onRetry: () => void;
    onNextLevel?: () => void;
    onFinish?: () => void;
    onOpenPractice?: () => void;
}

const requiredActions: Record<string, string> = {
    countMove: '回数を指定した移動',
    countDelete: '回数を指定した行削除',
    countX: '回数を指定した文字の削除',
    countReplace: '回数を指定した文字の置き換え',
    countSubstitute: '回数を指定した書き換え',
    countFind: '回数を指定した文字の検索',
};

function GuideMessage({ lesson, point, attempt, cue, touchKeys }: Props) {
    if (cue === 'intro' && point.guidance?.intro) return <VimInstruction text={point.guidance.intro} />;
    if (cue === 'feedback') {
        const gain = recordGain(lesson, attempt);
        return <>{gain > 0 && <strong className="dojo-record-gain">掲載最短を {gain} 打鍵更新！ </strong>}
            <VimInstruction text={lesson.feedback} /></>;
    }
    if (cue === 'stopRecording') return <><VimKey value="q" /> で録画を終えましょう！</>;
    if (cue === 'escape') return <>文字は合っています！ <VimKey value="Esc" /> で NORMAL に戻りましょう。</>;
    if (cue === 'deselect') return <><VimKey value="Esc" /> で選択を解除しましょう！</>;
    if (cue === 'spacing') {
        const goal = (point.text ?? lesson.initialState.text).split('\n');
        const line = attempt.snapshot.text.split('\n').findIndex((text, i) => text !== goal[i]);
        return <>{goal.length > 1 && `${line + 1}行目の`}空白が目標と違います。位置と数を確認してください！</>;
    }
    if (cue === 'missing') {
        const missing = lesson.completion.requiredCommands.filter(command => !attempt.commands.includes(command));
        const actions = missing.map((command, index) => <span key={command}>
            {index > 0 && '、'}{requiredActions[command] ?? <VimKey value={command === 'search' ? '/' : command} />}
        </span>);
        if (touchKeys) return <>できましたね！ ただ、{actions} を使ってほしいので、「やり直す」からもう一度やってみましょう！</>;
        return <>目標と一致しました！ 今度は {actions} を使ってみましょう。<kbd>Ctrl + Enter</kbd> でやり直せます。</>;
    }
    return null;
}

function Hint({ lesson, point, attempt, cue, touchKeys }: Props) {
    const guidance = cue === 'missing' ? undefined : point.guidance;
    if (attempt.hint < 3) {
        const first = guidance ? guidance.clue ?? point.label : lesson.hints[0];
        const second = (touchKeys ? guidance?.touchTip : undefined) ?? guidance?.tip ?? lesson.hints[1];
        const tip = attempt.hint === 1 && cue !== 'missing' ? first : second;
        return <VimInstruction text={tip} />;
    }
    const keys = guidance?.keys ?? lesson.referenceSolutions[0];
    return <>
        {attempt.checkpoint > 0 && <span className="dojo-note">{guidance ? '前の目標を達成した直後からの操作例' : '最初からの操作例'}</span>}
        <span className="dojo-keys" aria-label="操作の例">
            {splitKeystrokes(keys).map((key, index) => <VimKey key={index} value={key} />)}
        </span>
    </>;
}

export function LessonGuide(props: Props) {
    const { lesson, point, attempt, cue, onHint, onNextLevel, onOpenPractice, onRetry } = props;
    const hasAdvice = cue !== 'intro' || !!point.guidance?.intro;
    const [page, setPage] = useState<'intro' | 'advice' | 'why'>(hasAdvice ? 'advice' : 'intro');
    const view = props.hintVisible ? 'hint' : page;
    const select = (value: typeof view) => {
        if (value === view) return;
        soundEngine.play(value === 'hint' ? 'hint' : 'toggle');
        if (value === 'hint') return onHint();
        if (props.hintVisible) props.onHideHint();
        setPage(value);
    };
    const controls = <div className="dojo-guide-controls" role="group" aria-label="表示する案内"
        onMouseDown={event => event.preventDefault()}>
        {(view !== 'intro' || hasAdvice) && <button type="button" aria-pressed={view === 'intro'} onClick={() => select('intro')}>問題説明</button>}
        {hasAdvice && <button type="button" aria-pressed={view === 'advice'} onClick={() => select('advice')}>
            {attempt.cleared ? '解説' : '助言'}
        </button>}
        {!attempt.cleared && <button type="button" aria-keyshortcuts="Control+/" title="ヒント（Ctrl + /）" aria-pressed={view === 'hint'} onClick={() => select('hint')}>
            <Lightbulb size={14} aria-hidden="true" />ヒント{attempt.hint > 0 && <span className="dojo-mono">{attempt.hint}/3</span>}
        </button>}
        {view === 'hint' && attempt.hint < 3 && <button type="button" className="dojo-next-hint" aria-label="次のヒント"
            onClick={() => { soundEngine.play('hint'); onHint(); }}>
            <span>次のヒント</span><ChevronRight size={14} aria-hidden="true" />
        </button>}
    </div>;

    const nextLabel = props.nextChapter ? `第${props.nextChapter}章へ` : props.startsGolf ? 'Golfへ' : '次のステージへ';
    const actions = <>
        <LevelClearResult attempt={attempt} lesson={lesson} bestScore={props.bestScore} bestKeys={props.bestKeys} beginner={props.beginner} completion={props.completion} />
        {!attempt.cleared && controls}
        {attempt.cleared && <div className="dojo-guide-advance">
            <button type="button" className="dojo-button dojo-clear-retry" aria-keyshortcuts="Control+Enter" title="再挑戦（Ctrl + Enter）" onClick={onRetry}>再挑戦</button>
            {props.dailyDate && <DailyShare date={props.dailyDate} score={attempt.externalInput ? undefined : attempt.keystrokes} />}
            {props.onFinish && <button type="button" className="dojo-button" onClick={props.onFinish}>遊び方</button>}
            {onOpenPractice && <button type="button" className={onNextLevel ? 'dojo-button' : 'dojo-button dojo-button-primary'}
                onClick={onOpenPractice}>{courses.practice.title}へ</button>}
            {onNextLevel && <button type="button" className="dojo-button dojo-button-primary" aria-label={nextLabel}
                aria-keyshortcuts="Enter" onClick={onNextLevel}>
                {props.nextChapter || props.startsGolf ? nextLabel : <span>次<span className="dojo-next-long">のステージ</span>へ</span>}<kbd aria-hidden="true">Enter</kbd>
            </button>}
        </div>}
    </>;

    return <VimmySpeech actions={actions} cue={view === 'hint' ? `hint-${attempt.checkpoint}-${attempt.hint}` : view}>
        {view === 'intro' && <>
            <VimInstruction text={props.touchKeys ? lesson.touchIntro ?? lesson.intro : lesson.intro} />
            {lesson.explanation && <button type="button" className="dojo-guide-why"
                onMouseDown={event => event.preventDefault()} onClick={() => select('why')}>なぜこの順番？</button>}
        </>}
        {view === 'why' && lesson.explanation && <VimInstruction text={lesson.explanation} />}
        {view === 'advice' && <GuideMessage {...props} />}
        {view === 'hint' && <Hint {...props} />}
    </VimmySpeech>;
}
