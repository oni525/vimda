import { splitKeystrokes } from '../curriculum/keystrokes.ts';
import { makeChallenges, type Exercise } from '../curriculum/practice/exercise.ts';

export interface Draft extends Omit<Exercise, 'keys' | 'label'> {
    label: string;
    explanation: string;
    reference: string;
    shortest: string;
    baseline: string;
}

export const draftKey = 'vimda.tester.draft.v1';

export function newDraft(date: string): Draft {
    return { id: date, title: '', label: '', start: '', goal: '', task: '', clue: '', hint: '', takeaway: '',
        reference: '', shortest: '', baseline: '', explanation: '' };
}

export function decodeDraft(raw: string, date: string): Draft {
    const data = JSON.parse(raw);
    const result = newDraft(date);
    for (const key of Object.keys(result) as (keyof Draft)[]) {
        if (key === 'baseline' && data?.baseline === undefined) continue;
        if (typeof data?.[key] !== 'string') throw Error('Invalid draft');
        result[key] = data[key];
    }
    return result;
}

export function encodeKeys(keys: string[]): string | undefined {
    const tokens = keys.map(key => {
        if (key === 'Esc' || key === 'Enter') return '<' + key + '>';
        return key.replace(/^Ctrl\+([ravx])$/, '<C-$1>');
    });
    const sequence = tokens.join('');
    const parsed = splitKeystrokes(sequence);
    if (tokens.length && tokens.length === parsed.length && parsed.every((key, i) => key === tokens[i])) return sequence;
}

export function editDraft(draft: Draft, key: keyof Draft, value: string): Draft {
    if (draft[key] === value) return draft;
    if (key === 'start' || key === 'goal') {
        return { ...draft, [key]: value, reference: '', shortest: '', baseline: '', explanation: '' };
    }
    return { ...draft, [key]: value };
}

export function makeTrial(exercise: Draft) {
    const [lesson] = makeChallenges([{ ...exercise, id: 'author-preview', keys: exercise.reference || exercise.shortest }],
        { chapterId: 1, chapter: '試遊' });
    return lesson;
}

export function exportPuzzle({ reference, shortest, explanation, baseline, ...exercise }: Draft) {
    const data: Exercise = { ...exercise, label: exercise.label.trim() || exercise.title, keys: reference };
    const shorterRoutes = shortest ? { ['daily.' + exercise.id]: { steps: [shortest], explanation } } : {};
    return JSON.stringify({ exercise: data, shorterRoutes, ...(baseline && { baseline }) }, null, 2);
}
