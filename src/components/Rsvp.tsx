"use client";

import { FormEvent, useEffect, useState } from "react";
import { Ribbon } from "@/components/Ribbon";
import { wedding } from "@/lib/wedding";

type Attendance = "yes" | "no" | "later";

type Entry = {
  id: string;
  name: string;
  phone: string;
  attendance: Attendance;
  guests: number;
  events: string[];
  message: string;
  createdAt: string;
};

type Wish = {
  id: string;
  name: string;
  message: string;
};

const WISH_PAGE = 6;

const STORAGE_KEY = "hieu-que-rsvp";

const attendanceLabel: Record<Attendance, string> = {
  yes: "Sẽ đến chung vui",
  later: "Sẽ trả lời sau",
  no: "Rất tiếc, chưa sắp xếp được",
};

function readEntries(): Entry[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as Entry[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function localWishes(entries: Entry[]): Wish[] {
  return entries
    .filter((entry) => entry.message.trim().length > 0)
    .map((entry) => ({
      id: entry.id,
      name: entry.name,
      message: entry.message,
    }));
}

async function loadWishes(): Promise<Wish[]> {
  const response = await fetch("/api/rsvp", { cache: "no-store" });
  if (!response.ok) throw new Error("wishes");
  const data = (await response.json()) as { wishes?: Wish[] };
  if (!Array.isArray(data.wishes)) return [];
  return data.wishes.filter((wish) => wish?.name && wish.message?.trim());
}

export function Rsvp() {
  const [entries, setEntries] = useState<Entry[]>([]);
  const [wishes, setWishes] = useState<Wish[]>([]);
  const [shown, setShown] = useState(WISH_PAGE);
  const [name, setName] = useState("");
  const [attendance, setAttendance] = useState<Attendance | "">("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [latest, setLatest] = useState<Entry | null>(null);
  const [copied, setCopied] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const stored = readEntries();
    setEntries(stored);
    loadWishes()
      .then(setWishes)
      .catch(() => setWishes(localWishes(stored)));
  }, []);

  const summaryOf = (entry: Entry) =>
    [
      `Lời chúc gửi ${wedding.groom.shortName} & ${wedding.bride.shortName}`,
      `Quý khách: ${entry.name}`,
      `Tham dự: ${attendanceLabel[entry.attendance]}`,
      entry.message ? `Lời chúc: ${entry.message}` : "",
    ]
      .filter(Boolean)
      .join("\n");

  const onSubmit = async (event: FormEvent) => {
    event.preventDefault();
    const trimmed = name.trim();
    if (trimmed.length < 2) {
      setError("Xin quý khách cho biết tên.");
      return;
    }
    if (!attendance) {
      setError("Xin quý khách chọn xác nhận tham dự.");
      return;
    }
    const payload = {
      name: trimmed,
      phone: "",
      attendance,
      guests: attendance === "yes" ? 1 : 0,
      events: [] as string[],
      message: message.trim(),
    };
    const entry: Entry = {
      id: `${Date.now()}`,
      ...payload,
      createdAt: new Date().toISOString(),
    };
    const next = [entry, ...entries].slice(0, 30);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    setEntries(next);
    setLatest(entry);
    setCopied(false);
    setName("");
    setMessage("");
    setAttendance("");
    try {
      const response = await fetch("/api/rsvp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!response.ok) throw new Error("save");
      setSaved(true);
      setError("");
      try {
        setWishes(await loadWishes());
      } catch {
        if (payload.message) {
          setWishes((current) => [
            { id: entry.id, name: entry.name, message: payload.message },
            ...current.filter((wish) => wish.id !== entry.id),
          ]);
        }
      }
    } catch {
      setSaved(false);
      setError("Chưa gửi được về hai gia đình. Quý khách sao chép và gửi qua Zalo giúp.");
      if (payload.message) {
        setWishes((current) => [
          { id: entry.id, name: entry.name, message: payload.message },
          ...current.filter((wish) => wish.id !== entry.id),
        ]);
      }
    }
  };

  const copyLatest = async () => {
    if (!latest) return;
    await navigator.clipboard.writeText(summaryOf(latest));
    setCopied(true);
  };

  const visibleWishes = wishes.slice(0, shown);
  const field =
    "w-full border border-gold/45 bg-white px-5 py-3.5 text-[15px] text-ink outline-none placeholder:text-[#9a8d7c] focus:border-gold";

  return (
    <section id="tham-du" className="paper-ground pb-20">
      <Ribbon>Tham dự</Ribbon>
      <div className="mx-auto w-full max-w-md px-5 pt-10">
        <p className="text-center text-[11px] tracking-[0.38em] text-gold uppercase">Gửi lời chúc</p>
        <p className="mt-3 text-center font-serif text-4xl leading-none">
          {wedding.groom.shortName} <span className="text-gold italic">&</span> {wedding.bride.shortName}
        </p>

        <form onSubmit={onSubmit} className="mt-8 grid gap-3.5" noValidate>
          <label className="sr-only" htmlFor="rsvp-name">
            Tên quý khách
          </label>
          <input
            id="rsvp-name"
            value={name}
            onChange={(event) => setName(event.target.value)}
            className={`${field} rounded-full`}
            placeholder="Quý khách"
            autoComplete="name"
          />

          <label className="sr-only" htmlFor="rsvp-message">
            Lời chúc
          </label>
          <textarea
            id="rsvp-message"
            value={message}
            onChange={(event) => setMessage(event.target.value)}
            rows={4}
            className={`${field} min-h-32 resize-y rounded-[1.6rem] leading-7`}
            placeholder="Nhập lời chúc của quý khách"
          />

          <label className="sr-only" htmlFor="rsvp-attendance">
            Xác nhận tham dự
          </label>
          <div className="relative">
            <select
              id="rsvp-attendance"
              value={attendance}
              onChange={(event) => setAttendance(event.target.value as Attendance | "")}
              className={`${field} appearance-none rounded-full pr-12 ${attendance ? "" : "text-[#9a8d7c]"}`}
            >
              <option value="">Xác nhận tham dự</option>
              <option value="yes">Sẽ đến chung vui</option>
              <option value="later">Sẽ trả lời sau</option>
              <option value="no">Rất tiếc, chưa sắp xếp được</option>
            </select>
            <span className="pointer-events-none absolute top-1/2 right-5 -translate-y-1/2 text-gold" aria-hidden>
              <svg width="14" height="8" viewBox="0 0 14 8" fill="none">
                <path d="M1 1.2 7 6.8 13 1.2" stroke="currentColor" strokeWidth="1.2" />
              </svg>
            </span>
          </div>

          {error ? <p className="text-center text-sm text-cinnabar">{error}</p> : null}

          <button
            type="submit"
            className="mt-1 inline-flex min-h-12 w-full items-center justify-center rounded-full bg-ink text-[12px] tracking-[0.22em] text-ivory uppercase transition hover:bg-gold"
          >
            Gửi lời chúc
          </button>

          {latest ? (
            <div className="mt-2 rounded-[1.4rem] border border-gold/30 bg-white px-5 py-4 text-center">
              <p className="font-serif text-2xl">Cảm ơn {latest.name}.</p>
              <p className="mt-1 text-sm leading-6 text-muted">
                {saved ? "Hai gia đình đã nhận được. " : ""}
                {attendanceLabel[latest.attendance]}
                {latest.message ? ` · “${latest.message}”` : ""}
              </p>
              <button type="button" onClick={copyLatest} className="mt-3 text-[11px] tracking-[0.18em] text-gold uppercase">
                {copied ? "Đã sao chép" : "Sao chép để gửi qua Zalo"}
              </button>
            </div>
          ) : null}
        </form>
      </div>

      {wishes.length > 0 ? (
        <div className="mx-auto mt-14 w-full max-w-3xl px-5">
          <p className="text-center text-[11px] tracking-[0.38em] text-gold uppercase">Lời chúc</p>
          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            {visibleWishes.map((wish) => (
              <blockquote key={wish.id} className="rounded-[1.4rem] border border-gold/25 bg-white px-5 py-5">
                <p className="font-serif text-2xl leading-snug">“{wish.message}”</p>
                <footer className="mt-3 text-[11px] tracking-[0.22em] text-gold uppercase">{wish.name}</footer>
              </blockquote>
            ))}
          </div>
          {shown < wishes.length ? (
            <button
              type="button"
              onClick={() => setShown((count) => count + WISH_PAGE)}
              className="mx-auto mt-6 flex min-h-11 items-center justify-center text-[11px] tracking-[0.22em] text-gold uppercase"
            >
              Xem thêm lời chúc
            </button>
          ) : null}
        </div>
      ) : null}
    </section>
  );
}
