import { wedding } from "@/lib/wedding";

function ceremonyDate(time: string) {
  const match = time.match(/(\d+)\s+tháng\s+(\d+),\s*(\d+)/i);
  if (!match) return null;
  const day = Number(match[1]);
  const month = Number(match[2]);
  const year = Number(match[3]);
  if (!day || !month || !year) return null;
  return { day, month, year };
}

function calendarStamp(year: number, month: number, day: number) {
  const date = new Date(Date.UTC(year, month - 1, day));
  const y = date.getUTCFullYear();
  const m = String(date.getUTCMonth() + 1).padStart(2, "0");
  const d = String(date.getUTCDate()).padStart(2, "0");
  return `${y}${m}${d}`;
}

function foldCalendarLine(line: string) {
  const parts: string[] = [];
  let current = "";
  let size = 0;
  const encoder = new TextEncoder();
  for (const char of line) {
    const charSize = encoder.encode(char).length;
    if (current && size + charSize > 73) {
      parts.push(current);
      current = ` ${char}`;
      size = 1 + charSize;
    } else {
      current += char;
      size += charSize;
    }
  }
  if (current) parts.push(current);
  return parts.join("\r\n");
}

function calendarText(value: string) {
  return value.replace(/\\/g, "\\\\").replace(/\r?\n/g, "\\n").replace(/,/g, "\\,").replace(/;/g, "\\;");
}

function clock(hour: string) {
  const match = hour.trim().match(/^(\d{1,2}):(\d{2})$/);
  if (!match) return null;
  const h = Number(match[1]);
  const m = Number(match[2]);
  if (h > 23 || m > 59) return null;
  return { h, m };
}

/** Giờ Việt Nam (UTC+7) đổi sang UTC để lịch không phụ thuộc múi giờ máy. */
function zulu(year: number, month: number, day: number, hour: number, minute: number) {
  const date = new Date(Date.UTC(year, month - 1, day, hour - 7, minute, 0));
  const y = date.getUTCFullYear();
  const mo = String(date.getUTCMonth() + 1).padStart(2, "0");
  const d = String(date.getUTCDate()).padStart(2, "0");
  const h = String(date.getUTCHours()).padStart(2, "0");
  const min = String(date.getUTCMinutes()).padStart(2, "0");
  return `${y}${mo}${d}T${h}${min}00Z`;
}

/** Bữa ăn chưa có giờ thì để cả ngày. Buổi đã chốt giờ thì ghi đúng giờ bắt đầu. */
export function weddingCalendar() {
  const lines = wedding.events.flatMap((event) => {
    const date = ceremonyDate(event.time);
    if (!date) return [];
    const summary = `${event.title} của ${wedding.groom.shortName} và ${wedding.bride.shortName}`;
    const where = [event.venue.trim(), event.address.trim()].filter(Boolean).join(", ");
    const description = [event.hour.trim(), event.note.trim(), where].filter(Boolean).join(". ") + ".";
    const start = clock(event.hour);
    const when = start
      ? [`DTSTART:${zulu(date.year, date.month, date.day, start.h, start.m)}`]
      : [
          `DTSTART;VALUE=DATE:${calendarStamp(date.year, date.month, date.day)}`,
          `DTEND;VALUE=DATE:${calendarStamp(date.year, date.month, date.day + 1)}`,
        ];
    return [
      "BEGIN:VEVENT",
      `UID:${event.id}@hieu-que-wedding`,
      "DTSTAMP:20261120T000000Z",
      ...when,
      foldCalendarLine(`SUMMARY:${calendarText(summary)}`),
      foldCalendarLine(`DESCRIPTION:${calendarText(description)}`),
      ...(where ? [foldCalendarLine(`LOCATION:${calendarText(where)}`)] : []),
      "END:VEVENT",
    ];
  });
  if (lines.length === 0) return "";
  return [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Hieu va Que//Thiep cuoi//VI",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    ...lines,
    "END:VCALENDAR",
    "",
  ].join("\r\n");
}
