import { PublishCalendar } from './PublishCalendar';
import { firstGap } from './schedule';
import { QualityPanel } from './QualityPanel';
import { useState } from 'react';
import { Check, Copy, Download, Pencil, Play, RotateCcw } from 'lucide-react';
import { LessonEditor } from '../curriculum/LessonEditor';
import { GoalBuffer } from '../curriculum/components/GoalBuffer';
import { advance, guideCue, startAttempt } from '../curriculum/engine';
import { dailyLessons, dailyLabel, japanDate } from '../curriculum/daily';
import { splitKeystrokes } from '../curriculum/keystrokes';
import { VimKey } from '../../shared/ui/VimKey';
import { decodeDraft, draftKey, editDraft, encodeKeys, exportPuzzle, makeTrial, newDraft, type Draft } from './authoring';
import './AuthorEditor.css';

const nextDate = () => firstGap(japanDate(), new Set(dailyLessons.map(item => item.date)));

function loadDraft() {
    const date = nextDate();
    try {
        const raw = localStorage.getItem(draftKey);
        return raw ? decodeDraft(raw, date) : newDraft(date);
    } catch { return newDraft(date); }
}

function Keys({ keys }: { keys: string[] }) {
    return <div className="author-keys">{keys.map((key, i) => <VimKey key={i} value={key} />)}</div>;
}

function Trial({ draft, onEdit, onRetry, register }: {
    draft: Draft; onEdit: () => void; onRetry: () => void; register: (kind: 'reference' | 'shortest' | 'baseline', sequence: string) => void;
}) {
    const [lesson] = useState(() => makeTrial(draft));
    const [attempt, setAttempt] = useState(() => startAttempt(lesson, {}));
    const [touch, setTouch] = useState(() => matchMedia('(max-width: 37rem)').matches);
    const cue = guideCue(lesson, attempt);
    const sequence = attempt.cleared && !attempt.externalInput ? encodeKeys(attempt.keyHistory) : undefined;
    const count = attempt.keystrokes;
    const reference = splitKeystrokes(draft.reference).length;
    const shortest = splitKeystrokes(draft.shortest).length;
    const registered = sequence && (sequence === draft.reference || sequence === draft.shortest);
    return <section className="author-panel">
        <div className="author-bar">
            <h2>{draft.label.trim() || draft.title || '目標と同じ文章にしてください'}</h2>
            <label className="author-touch"><input type="checkbox" checked={touch} onChange={e => setTouch(e.target.checked)}/> 画面キー</label>
            <button className="dojo-button" onClick={onEdit}><Pencil size={15}/>編集に戻る</button>
            <button className="dojo-button" onClick={onRetry}><RotateCcw size={15}/>やり直す</button>
        </div>
        <div className="author-pair">
            <GoalBuffer text={draft.goal} point={lesson.checkpoints[0]}/>
            <section className="dojo-pane dojo-editor-pane">
                <h2 className="dojo-pane-heading">エディタ</h2>
                <div className="dojo-editor-buffer" data-touch-keys={touch}>
                    <LessonEditor lesson={lesson} disabled={attempt.cleared} touchKeys={touch} keystrokes={count}
                        onObserve={event => setAttempt(previous => advance(lesson, previous, event))}/>
                </div>
            </section>
        </div>
        <div className="author-bar" role="status">
            {attempt.cleared ? <strong>クリア！ {count} 打鍵</strong> :
                <span>{cue === 'stopRecording' ? 'q で録画を止めてください。' :
                    cue === 'escape' || cue === 'deselect' ? 'Esc で NORMAL に戻りましょう！' :
                    '目標に合わせて NORMAL に戻るとクリアです。'}</span>}
            {attempt.cleared && !sequence && <span>貼り付け、IME入力、記録できないキーを含む手順は登録できません。</span>}
            {sequence && <>
                <button className="dojo-button dojo-button-primary" disabled={!!registered || (!!shortest && count <= shortest)}
                    onClick={() => register('reference', sequence)}>{sequence === draft.reference ? '参考解答に登録済み' : '参考解答に登録'}</button>
                <button className="dojo-button" disabled={!reference || count >= (shortest || reference)}
                    onClick={() => register('shortest', sequence)}>{sequence === draft.shortest ? '最短手順に登録済み' : '最短手順に登録'}</button>
                <button className="dojo-button" disabled={sequence === draft.baseline}
                    onClick={() => register('baseline', sequence)}>{sequence === draft.baseline ? '基礎解法に登録済み' : '基礎解法に登録'}</button>
            </>}
        </div>
        {count > 0 && <Keys keys={attempt.keyHistory}/>}
    </section>;
}

const fields = [
    ['task', '最初のセリフ'], ['clue', 'ヒント 1'], ['hint', 'ヒント 2'], ['takeaway', 'クリア後の解説'],
] as const;

