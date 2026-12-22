export type Mode = 'NORMAL' | 'INSERT' | 'VISUAL' | 'VISUAL LINE' | 'VISUAL BLOCK' | 'SEARCH' | 'COMMAND' | 'PENDING';
export interface Snapshot {
    recording?: string;
    text: string;
    cursor: number;
    selection: { from: number; to: number } | null;
    mode: Mode;
}
export interface Checkpoint {
    label: string;
    text?: string;
    cursor?: number;
    selection?: { from: number; to: number } | null;
    mode: Mode;
    guidance?: { intro?: string; clue?: string; tip: string; touchTip?: string; keys: string };
}
export interface Lesson {
    legacyId?: string;
    id: string;
    revision: number;
    order: number;
    chapterId: number;
    chapter: string;
    language?: 'cpp';
    title: string;
    kind: 'guided' | 'review' | 'golf';
    discovery?: boolean;
    prerequisites: string[];
    objectives: string;
    introducedCommands: string[];
    initialState: Snapshot;
    checkpoints: Checkpoint[];
    completion: { requiredCommands: string[] };
    intro: string;
    touchIntro?: string;
    explanation?: string;
    hints: string[];
    feedback: string;
    referenceSolutions: string[];
    scoringPolicy: 'practice' | 'golf';
    par?: number;
}
export interface Observation extends Snapshot { time?: number; commands: string[]; keys: string[]; externalInput: boolean }
