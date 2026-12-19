import { Settings, Volume2, VolumeX } from 'lucide-react';
import { useEffect, useState } from 'react';
import { soundEngine } from './shared/audio/sound';
import { Introduction } from './features/onboarding/Introduction';
import { TitleScreen } from './features/onboarding/TitleScreen';
import { SettingsModal } from './features/settings/SettingsModal';
import { hasSeenIntro, INTRO_KEY, resetAppData } from './features/settings/preferences';
import { CurriculumGame } from './features/curriculum/CurriculumGame';
import { useCurriculum } from './features/curriculum/useCurriculum';
import { courses, stageNumber } from './features/curriculum/lessons';
import { dailyIndex, dailyLessons, dailyUrl } from './features/curriculum/daily';
import { useJapanDate } from './features/curriculum/useJapanDate';
import { nextStage } from './features/curriculum/state';

function Session({ onReset }: { onReset: () => void }) {
  const today = useJapanDate();
  const [initialDay] = useState(() => dailyLessons[dailyIndex(new URLSearchParams(location.search).get('daily'), today)]?.date);
  const [screen, setScreen] = useState<'title' | 'guide' | 'game'>(initialDay ? 'game' : 'title');
  const [played, setPlayed] = useState(false);
  const [seen] = useState(() => {
    try { return hasSeenIntro(localStorage); } catch { return false; }
  });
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
      try { localStorage.setItem(INTRO_KEY, '1'); } catch { /* Session only. */ }
    }
    if (next !== undefined) dispatch({ type: 'select', index: next });
    setPlayed(true);
    navigate('game');
  };
  const guide = () => { setSettingsOpen(false); navigate('guide'); };
  const home = screen === 'title';
  const tools = <>
        {!home && <button type="button" className="dojo-brand" aria-label="タイトルに戻る" onClick={() => navigate('title')}>
          <img src="/vimda-logo.svg" width="111" height="42" alt="Vim打" />
        </button>}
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
        record: progress[latest.id], open: openDaily } : undefined} blocked={settingsOpen} resume={resume} onStart={returning ? play : guide} />}
    {(played || screen === 'game') && <div hidden={screen !== 'game'} inert={screen !== 'game' || settingsOpen}>
      <CurriculumGame today={today} tools={tools} curriculum={curriculum} blocked={screen !== 'game' || settingsOpen} />
    </div>}
    {screen === 'guide' && <Introduction replay={returning} onPlay={play} blocked={settingsOpen}
      hasReview={Object.values(progress).some(item => item.reviewAdded)} />}
    {settingsOpen && <SettingsModal onClose={() => setSettingsOpen(false)} onReplayIntro={returning && screen !== 'guide' ? guide : undefined} onReset={onReset} />}
  </>;
}

export default function App() {
  const [session, setSession] = useState(0);
  return <Session key={session} onReset={() => {
    resetAppData(localStorage);
    history.replaceState(history.state, '', dailyUrl(location.href, null));
    setSession(value => value + 1);
  }} />;
}
