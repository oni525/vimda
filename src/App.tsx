import { learningStorage, participant, previewDate, tester, unlockAll } from './features/tester/environment';
import { lazy, Suspense } from 'react';
import { Wrench } from 'lucide-react';
import { Settings, Volume2, VolumeX } from 'lucide-react';
import { useEffect, useState } from 'react';
import { soundEngine } from './shared/audio/sound';
import { Introduction } from './features/onboarding/Introduction';
import { TitleScreen } from './features/onboarding/TitleScreen';
import { LearningRecord } from './features/curriculum/components/LearningRecord';
import { SettingsModal } from './features/settings/SettingsModal';
import { hasSeenIntro, INTRO_KEY, resetAppData } from './features/settings/preferences';
import { CurriculumGame } from './features/curriculum/CurriculumGame';
import { useCurriculum } from './features/curriculum/useCurriculum';
import { courses, stageNumber } from './features/curriculum/lessons';
import { dailyIndex, dailyLessons, dailyUrl } from './features/curriculum/daily';
import { useJapanDate } from './features/curriculum/useJapanDate';
import { nextStage } from './features/curriculum/state';

const TesterTools = import.meta.env.DEV && import.meta.env.MODE === 'tester'
  ? lazy(() => import('./features/tester/TesterTools')) : null;

const CandidatePlay = import.meta.env.DEV && import.meta.env.MODE === 'tester'
  ? lazy(() => import('./features/tester/CandidatePlay')) : null;

const QualityRunner = import.meta.env.DEV && import.meta.env.MODE === 'tester'
  ? lazy(() => import('./features/tester/QualityRunner')) : null;

const AuthorEditor = import.meta.env.DEV && import.meta.env.MODE === 'tester'
  ? lazy(() => import('./features/tester/AuthorEditor')) : null;

