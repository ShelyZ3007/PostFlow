import { parseISO, format, isBefore, isToday as _isToday, startOfDay } from 'date-fns';

export function formatDisplayDate(dateStr: string): string {
  const d = parseISO(dateStr);
  return `${d.getDate()}/${d.getMonth() + 1}`;
}

export function toDateString(date: Date): string {
  return format(date, 'yyyy-MM-dd');
}

export function isOverdue(dateStr: string): boolean {
  const d = parseISO(dateStr);
  const today = startOfDay(new Date());
  return isBefore(d, today) && !isSameDay(d, today);
}

export function isSameDay(a: Date, b: Date): boolean {
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  );
}

export function isToday(dateStr: string): boolean {
  return _isToday(parseISO(dateStr));
}

export function getTodayString(): string {
  return toDateString(new Date());
}

export function getOffsetDateString(offset: number): string {
  const d = new Date();
  d.setDate(d.getDate() + offset);
  return toDateString(d);
}
