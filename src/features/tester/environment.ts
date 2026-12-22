export const tester = typeof window !== 'undefined' && import.meta.env.DEV &&
    import.meta.env.MODE === 'tester' && location.port === '5263';
const query = typeof window !== 'undefined' ? new URLSearchParams(location.search) : null;
export const participant = !!query?.has('study');
const params = tester ? query : null;
export const firstVisit = participant || !!params?.has('first');
export const unlockAll = tester && !firstVisit && !params?.has('locked');
export const previewDate = params?.get('date');

// A first visit lasts only until reload, even if the player completes a chapter.
function temporaryStorage() {
    const data = new Map<string, string>();
    return {
        getItem: (key: string) => data.get(key) ?? null,
        setItem: (key: string, value: string) => { data.set(key, value); },
        removeItem: (key: string) => { data.delete(key); },
    };
}
const temporary = firstVisit ? temporaryStorage() : null;
export function learningStorage() {
    return temporary ?? window.localStorage;
}
