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
    beginner: boolean;
    completion?: string;
    nextChapter?: number;
    startsGolf?: boolean;
    hintVisible: boolean;
    onHideHint: () => void;
    onHint: () => void;
    onRetry: () => void;
    onNextLevel?: () => void;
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

function GuideMessage({ lesson, point, attempt, cue }: Props) {
    if (cue === 'intro' && point.guidance?.intro) return <VimInstruction text={point.guidance.intro} />;
    if (cue === 'feedback') return <VimInstruction text={lesson.feedback} />;
    if (cue === 'escape') return <>文字がそろったね。<VimKey value="Esc" /> で Normal に戻ろう。</>;
    if (cue === 'missing') {
        const missing = lesson.completion.requiredCommands.filter(command => !attempt.commands.includes(command));
        return <>目標どおりになったね。この練習では {missing.map((command, index) => <span key={command}>
            {index > 0 && '、'}{requiredActions[command] ?? <VimKey value={command === 'search' ? '/' : command} />}
        </span>)} も使ってみよう。<kbd>Ctrl + Enter</kbd> でやり直せるよ。</>;
    }
    return null;
}

function Hint({ lesson, point, attempt, cue }: Props) {
    const guidance = cue === 'missing' ? undefined : point.guidance;
    if (attempt.hint < 3) {
        const first = guidance ? guidance.clue ?? point.label : lesson.hints[0];
        const tip = attempt.hint === 1 && cue !== 'missing' ? first : guidance?.tip ?? lesson.hints[1];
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
        <button type="button" aria-pressed={view === 'intro'} onClick={() => select('intro')}>問題説明</button>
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
        <LevelClearResult attempt={attempt} lesson={lesson} bestScore={props.bestScore} beginner={props.beginner} completion={props.completion} />
        {controls}
        {attempt.cleared && <div className="dojo-guide-advance">
            <button type="button" className="dojo-button" aria-keyshortcuts="Control+Enter" title="再挑戦（Ctrl + Enter）" onClick={onRetry}>再挑戦</button>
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
            <VimInstruction text={lesson.intro} />
            {lesson.explanation && <button type="button" className="dojo-guide-why"
                onMouseDown={event => event.preventDefault()} onClick={() => select('why')}>なぜこの順番？</button>}
        </>}
        {view === 'why' && lesson.explanation && <VimInstruction text={lesson.explanation} />}
        {view === 'advice' && <GuideMessage {...props} />}
        {view === 'hint' && <Hint {...props} />}
    </VimmySpeech>;
}
