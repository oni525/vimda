// Restrict Ex to edits within the puzzle. A global command has its own command tail.
export function supportedEx(input: string): boolean {
    if (/[\r\n]/.test(input)) return false;
    const command = input.trimStart().replace(/^(?:%|'<,'>|(?:\d+|[.$])(?:,(?:\d+|[.$]))?)\s*/, '');
    if (/^sort!?([ ]+[inru]+)?$/.test(command)) return true;
    const global = /^(?:g(?:lobal)?!?|v(?:global)?)\/(?:\\.|[^/\\])*\//.exec(command);
    const edit = global ? command.slice(global[0].length).trimStart() : command;
    if (/^d(?:elete)?$/.test(edit)) return true;
    // A replacement may be empty. Its final separator is optional without flags.
    return /^s(?:ubstitute)?([/#;])(?:\\.|(?!\1)[^\\])*\1(?:\\.|(?!\1)[^\\])*(?:\1[giI]*)?$/.test(edit);
}