function Session({ onReset }: { onReset: () => void }) {
  const realDate = useJapanDate();
  const today = dailyLessons.find(item => item.date === previewDate)?.date ?? realDate;
  const [testing, setTesting] = useState(false);
  const [initialDay] = useState(() => dailyLessons[dailyIndex(new URLSearchParams(location.search).get('daily'), today)]?.date);
  const [screen, setScreen] = useState<'title' | 'guide' | 'game'>(initialDay ? 'game' : 'title');
  const [played, setPlayed] = useState(false);
  const [seen] = useState(() => {
    try { return hasSeenIntro(learningStorage()); } catch { return false; }
  });
  const [record, setRecord] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [soundOn, setSoundOn] = useState(soundEngine.isEnabled);
  const curriculum = useCurriculum(screen === 'game', initialDay);
  const { state, dispatch } = curriculum;
  const { course, progress } = state;
  const { lessons, title } = courses[course];
  const next = state.attempt.cleared ? nextStage(state) : undefined;
  const lesson = lessons[next ?? state.index];
  const day = course === 'daily' ? dailyLessons[state.index].date : null;
  useEffect(() => {
    const href = dailyUrl(location.href, day);
    if (href !== location.href) history.replaceState(history.state, '', href);
  }, [day]);
  const returning = played || seen || !!state.bookmarks[course] || Object.keys(progress).some(id => !id.startsWith('daily.'));
  const latest = dailyLessons.filter(item => item.date <= today).at(-1);
  const openDaily = () => {
    if (!latest) return;
    dispatch({ type: 'daily', date: latest.date, today });
    navigate('game');
  };
  const resume = returning ? `${title} · ${stageNumber(course, lesson)} ${lesson.title}` : undefined;

  const navigate = (to: typeof screen) => {
    soundEngine.play('navigate');
    if (to !== 'game' && course === 'daily') dispatch({ type: 'switchCourse', course: state.returnCourse });
    setScreen(to);
    window.scrollTo(0, 0);
  };
  const play = () => {
    if (screen === 'guide') {
      try { learningStorage().setItem(INTRO_KEY, '1'); } catch { /* Session only. */ }
    }
    if (next !== undefined) dispatch({ type: 'select', index: next });
    setPlayed(true);
    navigate('game');
  };
  const guide = () => { setSettingsOpen(false); navigate('guide'); };
  const home = screen === 'title';
  const tools = <>
        {!home && <button type="button" className="dojo-brand" aria-label="タイトルに戻る" onClick={() => navigate('title')}>
          <img src={import.meta.env.BASE_URL + 'vimda-logo.svg'} width="111" height="42" alt="Vim打" />
        </button>}
        {tester && !participant && <button type="button" className="dojo-button dojo-button-quiet" style={{ color: '#efbf72' }}
          aria-label="テストツール" title="テストツール" onClick={() => setTesting(true)}><Wrench size={17} /></button>}
        <button type="button" className="dojo-button dojo-button-quiet dojo-sound" aria-label="効果音"
          aria-pressed={soundOn} title={soundOn ? '効果音をオフにする' : '効果音をオンにする'}
          onMouseDown={event => event.preventDefault()} onClick={() => setSoundOn(soundEngine.toggleSound())}>
          {soundOn ? <Volume2 size={17} aria-hidden="true" /> : <VolumeX size={17} aria-hidden="true" />}
          <span className="dojo-mono">{soundOn ? 'ON' : 'OFF'}</span>
        </button>
        <button type="button" onClick={() => setSettingsOpen(true)} aria-label="設定を開く" className="dojo-button dojo-button-quiet">
          <Settings size={16} aria-hidden="true" /><span>設定</span>
        </button>
  </>;
  return <>
    <header data-game={screen === 'game'} className={home ? 'dojo-topbar dojo-home-bar' : 'dojo-topbar'}>
      <div className="dojo-shell dojo-topbar-inner">
        {tools}
      </div>
    </header>
    {home && <TitleScreen daily={latest && (returning || progress[latest.id]) ? { date: latest.date, past: latest.date < today,
        record: progress[latest.id], open: openDaily } : undefined} blocked={settingsOpen || record || testing} resume={resume} onStart={returning ? play : guide} />}
    {(played || screen === 'game') && <div hidden={screen !== 'game'} inert={screen !== 'game' || settingsOpen || record || testing}>
      <CurriculumGame today={today} tools={tools} curriculum={curriculum} blocked={screen !== 'game' || settingsOpen || record || testing} />
    </div>}
    {screen === 'guide' && <Introduction replay={returning} onPlay={play} blocked={settingsOpen || record || testing}
      hasReview={Object.values(progress).some(item => item.reviewAdded)} />}
    {testing && TesterTools && <Suspense fallback={null}>
      <TesterTools today={today} keys={screen === 'game' ? state.attempt.keyHistory : []}
        onClose={() => setTesting(false)} onReset={onReset}
        onStage={unlockAll ? (course, index) => {
          dispatch({ type: 'switchCourse', course });
          dispatch({ type: 'select', index });
          setTesting(false);
          setPlayed(true);
          navigate('game');
        } : undefined} />
    </Suspense>}
        {record && <LearningRecord today={today} progress={progress} onClose={() => setRecord(false)} onPlay={(target, index) => {
            setRecord(false);
            setPlayed(true);
            navigate('game');
            if (target === 'daily') {
                dispatch({ type: 'daily', date: dailyLessons[index].date, today });
                return;
            }
            if (target !== course) dispatch({ type: 'switchCourse', course: target });
            if (target !== course || index !== state.index || state.attempt.cleared) dispatch({ type: 'select', index });
        }} />}
    {settingsOpen && <SettingsModal onRecord={() => { setSettingsOpen(false); setRecord(true); }} onClose={() => setSettingsOpen(false)} onReplayIntro={returning && screen !== 'guide' ? guide : undefined} onReset={onReset} />}
  </>;
}

export default function App() {
  const [session, setSession] = useState(0);
  if (tester && CandidatePlay && new URLSearchParams(location.search).has('candidates')) {
    return <Suspense fallback={null}><CandidatePlay /></Suspense>;
  }
  if (tester && QualityRunner && window.parent !== window && new URLSearchParams(location.search).has('author-check')) {
    return <Suspense fallback={null}><QualityRunner /></Suspense>;
  }
  if (tester && AuthorEditor && new URLSearchParams(location.search).has('author')) {
    return <Suspense fallback={null}><AuthorEditor /></Suspense>;
  }
  return <Session key={session} onReset={() => {
    resetAppData(learningStorage());
    history.replaceState(history.state, '', dailyUrl(location.href, null));
    setSession(value => value + 1);
  }} />;
}
