import { test } from 'node:test';
import assert from 'node:assert/strict';
import { commandsFor, splitKeystrokes } from '../src/features/curriculum/keystrokes.ts';
import { allLessons } from '../src/features/curriculum/lessons.ts';
import { shorterRoutes } from '../src/features/curriculum/shortest.ts';

// Only the syntax used in the lesson data. Vim itself checks the resulting
// document and cursor. Here we need to distinguish e.g. the n in "in<Esc>"
// from the search command n and the 2 in r2 from a repeat count.
function referenceCommands(sequence: string) {
    const keys = splitKeystrokes(sequence);
    const commands = new Set<string>();
    let visual = false;
    let index = 0;
    function take() {
        assert.ok(index < keys.length, `Incomplete reference: ${sequence}`);
        return keys[index++];
    }
    while (index < keys.length) {
        let count = '';
        if (/^[1-9]$/.test(keys[index])) {
            while (/^\d$/.test(keys[index])) count += take();
        }
        let command = take();
        if (command === '/') {
            while (take() !== '<Enter>') { /* search text */ }
            command = 'search';
        } else if (command === '<C-r>') command = 'Ctrl+r';
        else if (command === '<Esc>') command = 'Esc';
        else if (command === 'g') command += take();
        else if (!visual && /^[dcy]$/.test(command)) {
            command += take();
            if (/^[dcy][iaft]$/.test(command)) command += take();
        }

        const operand = /^[rft]$/.test(command) ? take() : '';
        if (count) {
            const repeat = commandsFor(count + command + operand, true).find(name => name.startsWith('count'));
            assert.ok(repeat, `Unrecognized count in ${sequence}`);
            commands.add(repeat);
        }
        commands.add(command);
        if (command === 'v' || command === 'V') visual = true;
        if (command === 'Esc' || /^[dcy<>]$/.test(command)) visual = false;
        if (/^[iaIAoOs]$/.test(command) || command.startsWith('c')) {
            while (take() !== '<Esc>') { /* inserted text */ }
            commands.add('Esc');
        }
    }
    assert.ok(!visual, `Selection still active in ${sequence}`);
    return commands;
}

test('reference hints and practice use only operations taught by that point', () => {
    const taught = new Set<string>();
    for (const lesson of allLessons) {
        const { id, introducedCommands, completion, referenceSolutions } = lesson;
        if (lesson.kind !== 'guided') assert.deepEqual(introducedCommands, [], id);
        for (const command of introducedCommands) {
            assert.ok(!taught.has(command), `${id} reintroduces ${command}`);
            taught.add(command);
        }
        assert.ok(referenceSolutions[0], id);
        assert.equal(lesson.hints[2], referenceSolutions[0], id);
        const used = referenceCommands(referenceSolutions[0]);
        for (const command of used) assert.ok(taught.has(command), `${id} uses untaught ${command}`);
        for (const command of [...introducedCommands, ...completion.requiredCommands]) {
            assert.ok(used.has(command), `${id} reference omits ${command}`);
        }
    }
});

test('shorter routes still include the operations required in guided lessons', () => {
    for (const lesson of allLessons) {
        const route = shorterRoutes[lesson.id];
        if (!route || lesson.kind !== 'guided') continue;
        const used = referenceCommands(route.steps.join(''));
        for (const required of lesson.completion.requiredCommands) {
            assert.ok(used.has(required), `${lesson.id} omits ${required}`);
        }
    }
});

test('reference validation detects counts and text objects without counting literal inputs', () => {
    assert.deepEqual([...referenceCommands('in<Esc>r2/ciw<Enter>')], ['i', 'Esc', 'r', 'search']);
    assert.deepEqual([...referenceCommands('v2ld')], ['v', 'countMove', 'l', 'd']);
    assert.deepEqual([...referenceCommands('ci(new<Esc>')], ['ci(', 'Esc']);
});

test('editor command tracking distinguishes a prefix count from repeated keys and operands', () => {
    for (const [keys, count] of [
        ['2j', 'countMove'], ['2dd', 'countDelete'], ['4x', 'countX'],
        ['2s', 'countSubstitute'], ['2r-', 'countReplace'], ['2f,', 'countFind'],
    ]) {
        assert.ok(commandsFor(keys, true).includes(count), keys);
        assert.ok(!commandsFor(keys.slice(1), true).includes(count), keys);
        assert.deepEqual(commandsFor(keys, false), []);
    }
    assert.deepEqual(commandsFor('x', true).concat(commandsFor('x', true)), ['x', 'x']);
    assert.deepEqual(commandsFor('r2', true), ['r2', 'r']);
    assert.deepEqual(commandsFor('0', true), ['0']);
});

test('named registers preserve the underlying command and count, macro names are not commands', () => {
    assert.deepEqual(commandsFor('"ayy', true), ['yy']);
    assert.deepEqual(commandsFor('"bp', true), ['p']);
    assert.deepEqual(commandsFor('"add', true), ['dd']);
    assert.deepEqual(commandsFor('"a2dd', true), ['dd', 'countDelete']);
    assert.deepEqual(commandsFor('2@x', true), ['@x']);
    assert.deepEqual(commandsFor('qx', true), ['qx']);
});
