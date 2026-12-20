import { test } from 'node:test';
import assert from 'node:assert/strict';
import { advanced, basics, commandLabels, findCommands } from '../src/features/curriculum/dictionary.ts';
import { commandKeys, readUsage, taught } from '../src/features/curriculum/learning.ts';
import { commandsFor } from '../src/features/curriculum/keystrokes.ts';
import { courses } from '../src/features/curriculum/lessons.ts';

test('each learning record links to its lesson and a dictionary entry', () => {
    for (const { key, course, lesson, index } of taught) {
        assert.equal(courses[course].lessons[index], lesson);
        const sections = course === 'advanced' ? advanced : basics;
        const labels = sections.flatMap(section => section.commands.flatMap(entry => entry.key.split(' / ')));
        const label = key === 'search' ? '/語句 → Enter' : commandLabels[key] ?? key;
        assert.ok(labels.includes(label), label);
    }
});

test('dictionary includes count patterns, alternate routes and advanced search syntax', () => {
    const keys = [...basics, ...advanced].flatMap(section => section.commands.flatMap(entry => entry.key.split(' / ')));
    for (const key of ['{数字}j', '{数字}dd', '{数字}r{文字}', '{数字}f{文字}', '{数字}x', '{数字}s',
        'W', 'F{文字}', 'X', 'C', 'dj', 'ye', 'dt{文字}', '>j', '{数字}P', '{数字}a', '{数字}i',
        'g Ctrl+x', '[0-9]', '\\d', '\\r', '\\1', ':sort', ':g/…/s']) {
        assert.ok(keys.includes(key), key);
    }
    assert.ok(findCommands('マクロ', false).some(s => s.commands.some(c => c.key === '@@')));
    assert.ok(findCommands('ctrl + v', false).some(s => s.title === '矩形選択'));
    assert.ok(findCommands('ciw', true).some(s => s.commands.some(c => c.key === 'ciw')));
});

test('usage groups macro names, preserves register operations and strips search and Ex text', () => {
    assert.deepEqual(commandKeys(['qz']), ['qa']);
    assert.deepEqual(commandKeys(['@b']), ['@a']);
    assert.deepEqual(commandKeys(['p', '"0']), ['p', '"0']);
    assert.deepEqual(commandKeys(commandsFor(':%s/secret/other/gEnter', true)), [':%s']);
    assert.deepEqual(commandKeys(commandsFor(':g/^foo/s/a/b/Enter', true)), [':g']);
    assert.deepEqual(commandKeys(commandsFor('/secretEnter', true)), ['search']);
    assert.deepEqual(commandKeys(commandsFor(':s/foo/bar/Esc', true)), []);
    const entry = { count: 3, last: 123 };
    assert.deepEqual(readUsage({ '@a': entry, ':v': entry, secret: entry }), { '@a': entry, ':v': entry });
});
