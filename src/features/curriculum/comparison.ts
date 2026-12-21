import type { Attempt } from './engine.ts';
import type { Lesson } from './types.ts';
import { solutionKeys } from './shortest.ts';

export function recordGain(lesson: Lesson, attempt: Attempt) {
    if (!attempt.cleared || attempt.externalInput ||
        (attempt.previousBest !== undefined && attempt.keystrokes >= attempt.previousBest)) return 0;
    return Math.max(0, solutionKeys(lesson).shortest.length - attempt.keystrokes);
}

export function matchesBest(attempt: Attempt, bestKeys?: string[]) {
    return !attempt.externalInput && bestKeys?.length === attempt.keyHistory.length &&
        bestKeys.every((key, index) => key === attempt.keyHistory[index]);
}
