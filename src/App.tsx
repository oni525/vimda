import { Settings } from 'lucide-react';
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
      <div hidden={showIntro} inert={showIntro || settingsOpen}>
        <CurriculumGame key={session} blocked={showIntro || settingsOpen} introductionOpen={showIntro} onOpenSettings={() => setSettingsOpen(true)} />
      </div>
      {showIntro && <Introduction onComplete={finishIntro} />}
      <button onClick={() => setSettingsOpen(true)} title="設定" aria-label="設定を開く"
        className="fixed top-3 right-3 z-40 h-9 w-9 flex items-center justify-center rounded-md border border-[#3e4451] bg-[#21252b] text-[#abb2bf] hover:bg-[#3e4451]">
        <Settings size={18} />
      </button>
      {settingsOpen && <SettingsModal onClose={() => setSettingsOpen(false)} onReplayIntro={() => { setSettingsOpen(false); setShowIntro(true); }} onReset={reset} />}
    </>
  );
};

export default App;
