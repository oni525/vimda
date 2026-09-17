import { EditorView } from '@codemirror/view';
import { HighlightStyle, syntaxHighlighting } from '@codemirror/language';
import { tags as t } from '@lezer/highlight';

const vscodeDarkTheme = EditorView.theme({
    "&": {
        color: "#d4d4d4",
        backgroundColor: "#21252b",
    },
    ".cm-content": {
        fontFamily: "Menlo, Monaco, 'Courier New', monospace",
        caretColor: "#528bff"
    },
    "&.cm-focused .cm-cursor": {
        borderLeftColor: "#528bff"
    },
    ".cm-activeLine": {
        backgroundColor: "#2c313a"
    },
    ".cm-gutters": {
        backgroundColor: "#21252b",
        color: "#858585",
        border: "none"
    },
    ".cm-activeLineGutter": {
        backgroundColor: "#2c313a",
        color: "#c6c6c6"
    }
}, { dark: true });

const vscodeHighlightStyle = HighlightStyle.define([
    { tag: t.keyword, color: "#c586c0" },
    { tag: t.operator, color: "#d4d4d4" },
    { tag: t.special(t.variableName), color: "#dcdcaa" },
    { tag: t.typeName, color: "#4ec9b0" },
    { tag: t.atom, color: "#dcdcaa" },
    { tag: t.number, color: "#b5cea8" },
    { tag: t.definition(t.variableName), color: "#9cdcfe" },
    { tag: t.string, color: "#ce9178" },
    { tag: t.special(t.string), color: "#ce9178" },
    { tag: t.comment, color: "#6a9955" },
    { tag: t.variableName, color: "#9cdcfe" },
    { tag: t.tagName, color: "#569cd6" },
    { tag: t.bracket, color: "#808080" },
    { tag: t.meta, color: "#569cd6" },
    { tag: [t.function(t.variableName), t.definition(t.function(t.variableName))], color: "#dcdcaa" },
    { tag: t.className, color: "#4ec9b0" },
    { tag: t.definition(t.typeName), color: "#4ec9b0" }
]);

export const vscodeDark = [
    vscodeDarkTheme,
    syntaxHighlighting(vscodeHighlightStyle)
];
