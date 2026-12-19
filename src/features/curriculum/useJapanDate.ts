import { useEffect, useState } from 'react';
import { japanDate } from './daily';

export function useJapanDate() {
    const [date, setDate] = useState(() => japanDate());
    useEffect(() => {
        let timer: ReturnType<typeof setTimeout>;
        function sync() {
            clearTimeout(timer);
            const now = Date.now();
            setDate(japanDate(now));
            timer = setTimeout(sync, 86400000 - ((now + 9 * 3600000) % 86400000));
        }
        sync();
        window.addEventListener('focus', sync);
        document.addEventListener('visibilitychange', sync);
        return () => {
            clearTimeout(timer);
            window.removeEventListener('focus', sync);
            document.removeEventListener('visibilitychange', sync);
        };
    }, []);
    return date;
}
