export function splitKeystrokes(sequence: string): string[] {
    return sequence.match(/<(?:Esc|Enter|C-[ravx])>|[^]/gu) ?? [];
}

// Called once the Vim editor has finished a command. Keep the count's meaning
// as well as the base operation, e.g. 2r- is counted, but r2 is not.
export function commandsFor(buffer: string, executed: boolean): string[] {
    if (!executed || !buffer) return [];
    if (buffer.startsWith('/')) return buffer.endsWith('Enter') ? ['search'] : [];
    if (buffer.startsWith(':')) {
        if (!buffer.endsWith('Enter')) return [];
        const command = buffer.slice(1, -5).trimStart();
        if (/^g(?:lobal)?!?\//.test(command)) return [':g'];
        if (/^v(?:global)?\//.test(command)) return [':v'];
        if (/^%?s(?:ubstitute)?[/#;]/.test(command)) return [command.startsWith('%') ? ':%s' : ':s'];
        return [];
    }
    // A named register changes the source or destination, not the operation.
    const operation = buffer.replace(/^([1-9]\d*)?"[a-zA-Z0-9_]/, '$1');
    const clean = operation.replace(/^[1-9]\d*/, '');
    const result = [clean];
    if (/^r.$/.test(clean)) result.push('r');
    if (/^f.$/.test(clean)) result.push('f');
    if (/^t.$/.test(clean)) result.push('t');
    if (clean !== operation) {
        if (/^[hjklwbe]$/.test(clean)) result.push('countMove');
        if (clean === 'dd') result.push('countDelete');
        if (clean === 'x') result.push('countX');
        if (clean === 's') result.push('countSubstitute');
        if (/^r.$/.test(clean)) result.push('countReplace');
        if (/^f.$/.test(clean)) result.push('countFind');
    }
    return result;
}
