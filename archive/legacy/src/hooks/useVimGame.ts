import { useCallback, useEffect, useReducer } from 'react';
import { levels } from '../data/levels/index';
import { createGame, readProgress, reduceGame, type Action, type GameState } from '../game/state';

const reducer = (state: GameState, action: Action) => reduceGame(state, action, levels);

export const useVimGame = () => {
    const [state, dispatch] = useReducer(reducer, undefined, () => {
        try {
            return createGame(levels, readProgress(localStorage, levels));
        } catch {
            return createGame(levels, { bestScores: {}, unlockedLevels: [levels[0].id] });
        }
    });

    useEffect(() => {
        try {
            localStorage.setItem('vimGolfBestScores', JSON.stringify(state.bestScores));
            localStorage.setItem('vimGolfUnlockedLevels', JSON.stringify(state.unlockedLevels));
        } catch {
            console.warn('Progress could not be saved; this session remains playable.');
        }
    }, [state.bestScores, state.unlockedLevels]);

    const onCodeChange = useCallback((value: string) => dispatch({ type: 'edit', value }), []);
    const onKeystroke = useCallback((value: string) => dispatch({ type: 'key', value }), []);

    return {
        ...state,
        currentLevel: levels[state.currentLevelIndex],
        isCleared: state.gameState === 'CLEARED',
        onCodeChange,
        onKeystroke,
        startPlaying: () => dispatch({ type: 'start' }),
        nextLevel: () => dispatch({ type: 'select', index: state.currentLevelIndex + 1 }),
        setLevel: (index: number) => dispatch({ type: 'select', index }),
        resetLevel: () => dispatch({ type: 'reset' }),
        closeCharacterGuide: () => dispatch({ type: 'hideGuide' }),
        replayDialogue: () => dispatch({ type: 'instructions' }),
    };
};
