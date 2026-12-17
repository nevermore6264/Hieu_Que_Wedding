import type { Metadata } from "next";
import { cookies } from "next/headers";
import { lockKhach, unlockKhach } from "@/app/khach/actions";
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
  const coming = entries.filter((entry) => entry.attendance === "yes");
  const people = coming.reduce((sum, entry) => sum + entry.guests, 0);

  return (
    <main className="paper-ground min-h-svh px-5 py-12 text-ink md:px-10">
      <div className="mx-auto max-w-5xl">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-[11px] tracking-[0.32em] text-gold uppercase">Hai gia đình</p>
            <h1 className="mt-2 font-serif text-5xl">Lời xác nhận</h1>
            <p className="mt-3 text-sm text-muted">
              {entries.length} lời xác nhận · {people} người sẽ đến
            </p>
          </div>
          <form action={lockKhach}>
            <button type="submit" className="text-[11px] tracking-[0.22em] text-gold uppercase">
              Đóng
            </button>
          </form>
        </div>

        {entries.length === 0 ? (
          <p className="mt-12 font-serif text-2xl">Chưa có khách nào gửi.</p>
        ) : (
          <div className="mt-8 overflow-x-auto border border-gold/30 bg-paper">
            <table className="w-full min-w-[720px] text-left text-sm">
              <thead className="text-[11px] tracking-[0.18em] text-gold uppercase">
                <tr>
                  <th className="px-4 py-3 font-medium">Khách</th>
                  <th className="px-4 py-3 font-medium">Điện thoại</th>
                  <th className="px-4 py-3 font-medium">Tham dự</th>
                  <th className="px-4 py-3 font-medium">Số người</th>
                  <th className="px-4 py-3 font-medium">Buổi</th>
                  <th className="px-4 py-3 font-medium">Lời chúc</th>
                  <th className="px-4 py-3 font-medium">Lúc gửi</th>
                </tr>
              </thead>
              <tbody>
                {entries.map((entry) => (
                  <tr key={entry.id} className="border-t border-gold/20 align-top">
                    <td className="px-4 py-3 font-serif text-xl">{entry.name}</td>
                    <td className="px-4 py-3">{entry.phone || "—"}</td>
                    <td className="px-4 py-3">{attendanceLabel[entry.attendance]}</td>
                    <td className="px-4 py-3">{entry.attendance === "yes" ? entry.guests : "—"}</td>
                    <td className="px-4 py-3">{sessions(entry) || "—"}</td>
                    <td className="px-4 py-3">{entry.message || "—"}</td>
                    <td className="px-4 py-3 whitespace-nowrap">{when(entry.createdAt)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </main>
  );
}
