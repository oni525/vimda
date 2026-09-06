import { useState, useEffect, useCallback } from 'react';
import { levels, type Level } from '../data/levels/index';

export interface GameState {
    currentLevel: Level;
    currentLevelIndex: number;
    editorContent: string;
    keystrokes: number;
    isCleared: boolean;
    bestScores: Record<number, number>;
}

export const useVimGame = () => {
    const [currentLevelIndex, setCurrentLevelIndex] = useState(0);
    const [editorContent, setEditorContent] = useState(levels[0].startText);
    const [keystrokes, setKeystrokes] = useState(0);
    const [isCleared, setIsCleared] = useState(false);
    const [bestScores, setBestScores] = useState<Record<number, number>>(() => {
        const saved = localStorage.getItem('vimGolfBestScores');
        return saved ? JSON.parse(saved) : {};
    });
    const [unlockedLevels, setUnlockedLevels] = useState<number[]>(() => {
        const saved = localStorage.getItem('vimGolfUnlockedLevels');
        return saved ? JSON.parse(saved) : [1];
    });
    const [gameState, setGameState] = useState<'DIALOGUE' | 'PLAYING' | 'CLEARED'>('DIALOGUE');
    const [characterMessage, setCharacterMessage] = useState<string>('');
    const [isCharacterVisible, setIsCharacterVisible] = useState(false);

    const [shownTips, setShownTips] = useState<Set<string>>(new Set());

    const currentLevel = levels[currentLevelIndex];

    // Load saved data - REMOVED bestScores loading as it's now lazy initial state
    useEffect(() => {
        // Only loading unlockedLevels here was redundant if we lazy init, 
        // but the original code had it mixed. 
        // Actually, the original code looked like this:
        /*
        useEffect(() => {
            const savedScores = localStorage.getItem('vimGolfBestScores');
            if (savedScores) {
                setBestScores(JSON.parse(savedScores));
            }
            const savedUnlocked = localStorage.getItem('vimGolfUnlockedLevels');
            if (savedUnlocked) {
                setUnlockedLevels(JSON.parse(savedUnlocked));
            }
        }, []);
        */
        // Since I'm moving bestScores to lazy init, I should remove the bestScores part from this useEffect.
        // Wait, UnlockedLevels was ALSO lazy init in original code (lines 19-22 in step 13 view_file).
        // But then lines 35-38 loaded it AGAIN in useEffect? That seems redundant in the original code.
        // I will clean up the useEffect to be empty or remove it if it does nothing else.
        // The original useEffect loaded BOTH.
        // I will remove the useEffect entirely if both are lazy loaded.
    }, []);

    // Save unlocked levels
    useEffect(() => {
        localStorage.setItem('vimGolfUnlockedLevels', JSON.stringify(unlockedLevels));
    }, [unlockedLevels]);

    // Initial greeting
    useEffect(() => {
        if (currentLevel.dialogue) {
            setCharacterMessage(currentLevel.dialogue.start);
            setIsCharacterVisible(true);
        }
    }, [currentLevelIndex, currentLevel.dialogue]); // Added currentLevel.dialogue to dependencies

    // Initialize level
    useEffect(() => {
        // Reset state when level changes
        setEditorContent(currentLevel.startText); // Changed from targetText to startText to make sense for a game
        setKeystrokes(0);
        setIsCleared(false);
        setShownTips(new Set()); // Reset shown tips

        // Skip dialogue if level is already cleared
        const levelAlreadyCleared = bestScores[currentLevel.id] !== undefined;

        if (levelAlreadyCleared) {
            setGameState('PLAYING');
            setIsCharacterVisible(false);
        } else {
            setGameState('DIALOGUE'); // Start with dialogue
            setCharacterMessage(currentLevel.dialogue?.start || '');
            setIsCharacterVisible(false); // Hide small guide during intro dialogue
        }
    }, [currentLevel]);

    // Check win condition
    useEffect(() => {
        if (editorContent === currentLevel.targetText && !isCleared) {
            setIsCleared(true);
            const newScores = { ...bestScores };
            if (newScores[currentLevel.id] === undefined || keystrokes < newScores[currentLevel.id]) {
                newScores[currentLevel.id] = keystrokes;
                setBestScores(newScores);
                localStorage.setItem('vimGolfBestScores', JSON.stringify(newScores));
            }

            // Unlock next level
            if (currentLevelIndex < levels.length - 1) {
                const nextLevelId = levels[currentLevelIndex + 1].id;
                if (!unlockedLevels.includes(nextLevelId)) {
                    setUnlockedLevels(prev => [...prev, nextLevelId]);
                }
            }

            // Success message
            if (currentLevel.dialogue) {
                setIsCleared(true);
                setGameState('CLEARED');
                setCharacterMessage(currentLevel.dialogue.success);
                setIsCharacterVisible(true);
            }
        }
    }, [editorContent, currentLevel, keystrokes, unlockedLevels, currentLevelIndex, isCleared, bestScores]);

    const nextLevel = useCallback(() => {
        if (currentLevelIndex < levels.length - 1) {
            setCurrentLevelIndex(prev => prev + 1);
        }
    }, [currentLevelIndex]);

    const setLevel = useCallback((index: number) => {
        if (index >= 0 && index < levels.length) {
            setCurrentLevelIndex(index);
        }
    }, []);

    const resetLevel = useCallback(() => {
        setEditorContent(currentLevel.startText);
        setKeystrokes(0);
        setIsCleared(false);
        setShownTips(new Set());
        setGameState('PLAYING'); // Resetting means playing again
    }, [currentLevel.startText]);

    const onCodeChange = useCallback((value: string) => {
        setEditorContent(value);
    }, []);

    const onKeystroke = (key: string) => {
        if (gameState !== 'PLAYING') return; // Only allow input in PLAYING state

        setKeystrokes(prev => prev + 1);

        // Check for tips
        if (key && currentLevel.dialogue?.tips && currentLevel.dialogue.tips[key]) {
            setShownTips(prev => {
                if (!prev.has(key)) {
                    setCharacterMessage(currentLevel.dialogue!.tips[key]);
                    setIsCharacterVisible(true);
                    const next = new Set(prev);
                    next.add(key);
                    return next;
                }
                return prev;
            });
        }
    };

    const startPlaying = useCallback(() => {
        setGameState('PLAYING');
        setIsCharacterVisible(false); // Hide character guide when playing starts
    }, []);

    const closeCharacterGuide = useCallback(() => {
        setIsCharacterVisible(false);
    }, []);

    const replayDialogue = useCallback(() => {
        setGameState('DIALOGUE');
        setCharacterMessage(currentLevel.dialogue?.start || '');
        setIsCharacterVisible(true);
    }, [currentLevel.dialogue]);

    return {
        currentLevel,
        currentLevelIndex,
        editorContent,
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
    };
};

