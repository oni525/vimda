import { useSyncExternalStore } from 'react';

export type KeyboardLayout = 'abc' | 'qwerty';
const preference = 'vimGolfKeyboardLayout';
const listeners = new Set<() => void>();
function read(): KeyboardLayout {
    try { return localStorage.getItem(preference) === 'qwerty' ? 'qwerty' : 'abc'; }
    catch { return 'abc'; }
}
let layout = read();

function subscribe(listener: () => void) {
    listeners.add(listener);
    return () => { listeners.delete(listener); };
}

function select(value: KeyboardLayout) {
    layout = value;
    try { localStorage.setItem(preference, value); } catch { /* Keep the session preference. */ }
    listeners.forEach(listener => listener());
}

export function useKeyboardLayout() {
    return [useSyncExternalStore(subscribe, () => layout), select] as const;
}
