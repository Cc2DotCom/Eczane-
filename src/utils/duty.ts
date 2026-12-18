/**
 * Nöbet günü sabah 09:00'da değişir (e-Devlet listelerinde nöbet 09:00'da biter). Gece 03:00'te bakan biri hâlâ
 * önceki günün nöbetçisini görmeli. Biçim YYYY-AA-GG; scripts/update-duty.mjs ile aynı kural.
 */
const SHIFT_HOUR = 9;
const SHIFT_MINUTE = 0;

export function dutyDayKey(now = new Date()): string {
  const d = new Date(now);
  if (d.getHours() < SHIFT_HOUR || (d.getHours() === SHIFT_HOUR && d.getMinutes() < SHIFT_MINUTE)) {
    d.setDate(d.getDate() - 1);
  }
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

export function dutyDayLabel(now = new Date()): string {
  const fmt = new Intl.DateTimeFormat('tr-TR', { day: 'numeric', month: 'long', weekday: 'long' });
  return fmt.format(now);
}

/** "2026-10-20T19:00:00+03:00", "2026-10-21T09:00:00+03:00" → "19:00 – yarın 09:00" */
export function dutyWindow(start?: string | null, end?: string | null): string | null {
  if (!start || !end) return null;
  const time = (iso: string) => iso.slice(11, 16);
  const sameDay = start.slice(0, 10) === end.slice(0, 10);
  return `${time(start)} – ${sameDay ? '' : 'ertesi gün '}${time(end)}`;
}

const trDate = (d: Date) =>
  new Intl.DateTimeFormat('tr-TR', { day: 'numeric', month: 'long', timeZone: 'Europe/Istanbul' }).format(d);

/** "2026-12-17" → "17 Aralık" */
export function dayLabel(day: string): string {
  return trDate(new Date(`${day}T12:00:00+03:00`));
}

/** Listenin resmi kaynaktan alındığı an: "bugün 15:54" ya da "17 Aralık 15:54" */
export function updatedLabel(iso: string, now = new Date()): string {
  const d = new Date(iso);
  const time = new Intl.DateTimeFormat('tr-TR', { hour: '2-digit', minute: '2-digit', timeZone: 'Europe/Istanbul' }).format(d);
  return `${trDate(d) === trDate(now) ? 'bugün' : trDate(d)} ${time}`;
}

/** Günün saatine göre sıcak bir selam. */
export function greeting(now = new Date()): string {
  const h = now.getHours();
  if (h >= 5 && h < 11) return 'Günaydın';
  if (h >= 11 && h < 17) return 'İyi günler';
  if (h >= 17 && h < 22) return 'İyi akşamlar';
  return 'İyi geceler';
}

export function relativeTime(ts: number, now = Date.now()): string {
  const min = Math.round((now - ts) / 60000);
  if (min < 1) return 'az önce';
  if (min < 60) return `${min} dk önce`;
  const h = Math.round(min / 60);
  return `${h} sa önce`;
}
