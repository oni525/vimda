import { useLayoutEffect, useRef, useState } from 'react';
import { soundEngine } from '../../shared/audio/sound';
import { dailyLessons } from '../curriculum/daily';
import { courses, stageNumber } from '../curriculum/lessons';
import { firstVisit, previewDate, unlockAll } from './environment';

const sounds = [
    ['key', '打鍵'], ['levelClear', 'クリア'], ['newRecord', '記録更新'], ['nextStage', '次へ'], ['navigate', '画面移動'],
    ['hint', 'ヒント'], ['retry', '再挑戦'], ['checkpoint', '途中達成'], ['toggle', '切り替え'],
] as const;

type Props = {
    today: string;
    keys: string[];
    onStage?: (course: 'tutorial' | 'practice' | 'advanced', index: number) => void;
    onClose: () => void;
    onReset: () => void;
};

export default function TesterTools({ today, keys, onStage, onClose, onReset }: Props) {
    const ref = useRef<HTMLDialogElement>(null);
    const [index, setIndex] = useState(() => Math.max(0, dailyLessons.filter(item => item.date <= today).length - 1));
    const date = dailyLessons[index].date;
    useLayoutEffect(() => {
        const dialog = ref.current!;
        dialog.showModal();
        return () => dialog.close();
    }, []);
    const openDaily = () => {
        const url = new URL(location.href);
        url.searchParams.set('date', date);
        url.searchParams.set('daily', date);
        location.assign(url);
    };
    return <dialog ref={ref} className="dojo-dialog" aria-labelledby="tester-title" onCancel={onClose}>
        <header className="dojo-dialog-header">
            <h2 id="tester-title">テストツール</h2>
            <button className="dojo-button" onClick={onClose}>閉じる</button>
        </header>
        <div className="dojo-dialog-content dojo-settings-content">
            <section>
                <a className="dojo-button" href="/?author" target="_blank" rel="noopener">作問エディタを開く ↗</a>
                <a className="dojo-button" href="/?candidates" target="_blank" rel="noopener">年末年始の10問を試遊 ↗</a>
                <h3>デイリー · {today}{previewDate && '（固定）'}</h3>
                <select aria-label="出題日" className="dojo-button w-full min-w-0" value={index} onChange={e => setIndex(Number(e.target.value))}>
                    {dailyLessons.map((lesson, i) => <option value={i} key={lesson.id}>{lesson.date} {lesson.title}</option>)}
                </select>
                <div className="flex flex-wrap gap-2">
                    <button className="dojo-button" disabled={!index} onClick={() => setIndex(index - 1)}>前日</button>
                    <button className="dojo-button" disabled={index === dailyLessons.length - 1} onClick={() => setIndex(index + 1)}>翌日</button>
                    <button className="dojo-button dojo-button-primary" onClick={openDaily}>この日を遊ぶ</button>
                    {previewDate && <a className="dojo-button" href={firstVisit ? '/?first' : unlockAll ? '/' : '/?locked'}>今日に戻す</a>}
                </div>
            </section>
            <section>
                <a className="dojo-button" href="/?study" target="_blank" rel="noopener">初見テスト用の画面を開く ↗</a>
                <h3>{firstVisit ? '初回プレイ中（保存なし）' : unlockAll ? '全ステージ解放中' : '通常の解放順'}</h3>
                {onStage && <select aria-label="ステージへ移動" className="dojo-button w-full min-w-0" defaultValue="" onChange={e => {
                    const [course, number] = e.target.value.split('/');
                    if (course === 'tutorial' || course === 'practice' || course === 'advanced') onStage(course, Number(number));
                }}>
                    <option disabled value="">ステージへ移動</option>
                    {(['tutorial', 'practice', 'advanced'] as const).map(course => <optgroup key={course} label={courses[course].title}>
                        {courses[course].lessons.map((lesson, i) => <option key={lesson.id} value={course + '/' + i}>
                            {stageNumber(course, lesson)} {lesson.title}
                        </option>)}
                    </optgroup>)}
                </select>}
                <div className="flex flex-wrap gap-2">
                    {firstVisit ? <a className="dojo-button" href="/">テストに戻る</a> : <>
                        <a className="dojo-button" href={unlockAll ? '/?locked' : '/'}>{unlockAll ? '通常の解放順にする' : '全ステージ解放'}</a>
                        <a className="dojo-button" href="/?first">初回プレイを再現</a>
                    </>}
                </div>
            </section>
            <section>
                <h3>打鍵履歴</h3>
                <p className="break-all">{keys.map(key => key === ' ' ? 'Space' : key).join(' ') || 'まだ入力がありません'}</p>
            </section>
            <section>
                <h3>効果音{!soundEngine.isEnabled && '（音声オフ）'}</h3>
                <div className="flex flex-wrap gap-2">{sounds.map(([id, label]) =>
                    <button className="dojo-button" key={id} disabled={!soundEngine.isEnabled} onClick={() => soundEngine.play(id)}>{label}</button>)}</div>
            </section>
            {!firstVisit && <section>
                <button className="dojo-button" onClick={() => {
                    if (confirm('テスター版の学習記録をすべて消しますか？')) onReset();
                }}>テスター版の学習記録を消す</button>
            </section>}
        </div>
    </dialog>;
}
