export const BASE_MONDAY = new Date(2026, 11, 28); // Mon 28 Dec 2026 -> Matches mockup S1
export const DEFAULT_SELECTED_DATE = '2026-12-29'; // Tue 29 Dec 2026 -> Matches mockup MAR 29 DIC

const MONTHS_SHORT = [
  'ENE',
  'FEB',
  'MAR',
  'ABR',
  'MAY',
  'JUN',
  'JUL',
  'AGO',
  'SEP',
  'OCT',
  'NOV',
  'DIC',
];

const DAYS_LETTER = ['D', 'L', 'M', 'M', 'J', 'V', 'S'];
const DAYS_SHORT = ['DOM', 'LUN', 'MAR', 'MIÉ', 'JUE', 'VIE', 'SÁB'];
const DAYS_FULL = [
  'Domingo',
  'Lunes',
  'Martes',
  'Miércoles',
  'Jueves',
  'Viernes',
  'Sábado',
];

export function formatDateKey(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function parseDateKey(dateKey: string): Date {
  const [y, m, d] = dateKey.split('-').map(Number);
  return new Date(y, (m || 1) - 1, d || 1);
}

export function addDays(date: Date, days: number): Date {
  const copy = new Date(date.getFullYear(), date.getMonth(), date.getDate());
  copy.setDate(copy.getDate() + days);
  return copy;
}

export interface WeekDayInfo {
  dateKey: string;
  letter: string;
  shortName: string;
  fullName: string;
  dayNumber: number;
  monthShort: string;
  date: Date;
}

export function getWeekDays(weekOffset: number): WeekDayInfo[] {
  const start = addDays(BASE_MONDAY, weekOffset * 7);
  return Array.from({ length: 7 }, (_, i) => {
    const date = addDays(start, i);
    const dow = date.getDay();
    return {
      dateKey: formatDateKey(date),
      letter: DAYS_LETTER[dow],
      shortName: DAYS_SHORT[dow],
      fullName: DAYS_FULL[dow],
      dayNumber: date.getDate(),
      monthShort: MONTHS_SHORT[date.getMonth()],
      date,
    };
  });
}

export function formatWeekRangeLabel(weekOffset: number): string {
  const days = getWeekDays(weekOffset);
  const first = days[0];
  const last = days[6];
  const weekNum = weekOffset + 1;
  const weekLabel = weekNum >= 1 ? `S${weekNum}` : `S${weekNum}`;
  return `${first.dayNumber} ${first.monthShort} — ${last.dayNumber} ${last.monthShort}, ${weekLabel}`;
}

export function formatSelectedDayBanner(dateKey: string): string {
  const date = parseDateKey(dateKey);
  const dow = DAYS_SHORT[date.getDay()];
  const day = date.getDate();
  const month = MONTHS_SHORT[date.getMonth()];
  return `${dow} ${day} ${month}`;
}
