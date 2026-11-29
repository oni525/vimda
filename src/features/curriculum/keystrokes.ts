export function splitKeystrokes(sequence: string): string[] {
    return sequence.match(/<(?:Esc|Enter|C-r)>|[^]/gu) ?? [];
}