export default function AuthorEditor() {
    const [calendar, setCalendar] = useState(false);
    const [draft, setDraft] = useState(loadDraft);
    const [session, setSession] = useState(0);
    const [saved, setSaved] = useState(true);
    const [message, setMessage] = useState('');
    const [showExport, setShowExport] = useState(false);
    const save = (next: Draft) => {
        setDraft(next);
        try { localStorage.setItem(draftKey, JSON.stringify(next)); setSaved(true); }
        catch { setSaved(false); }
    };
    const change = (key: keyof Draft, value: string) => {
        setShowExport(false);
        setMessage('');
        save(editDraft(draft, key, value));
    };
    const field = (key: keyof Draft) => ({
        name: key, value: draft[key], onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => change(key, e.target.value),
    });
    const taken = dailyLessons.some(item => item.date === draft.id);
    const ready = draft.start !== draft.goal;
    const data = exportPuzzle(draft);
    const canExport = !!(ready && draft.reference && draft.id && draft.title.trim() && !taken);
    const register = (kind: 'reference' | 'shortest' | 'baseline', sequence: string) => {
        if (draft[kind] && !confirm('登録した手順を上書きしますか？')) return;
        save({ ...draft, [kind]: sequence, explanation: kind === 'shortest' ? '' : draft.explanation });
        setShowExport(false);
        setMessage('');
    };
    return <main className="dojo-shell author">
        <header className="author-bar">
            <img src={import.meta.env.BASE_URL + 'vimda-logo.svg'} alt="Vim打" width="85" height="32"/>
            <h1>作問エディタ</h1>
            <button className="dojo-button" onClick={() => setCalendar(true)}>公開カレンダー</button>
            <span className="author-save" role="status">{saved ? 'このブラウザに自動保存' : '保存できません。JSONを書き出してください。'}</span>
            <button className="dojo-button" onClick={() => {
                if (!confirm('現在の下書きを消して新しい問題を作りますか？')) return;
                save(newDraft(nextDate())); setSession(0); setShowExport(false); setMessage('');
            }}>新規作成</button>
        </header>
        {calendar && <PublishCalendar draftDate={draft.id} title={draft.title.trim() || (draft.start || draft.goal ? '無題' : '')}
            onClose={() => setCalendar(false)} onSelect={date => { change('id', date); setCalendar(false); }}/>}
        <section className="author-meta">
            <label>出題日<input type="date" {...field('id')}/></label>
            <span className="author-day">{taken ? 'この日は登録済みです' : draft.id && dailyLabel(draft.id)}</span>
            <label>タイトル<input {...field('title')} placeholder="例　引っ越しの準備"/></label>
            <label>問題文<input {...field('label')} placeholder="例　先頭の2行を末尾に移す"/></label>
        </section>
        {session ? <Trial key={session} draft={draft} onRetry={() => setSession(session + 1)} onEdit={() => setSession(0)} register={register}/> :
            <section className="author-panel">
                <div className="author-pair">
                    <label>編集前<textarea {...field('start')} placeholder="編集する文章" spellCheck={false}/></label>
                    <label>目標<textarea {...field('goal')} placeholder="完成した文章" spellCheck={false}/></label>
                </div>
                <div className="author-bar">
                    <span>{draft.reference ? '編集前か目標を変更すると、登録した手順がリセットされます。' :
                        !ready ? '編集前と目標に違いを作ってください。' : '先頭の文字からスタートします。'}</span>
                    <button className="dojo-button dojo-button-primary" disabled={!ready} onClick={() => setSession(1)}><Play size={15}/>試遊する</button>
                </div>
            </section>}
        <section className="author-pair author-routes">
            {(['reference', 'shortest'] as const).map((kind, i) => {
                const keys = splitKeystrokes(draft[kind]);
                return <div className="author-panel" key={kind}>
                    <h2>{i ? '最短手順' : '参考解答'}{keys.length > 0 && <strong>{keys.length} 打鍵</strong>}</h2>
                    {keys.length ? <Keys keys={keys}/> : <p>{i ? '参考解答より短い手順を登録できます。' : '試遊でクリアした手順を登録してください。'}</p>}
                    {i === 1 && keys.length > 0 && <button type="button" className="dojo-button dojo-button-quiet" onClick={() => {
                        if (!confirm('最短手順とその解説を削除しますか？')) return;
                        save({ ...draft, shortest: '', explanation: '' });
                        setShowExport(false);
                    }}>最短手順を外す</button>}
                </div>;
            })}
        </section>
        <QualityPanel key={JSON.stringify(draft)} draft={draft} clearBaseline={() => change('baseline', '')}
            adopt={sequence => register('shortest', sequence)}/>
        <details className="author-panel">
            <summary>セリフ・ヒント・解説</summary>
            <div className="author-pair">
                {fields.map(([key, label]) => <label key={key}>{label}<textarea rows={2} {...field(key)}/></label>)}
                {draft.shortest && <label>最短手順の解説<textarea rows={2} {...field('explanation')}/></label>}
            </div>
        </details>
        <section className="author-panel">
            <div className="author-bar">
                <span>{canExport ? '問題データと別解を書き出します。ゲームには公開されません。' : '未登録の出題日、タイトル、参考解答を設定すると書き出せます。'}</span>
                <button className="dojo-button" disabled={!canExport} aria-expanded={showExport}
                    onClick={() => setShowExport(!showExport)}>JSONを書き出す</button>
            </div>
            {showExport && canExport && <>
                <textarea readOnly aria-label="問題データ" spellCheck={false} value={data} rows={10} onFocus={e => e.target.select()}/>
                <div className="author-bar">
                    <span role="status">{message}</span>
                    <button className="dojo-button" onClick={async () => {
                        try { await navigator.clipboard.writeText(data); setMessage('コピーしました'); }
                        catch { setMessage('上の欄を選択してコピーしてください。'); }
                    }}>{message === 'コピーしました' ? <Check size={15}/> : <Copy size={15}/>}コピー</button>
                    <a className="dojo-button" download={'vimda-' + draft.id + '.json'} href={'data:application/json;charset=utf-8,' + encodeURIComponent(data)}><Download size={15}/>保存</a>
                </div>
            </>}
        </section>
    </main>;
}
