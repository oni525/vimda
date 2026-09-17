export interface Frame { text: string; cursor: number; mode: string; key: string; changed: number[] }
export interface Route { label: string; frames: Frame[] }
export interface Comparison { id: string; title: string; goal: string; explanation: string; routes: [Route, Route] }

// Curated per-keystroke recordings, not a second Vim implementation.
function recording(text: string) {
    const frames: Frame[] = [{ text, cursor: 0, mode: 'NORMAL', key: '', changed: [] }];
    return {
        frames,
        key(key: string, patch: Partial<Omit<Frame, 'key'>> = {}) {
            frames.push({ ...frames[frames.length - 1], changed: [], ...patch, key });
        },
    };
}
function replacements(repeated: boolean): [Route, Route] {
    const start = repeated ? 'old old old' : 'old';
    const simple = recording(start);
    let text = start;
    if (repeated) {
        simple.frames[0].mode = 'TEXT';
        let cursor = 0;
        for (let word = 0; word < 3; word++) {
            // Ordinary text editing starts with a caret, without Vim mode switches.
            for (let step = 0; step < (word === 0 ? 3 : 4); step++) {
                simple.key('→', { cursor: ++cursor });
            }
            for (let step = 0; step < 3; step++) {
                text = text.slice(0, cursor - 1) + text.slice(cursor);
                simple.key('Backspace', { text, cursor: --cursor });
            }
            for (const char of 'new') {
                text = text.slice(0, cursor) + char + text.slice(cursor);
                simple.key(char, { text, cursor: ++cursor, changed: [cursor - 1] });
            }
        }
    } else {
        let text = start;
        for (let word = 0; word < (repeated ? 3 : 1); word++) {
            const offset = word * 4;
            for (let char = 0; char < 3; char++) {
                const cursor = offset + char;
                simple.key('r', { mode: '置換待ち' });
                text = text.slice(0, cursor) + 'new'[char] + text.slice(cursor + 1);
                simple.key('new'[char], { text, cursor, mode: 'NORMAL', changed: [cursor] });
                if (char < 2) simple.key('l', { cursor: cursor + 1 });
            }
            if (word < (repeated ? 2 : 0)) {
                simple.key('l', { cursor: offset + 3 });
                simple.key('l', { cursor: offset + 4 });
            }
        }
    }
    const grouped = recording(start);
    grouped.key('c', { mode: '範囲待ち' });
    grouped.key('i', { mode: '対象待ち' });
    grouped.key('w', { text: start.slice(3), cursor: 0, mode: 'INSERT' });
    for (let char = 0; char < 3; char++) {
        grouped.key('new'[char], { text: 'new'.slice(0, char + 1) + start.slice(3), cursor: char + 1, changed: [char] });
    }
    grouped.key('Esc', { cursor: 2, mode: 'NORMAL' });
    if (repeated) {
        grouped.key('w', { cursor: 4 });
        grouped.key('.', { text: 'new new old', cursor: 6, changed: [4, 5, 6] });
        grouped.key('w', { cursor: 8 });
        grouped.key('.', { text: 'new new new', cursor: 10, changed: [8, 9, 10] });
    }
    return [{ label: repeated ? 'いつもの編集' : '一文字ずつ操作', frames: simple.frames }, { label: 'まとまりで操作', frames: grouped.frames }];
}
const moveSimple = recording('red blue');
for (let cursor = 1; cursor <= 4; cursor++) moveSimple.key('l', { cursor });
const moveGrouped = recording('red blue');
moveGrouped.key('w', { cursor: 4 });
const deleteSimple = recording('red blue');
for (let i = 1; i <= 4; i++) deleteSimple.key('x', { text: 'red blue'.slice(i), cursor: 0 });
const deleteGrouped = recording('red blue');
deleteGrouped.key('d', { mode: '範囲待ち' });
deleteGrouped.key('w', { text: 'blue', mode: 'NORMAL' });

export const comparisons: Comparison[] = [
    { id: 'repeat', title: '同じ修正を繰り返す', goal: 'old old old → new new new', explanation: '左は右矢印で移動し、Backspaceで消してnewを入力。右はciwで単語を変更し、wと.で繰り返します。', routes: replacements(true) },
    { id: 'move', title: '単語へ移動', goal: 'red blue の b へ移動', explanation: 'lで一文字ずつ進む方法と、wで次の単語の先頭へ進む方法。同じ位置に到着します。', routes: [{ label: '一文字ずつ操作', frames: moveSimple.frames }, { label: 'まとまりで操作', frames: moveGrouped.frames }] },
    { id: 'delete', title: '単語を削除', goal: 'red blue → blue', explanation: 'xを4回押す方法と、dとwを組み合わせる方法。この例ではredと後ろの空白が削除されます。', routes: [{ label: '一文字ずつ操作', frames: deleteSimple.frames }, { label: 'まとまりで操作', frames: deleteGrouped.frames }] },
    { id: 'change', title: '単語を書き換える', goal: 'old → new', explanation: 'rで各文字を置き換える方法と、ciwで単語全体を変更する方法。この短い例では1打鍵の差ですが、単語の長さが違っても同じ考え方で変更できます。', routes: replacements(false) },
];
