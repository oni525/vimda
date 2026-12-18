import { Settings, Volume2, VolumeX } from 'lucide-react';
import { soundEngine } from './shared/audio/sound';
import { useState } from 'react';
import { Introduction } from './features/onboarding/Introduction';
import { SettingsModal } from './features/settings/SettingsModal';
import { hasSeenIntro, INTRO_KEY, resetAppData } from './features/settings/preferences';
import { CurriculumGame } from './features/curriculum/CurriculumGame';

const App = () => {
  const [showIntro, setShowIntro] = useState(() => {
    try { return !hasSeenIntro(localStorage); } catch { return true; }
  });
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [soundOn, setSoundOn] = useState(soundEngine.isEnabled);
  const [session, setSession] = useState(0);
  const finishIntro = () => {
    try { localStorage.setItem(INTRO_KEY, '1'); } catch { /* Playable without persistence. */ }
    soundEngine.play('navigate');
    setShowIntro(false);
  };
  const reset = () => {
    resetAppData(localStorage);
    setSettingsOpen(false);
    setShowIntro(true);
    setSession(value => value + 1);
  };
  return (
    <>
      <header className="dojo-topbar">
        <div className="dojo-shell dojo-topbar-inner">
          <img className="dojo-brand" src="/vimda-logo.svg" width="111" height="42" alt="Vim打" />
          <button type="button" className="dojo-button dojo-button-quiet dojo-sound" aria-label="効果音"
            aria-pressed={soundOn} title={soundOn ? '効果音をオフにする' : '効果音をオンにする'}
            onMouseDown={event => event.preventDefault()} onClick={() => setSoundOn(soundEngine.toggleSound())}>
            {soundOn ? <Volume2 size={17} aria-hidden="true" /> : <VolumeX size={17} aria-hidden="true" />}
            <span className="dojo-mono">{soundOn ? 'ON' : 'OFF'}</span>
          </button>
          <button type="button" onClick={() => setSettingsOpen(true)} aria-label="設定を開く" className="dojo-button dojo-button-quiet">
            <Settings size={16} aria-hidden="true" />設定
          </button>
        </div>
      </header>
      <div hidden={showIntro} inert={showIntro || settingsOpen}>
        <CurriculumGame key={session} blocked={showIntro || settingsOpen} />
      </div>
      {showIntro && <div inert={settingsOpen}><Introduction onComplete={finishIntro} blocked={settingsOpen} /></div>}
      {settingsOpen && <SettingsModal onClose={() => setSettingsOpen(false)} onReplayIntro={() => { setSettingsOpen(false); setShowIntro(true); }} onReset={reset} />}
    </>
  );
};

export default App;
