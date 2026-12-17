import type { Metadata } from "next";
import { cookies } from "next/headers";
import { lockKhach, unlockKhach } from "@/app/khach/actions";
import { Ornament } from "@/components/Ornament";
import { readRsvps, viewToken, type Attendance, type RsvpEntry } from "@/lib/rsvp-book";
import { wedding } from "@/lib/wedding";

export const metadata: Metadata = {
  title: "Lời xác nhận",
  robots: { index: false, follow: false },
};

export const instant = false;

const attendanceLabel: Record<Attendance, string> = {
  yes: "Sẽ đến",
  no: "Chưa sắp xếp được",
  later: "Sẽ trả lời sau",
};

function when(value: string) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "";
  return new Intl.DateTimeFormat("vi-VN", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "Asia/Ho_Chi_Minh",
  }).format(date);
}

function sessions(entry: RsvpEntry) {
  return wedding.events
    .filter((event) => entry.events.includes(event.id))
    .map((event) => event.title)
    .join(", ");
}

export default async function KhachPage({
  searchParams,
}: {
  searchParams: Promise<{ sai?: string }>;
}) {
  const jar = await cookies();
  const open = jar.get("hieu-que-khach")?.value === viewToken() && viewToken() !== "";
  if (!open) {
    const query = await searchParams;
    return (
      <main className="paper-ground flex min-h-svh items-center justify-center px-5 py-16 text-ink">
        <form action={unlockKhach} className="w-full max-w-sm border border-gold/40 bg-paper px-6 py-8">
          <p className="text-[11px] tracking-[0.32em] text-gold uppercase">Hai gia đình</p>
          <h1 className="mt-3 font-serif text-4xl">Lời xác nhận</h1>
          <p className="mt-3 text-sm leading-6 text-muted">Nhập mã để xem khách đã gửi.</p>
          <label className="mt-6 block text-[11px] tracking-[0.22em] text-gold uppercase" htmlFor="view-code">
            Mã xem
          </label>
          <input
            id="view-code"
            name="code"
            type="password"
            autoComplete="current-password"
            placeholder="Nhập mã"
            className="mt-3 w-full rounded-full border border-gold/50 bg-white px-5 py-3 text-[15px] text-ink outline-none placeholder:text-[#9a8d7c] focus:border-gold"
          />
          {query.sai ? <p className="mt-3 text-sm text-[#8a3d32]">Mã chưa đúng.</p> : null}
          <button
            type="submit"
            className="mt-6 inline-flex min-h-12 w-full items-center justify-center bg-ink text-[11px] tracking-[0.28em] text-ivory uppercase"
          >
            Xem danh sách
          </button>
        </form>
      </main>
    );
  }

  const entries = await readRsvps();
  const coming = entries.filter((entry) => entry.attendance === "yes").length;
  const later = entries.filter((entry) => entry.attendance === "later").length;
  const counts = [
    { label: "Lời chúc", value: entries.length },
    { label: "Sẽ đến", value: coming },
    { label: "Để sau", value: later },
  ];

  return (
    <main className="khach-book paper-ground min-h-svh px-5 py-14 text-ink md:px-8 md:py-20">
      <style>{`
        .khach-sheet {
          border: 1px solid rgba(143, 112, 68, 0.38);
          background: rgba(250, 247, 242, 0.82);
          box-shadow: inset 0 0 0 7px rgba(250, 247, 242, 0.92), inset 0 0 0 8px rgba(142, 47, 43, 0.22);
        }
        .khach-count {
          border: 1px solid rgba(143, 112, 68, 0.28);
          background: rgba(255, 252, 247, 0.7);
        }
        .khach-card {
          border: 1px solid rgba(143, 112, 68, 0.3);
          background: rgba(255, 252, 247, 0.78);
        }
        .khach-mark.is-yes { color: #8e2f2b; }
        .khach-mark.is-later { color: #8f7044; }
        .khach-mark.is-no { color: #8a8175; }
      `}</style>
      <div className="mx-auto max-w-3xl">
        <div className="flex items-start justify-between gap-4">
          <p className="text-[11px] tracking-[0.34em] text-gold uppercase">Hai gia đình</p>
          <form action={lockKhach}>
            <button
              type="submit"
              className="rounded-full border border-gold/50 px-4 py-2 text-[11px] tracking-[0.22em] text-gold uppercase"
            >
              Đóng
            </button>
          </form>
        </div>
        <h1 className="mt-4 font-serif text-5xl leading-none md:text-6xl">Lời xác nhận</h1>
        <Ornament className="mt-6" align="start" />

        <div className="mt-8 grid grid-cols-3 gap-3">
          {counts.map((count) => (
            <p key={count.label} className="khach-count px-3 py-4 text-center">
              <span className="block font-sans text-3xl leading-none font-medium tabular-nums md:text-4xl">{count.value}</span>
              <span className="mt-2 block text-[10px] tracking-[0.18em] text-gold uppercase">{count.label}</span>
            </p>
          ))}
        </div>

        {entries.length === 0 ? (
          <div className="khach-sheet mt-8 px-6 py-14 text-center md:px-10">
            <p className="font-serif text-3xl italic">Chưa có khách nào gửi.</p>
            <p className="mx-auto mt-3 max-w-sm text-sm leading-6 text-muted">
              Lời chúc gửi từ thiệp sẽ hiện ở đây.
            </p>
          </div>
        ) : (
          <ul className="mt-8 space-y-4">
            {entries.map((entry) => {
              const note = [entry.phone, sessions(entry), entry.guests > 1 ? `${entry.guests} người` : ""]
                .filter(Boolean)
                .join(" · ");
              return (
                <li key={entry.id} className="khach-card px-5 py-5 md:px-6">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                    <h2 className="font-serif text-2xl">{entry.name}</h2>
                    <p className={`khach-mark is-${entry.attendance} text-[11px] tracking-[0.18em] uppercase`}>
                      {attendanceLabel[entry.attendance]}
                    </p>
                  </div>
                  {entry.message ? (
                    <p className="mt-3 font-serif text-xl leading-8 italic">“{entry.message}”</p>
                  ) : null}
                  <p className="mt-3 text-[13px] text-muted">
                    {when(entry.createdAt)}
                    {note ? ` · ${note}` : ""}
                  </p>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </main>
  );
}
