import { useLayoutEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { dailyLabel, dailyLessons, japanDate } from '../curriculum/daily';
import { solutionKeys } from '../curriculum/shortest';
import { firstGap, offsetDate, weekDates } from './schedule';

const schedule = new Map(dailyLessons.map(lesson => [lesson.date, lesson]));


export function PublishCalendar({ draftDate, title, onSelect, onClose }: {
    draftDate: string; title: string; onSelect: (date: string) => void; onClose: () => void;
}) {
    const ref = useRef<HTMLDialogElement>(null);
    const today = japanDate();
    const gap = firstGap(today, new Set(schedule.keys()));
    const [anchor, setAnchor] = useState(today);
    const week = weekDates(anchor);
    const count = week.filter(date => schedule.has(date)).length;
    useLayoutEffect(() => {
        const dialog = ref.current!;
        dialog.showModal();
        return () => dialog.close();
    }, []);

    return <dialog ref={ref} className="dojo-dialog publish-calendar" aria-labelledby="calendar-title" onCancel={onClose}>
        <header className="dojo-dialog-header">
            <h2 id="calendar-title">公開カレンダー</h2>
            <button className="dojo-button" onClick={onClose}>閉じる</button>
        </header>
        <div className="dojo-dialog-content">
            <nav aria-label="週を選択">
                <button className="dojo-button" aria-label="前の週" onClick={() => setAnchor(offsetDate(anchor, -7))}><ChevronLeft size={18}/></button>
                <h3 aria-live="polite">{week[0].replaceAll('-', '/')} 〜 {week[6].slice(week[0].slice(0,4) === week[6].slice(0,4) ? 5 : 0).replaceAll('-', '/')}</h3>
                <button className="dojo-button" aria-label="次の週" onClick={() => setAnchor(offsetDate(anchor, 7))}><ChevronRight size={18}/></button>
            </nav>
            <div className="author-bar">
                <strong>登録 {count}/7 問</strong>
                <button className="dojo-button" onClick={() => setAnchor(today)}>今週</button>
                <button className="dojo-button" onClick={() => setAnchor(gap)}>最初の空き日 {gap.slice(5).replace('-', '/')}</button>
            </div>
            <ol>
                {week.map(date => {
                    const lesson = schedule.get(date);
                    const draft = date === draftDate && !!title;
                    return <li key={date} aria-current={date === today ? 'date' : undefined}>
                        <time dateTime={date}>{dailyLabel(date).split(' ')[0]}
                            <small>{dailyLabel(date).split(' ')[1]}</small>
                        </time>
                        <div>
                            <span>{date === today && '今日 · '}{lesson ? date <= today ? '公開済み' : '公開予定' : draft ? '下書き' : '未登録'}</span>
                            {lesson && <> · {solutionKeys(lesson).reference.length} 打鍵</>}
                            {lesson || draft ? <h3>{lesson?.title ?? title}</h3> : null}
                        </div>
                        {lesson ? <a className="dojo-button" href={'/?date=' + date + '&daily=' + date} target="_blank" rel="noopener">試遊 ↗</a> :
                            <button className="dojo-button" disabled={date === draftDate}
                                onClick={() => onSelect(date)}>{date === draftDate ? '選択中' : '選択'}</button>}
                    </li>;
                })}
            </ol>
            <p>「選択」で下書きの出題日を変更します。公開状況はローカルの登録内容と日本時間が基準です。</p>
        </div>
    </dialog>;
}
