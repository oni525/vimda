import { splitKeystrokes } from '../keystrokes.ts';
import type { Lesson } from '../types.ts';

export interface Exercise {
    id: string;
    title: string;
    label?: string;
    start: string;
    goal: string;
    task: string;
    clue: string;
    hint: string;
    takeaway: string;
    keys: string;
}

export function makeChallenges(exercises: Exercise[], group: { chapterId: number; chapter: string; language?: 'cpp' }): Lesson[] {
    return exercises.map((exercise, index) => ({
        id: `practice.${exercise.id}`,
        revision: 1,
        order: index + 1,
        ...group,
        title: exercise.title,
        kind: 'golf',
        prerequisites: [],
        objectives: exercise.task,
        introducedCommands: [],
        initialState: { text: exercise.start, cursor: 0, mode: 'NORMAL', selection: null },
        checkpoints: [{ text: exercise.goal, mode: 'NORMAL', label: exercise.label ?? '目標のコードにして、Normalに戻る' }],
        completion: { requiredCommands: [] },
        intro: exercise.task,
        hints: [exercise.clue, exercise.hint, exercise.keys],
        feedback: exercise.takeaway,
        referenceSolutions: [exercise.keys],
        scoringPolicy: 'golf',
        par: splitKeystrokes(exercise.keys).length,
    }));
}
