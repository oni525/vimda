import { basicLevels } from './01_basic';
import { intermediateLevels } from './02_intermediate';
import { exerciseLevels } from './03_exercises';
import { advancedLevels } from './04_advanced';
import { expertLevels } from './05_expert';

export * from './types';

// Combine all levels and sort them automatically by ID
export const levels = [
    ...basicLevels,
    ...intermediateLevels,
    ...exerciseLevels,
    ...advancedLevels,
    ...expertLevels
].sort((a, b) => a.id - b.id);
