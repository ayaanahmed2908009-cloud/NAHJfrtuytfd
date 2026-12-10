import type { PublicSession } from "@shared/schema";

export const PROGRAM_STYLES: Record<string, { ar: string; en: string; color: string }> = {
  nahjak: { ar: "نهجك", en: "Nahjak", color: "#4B8BFF" },
  resala: { ar: "رسالة", en: "Resala", color: "#F5C842" },
  badir: { ar: "بادر", en: "Badir", color: "#22C55E" },
};

const TZ = "Asia/Riyadh";

function locale(language: string) {
  // Force the Gregorian calendar; plain "ar-SA" defaults to Hijri.
  return language === "ar" ? "ar-SA-u-ca-gregory" : "en-GB";
}

export function formatSessionDate(s: Pick<PublicSession, "sessionDate">, language: string) {
  return new Date(`${s.sessionDate}T12:00:00+03:00`).toLocaleDateString(locale(language), {
    weekday: "long", day: "numeric", month: "long", year: "numeric", timeZone: TZ,
  });
}

function formatTime(date: string, time: string, language: string) {
  return new Date(`${date}T${time}:00+03:00`).toLocaleTimeString(language === "ar" ? "ar-SA" : "en-US", {
    hour: "numeric", minute: "2-digit", timeZone: TZ,
  });
}

export function formatSessionTime(s: Pick<PublicSession, "sessionDate" | "startTime" | "endTime">, language: string) {
  return `${formatTime(s.sessionDate, s.startTime, language)} – ${formatTime(s.sessionDate, s.endTime, language)}`;
}

export function pick<T>(language: string, ar: T, en: T): T {
  return language === "ar" ? ar || en : en || ar;
}

export function youtubeId(url: string): string | null {
  const m = url.match(/(?:youtube\.com\/(?:watch\?v=|shorts\/|embed\/)|youtu\.be\/)([\w-]{6,})/);
  return m ? m[1] : null;
}
