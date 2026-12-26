export interface CountdownParts {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isPast: boolean;
}

export interface CalendarEventInput {
  id: string;
  title: string;
  description: string;
  location: string;
  startIso: string;
  endIso: string;
}

export function formatPad(value: number): string {
  const safe = Math.max(0, Math.floor(value));
  return String(safe).padStart(2, '0');
}

export function getCountdown(targetIso: string, nowMs: number = Date.now()): CountdownParts {
  const targetMs = new Date(targetIso).getTime();
  if (Number.isNaN(targetMs)) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isPast: true };
  }

  const diffMs = targetMs - nowMs;
  if (diffMs <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isPast: true };
  }

  const totalSeconds = Math.floor(diffMs / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return { days, hours, minutes, seconds, isPast: false };
}

function toIcsUtcStamp(iso: string): string {
  const date = new Date(iso);
  return date
    .toISOString()
    .replace(/[-:]/g, '')
    .replace(/\.\d{3}Z$/, 'Z');
}

function escapeIcsText(value: string): string {
  return value
    .replace(/\\/g, '\\\\')
    .replace(/\n/g, '\\n')
    .replace(/,/g, '\\,')
    .replace(/;/g, '\\;');
}

export function buildIcsContent(event: CalendarEventInput, nowIso: string = new Date().toISOString()): string {
  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Shrestha & Harsh Wedding//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    `UID:${escapeIcsText(event.id)}-shrestha-harsh-2027@wedding`,
    `DTSTAMP:${toIcsUtcStamp(nowIso)}`,
    `DTSTART:${toIcsUtcStamp(event.startIso)}`,
    `DTEND:${toIcsUtcStamp(event.endIso)}`,
    `SUMMARY:${escapeIcsText(event.title)}`,
    `DESCRIPTION:${escapeIcsText(event.description)}`,
    `LOCATION:${escapeIcsText(event.location)}`,
    'STATUS:CONFIRMED',
    'END:VEVENT',
    'END:VCALENDAR',
  ];

  return `${lines.join('\r\n')}\r\n`;
}

export function getScratchCoverage(imageData: Uint8ClampedArray): number {
  const totalPixels = Math.floor(imageData.length / 4);
  if (totalPixels === 0) {
    return 0;
  }

  let transparentCount = 0;
  for (let i = 3; i < imageData.length; i += 4) {
    if (imageData[i] < 128) {
      transparentCount += 1;
    }
  }

  return transparentCount / totalPixels;
}

export function shouldAutoOpen(search: string): boolean {
  const params = new URLSearchParams(search);
  return params.get('autostart') === '1';
}
