import { RefreshCw, ChevronLeft, ChevronRight } from 'lucide-react';
import { useVimGame } from './hooks/useVimGame';
import { LevelSelector } from './components/LevelSelector';
import { TargetArea } from './components/TargetArea';
import { EditorArea } from './components/EditorArea';
import { StatusBar } from './components/StatusBar';
import { CharacterGuide } from './components/CharacterGuide';
import { DialogueScreen } from './components/DialogueScreen';
import { CheatSheetModal } from './components/CheatSheetModal';
import { LevelClearOverlay } from './components/LevelClearOverlay';
import { levels } from './data/levels/index';
import { useState } from 'react';

const App = () => {
  const [isCheatSheetOpen, setIsCheatSheetOpen] = useState(false);
  const {
    currentLevel,
    currentLevelIndex,
    editorContent,
    editorSession,
    keystrokes,
    isCleared,
    bestScores,
    unlockedLevels,
    characterMessage,
    isCharacterVisible,
    gameState,
    startPlaying,
    nextLevel,
    setLevel,
    resetLevel,
    onCodeChange,
    onKeystroke,
    closeCharacterGuide,
    replayDialogue
  } = useVimGame();

  return (
    <>
      {gameState === 'DIALOGUE' && (
        <DialogueScreen key={currentLevel.id} dialogue={currentLevel.introDialogue} onComplete={startPlaying} />
      )}
    {/* Existing layout retained while the development baseline is stabilized. */}
    <div style={gameState === 'DIALOGUE' ? { display: 'none' } : undefined} className="min-h-screen w-full bg-[#282c34] text-[#abb2bf] font-sans flex flex-col items-center py-10 selection:bg-[#e06c75] selection:text-white">

      {/* Centered Flashcard Container */}
      <div className="w-full max-w-4xl flex flex-col gap-8 px-4 flex-grow">

        {/* Header: Level Title & Controls */}
        <header className="flex items-center justify-between">
          <h1 className="text-3xl font-bold text-[#e06c75] tracking-tight">
            Level {currentLevelIndex + 1}
          </h1>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setLevel(currentLevelIndex - 1)}
              disabled={currentLevelIndex === 0}
              className="p-2 text-[#abb2bf] bg-[#2c313a] border border-[#181a1f] hover:bg-[#3e4451] rounded transition-colors disabled:opacity-30 disabled:hover:bg-[#2c313a] shadow-sm"
              title="Previous Level"
            >
              <ChevronLeft size={24} />
            </button>

            <LevelSelector
              currentLevel={currentLevel}
              onSelectLevel={setLevel}
              bestScores={bestScores}
              unlockedLevels={unlockedLevels}
            />

            <button
              onClick={() => {
                if (currentLevelIndex < levels.length - 1 && unlockedLevels.includes(levels[currentLevelIndex + 1].id)) {
                  setLevel(currentLevelIndex + 1);
                }
              }}
              disabled={currentLevelIndex >= levels.length - 1 || !unlockedLevels.includes(levels[currentLevelIndex + 1]?.id)}
              className="p-2 text-[#abb2bf] bg-[#2c313a] border border-[#181a1f] hover:bg-[#3e4451] rounded transition-colors disabled:opacity-30 disabled:hover:bg-[#2c313a] shadow-sm"
              title="Next Level"
            >
              <ChevronRight size={24} />
            </button>

            <div className="w-px h-6 bg-[#3e4451] mx-2"></div>

            <button
              onClick={resetLevel}
              className="p-2 text-[#e06c75] bg-[#2c313a] border border-[#181a1f] hover:bg-[#3e4451] rounded transition-colors shadow-sm"
              title="Reset Level"
            >
              <RefreshCw size={20} />
            </button>
          </div>
        </header>

        {/* Goal Description (Minimal text) */}
        <div className="text-xl text-white font-medium text-center">
          {currentLevel.goal}
        </div>

        {/* Comparison Area: Side-by-Side Layout */}
        <main className="grid grid-cols-2 gap-8 w-full">

          {/* Target Code (Reference) */}
          <div className="flex flex-col gap-2">
            <div className="flex items-center justify-between text-xs font-bold tracking-wider text-[#5c6370] uppercase">
              <span>Target State</span>
              <span>Read-only</span>
            </div>
            <div className="h-64 rounded bg-[#21252b] border border-[#181a1f] overflow-hidden shadow-sm">
              <TargetArea
                targetText={currentLevel.targetText}
              />
            </div>
          </div>

          {/* Editor (Active) */}
          <div className="flex flex-col gap-2 relative">
            <div className="flex items-center justify-between text-xs font-bold tracking-wider text-[#98c379] uppercase">
              <span>Your Editor</span>
              <span>Vim Mode</span>
            </div>

            <div className="h-64 rounded bg-[#21252b] border border-[#181a1f] overflow-hidden shadow-lg relative">
              <EditorArea
                key={editorSession}
                disabled={gameState !== 'PLAYING' || isCheatSheetOpen}
                initialContent={editorContent}
                targetText={currentLevel.targetText}
                onCodeChange={onCodeChange}
                onKeystroke={onKeystroke}
              />


            </div>
          </div>
        </main>

        {/* Minimal Footer / Status */}
        <footer className="flex items-center justify-between border-t border-[#3e4451] pt-6 mt-4">
          <div className="flex items-center gap-2">
            <button
              onClick={replayDialogue}
              className="h-9 px-3 text-sm font-medium text-[#abb2bf] bg-[#2c313a] border border-[#3e4451] rounded-md hover:bg-[#3e4451] hover:text-white transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#61afef]"
            >
              Show Instructions
            </button>

            <button
              onClick={() => setIsCheatSheetOpen(true)}
              className="w-9 h-9 flex items-center justify-center text-base font-semibold text-[#98c379] bg-[#2c313a] border border-[#3e4451] rounded-md hover:bg-[#3e4451] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#61afef]"
              title="Vim Command Dictionary"
            >
              ?
            </button>
          </div>

          <StatusBar
            mode="NORMAL"
            keystrokes={keystrokes}
            bestScore={bestScores[currentLevel.id]}
          />
        </footer>

      </div>

      {/* Put Vimmy in the dead space at the bottom of the screen */}
      <div className="w-full max-w-4xl flex justify-center mt-8 min-h-[240px]">
        {!isCleared && (
          <CharacterGuide
            message={characterMessage}
            isVisible={isCharacterVisible}
            onClose={closeCharacterGuide}
          />
        )}
      </div>

      <CheatSheetModal 
        isOpen={isCheatSheetOpen} 
        onClose={() => setIsCheatSheetOpen(false)} 
      />

      <LevelClearOverlay
        keystrokes={keystrokes}
        bestScore={bestScores[currentLevel.id]}
        par={currentLevel.par}
        onRetry={resetLevel}
        isVisible={isCleared}
        onNextLevel={() => {
          nextLevel();
        }}
        hasNextLevel={currentLevelIndex < levels.length - 1}
        successMessage={characterMessage}
      />
    </div>
    </>
  );
};

export default App;
