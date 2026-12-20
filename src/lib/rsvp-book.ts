import { createHash, randomUUID, timingSafeEqual } from "node:crypto";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { wedding } from "@/lib/wedding";

export type Attendance = "yes" | "no" | "later";

export type RsvpEntry = {
  id: string;
  name: string;
  phone: string;
  attendance: Attendance;
  guests: number;
  events: string[];
  message: string;
  createdAt: string;
};

export type PublicWish = {
  id: string;
  name: string;
  message: string;
};

const file = path.join(process.cwd(), "data", "rsvp.json");
const eventIds = new Set(wedding.events.map((event) => event.id));

let queue: Promise<unknown> = Promise.resolve();

function run<T>(job: () => Promise<T>) {
  const next = queue.then(job, job);
  queue = next.then(
    () => undefined,
    () => undefined,
  );
  return next;
}

function clean(value: unknown, max: number) {
  return String(value ?? "")
    .replace(/[\u0000-\u001F]/g, " ")
    .trim()
    .slice(0, max);
}

export function parseRsvp(body: unknown): RsvpEntry | null {
  if (!body || typeof body !== "object") return null;
  const input = body as Record<string, unknown>;
  const name = clean(input.name, 80);
  if (name.length < 2) return null;
  const attendance = input.attendance;
  if (attendance !== "yes" && attendance !== "no" && attendance !== "later") return null;
  const guests = attendance === "yes" ? Math.min(6, Math.max(1, Number(input.guests) || 1)) : 0;
  const events = Array.isArray(input.events)
    ? [...new Set(input.events.map((id) => String(id)).filter((id) => eventIds.has(id)))]
    : [];
  return {
    id: randomUUID(),
    name,
    phone: clean(input.phone, 20),
    attendance,
    guests,
    events,
    message: clean(input.message, 500),
    createdAt: new Date().toISOString(),
  };
}

async function readFileEntries() {
  try {
    const raw = await readFile(file, "utf8");
    const parsed = JSON.parse(raw) as unknown;
    return Array.isArray(parsed) ? (parsed as RsvpEntry[]) : [];
  } catch {
    return [];
  }
}

export function readRsvps() {
  return run(readFileEntries);
}

export async function readPublicWishes(): Promise<PublicWish[]> {
  const entries = await readRsvps();
  return entries
    .filter((entry) => entry.message.trim().length > 0)
    .map((entry) => ({
      id: entry.id,
      name: entry.name,
      message: entry.message,
    }));
}

export function addRsvp(entry: RsvpEntry) {
  return run(async () => {
    const current = await readFileEntries();
    const next = [entry, ...current].slice(0, 500);
    await mkdir(path.dirname(file), { recursive: true });
    await writeFile(file, JSON.stringify(next, null, 2), "utf8");
    return entry;
  });
}

function digest(value: string) {
  return createHash("sha256").update(value).digest();
}

export function viewCode() {
  return process.env.RSVP_VIEW_CODE?.trim() ?? "";
}

export function codesMatch(code: string) {
  const secret = viewCode();
  if (!secret || !code) return false;
  return timingSafeEqual(digest(code), digest(secret));
}

export function viewToken() {
  const secret = viewCode();
  if (!secret) return "";
  return createHash("sha256").update(`hieu-que-khach:${secret}`).digest("hex");
}
