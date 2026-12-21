export function offsetDate(date: string, days: number) {
    const day = new Date(date + 'T00:00:00Z');
    day.setUTCDate(day.getUTCDate() + days);
    return day.toISOString().slice(0, 10);
}

export function weekDates(date: string) {
    const monday = (new Date(date).getUTCDay() + 6) % 7;
    return Array.from({ length: 7 }, (_, index) => offsetDate(date, index - monday));
}

export function firstGap(today: string, dates: ReadonlySet<string>) {
    let date = today;
    while (dates.has(date)) date = offsetDate(date, 1);
    return date;
}
