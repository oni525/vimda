import { Settings, Terminal } from 'lucide-react';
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
  const [session, setSession] = useState(0);
  const finishIntro = () => {
    try { localStorage.setItem(INTRO_KEY, '1'); } catch { /* Playable without persistence. */ }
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
          <span className="dojo-brand dojo-mono"><Terminal size={19} aria-hidden="true" />Vim Golf Dojo</span>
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
