// Match the number under the cursor, otherwise the next one on the same line.
export function numberChange(text: string, cursor: number, step: bigint) {
    for (const match of text.matchAll(/0[xX][\da-fA-F]+|0[bB][01]+|-?\d+/g)) {
        const token = match[0];
        const from = match.index!;
        const to = from + token.length;
        if (to <= cursor) continue;
        const base = /^0x/i.test(token) ? 16 : /^0b/i.test(token) ? 2 : /^0[0-7]+$/.test(token) ? 8 : 10;
        const prefix = base === 10 ? '' : token.slice(0, base === 8 ? 1 : 2);
        const value = BigInt(base === 8 ? '0o' + token : token) + step;
        if (base === 10) return { from, to, insert: value.toString() };
        const digits = BigInt.asUintN(64, value).toString(base).padStart(token.length - prefix.length, '0');
        const upper = base === 16 && /[A-F]/.test(token);
        return { from, to, insert: prefix + (upper ? digits.toUpperCase() : digits) };
    }
}
