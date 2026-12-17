import { Countdown } from "@/components/Countdown";
import { HomeMaps } from "@/components/HomeMaps";
import { Ribbon } from "@/components/Ribbon";
import { weddingCalendar } from "@/lib/calendar";
import { wedding } from "@/lib/wedding";

const weekdays = ["T2", "T3", "T4", "T5", "T6", "T7", "CN"];

function dateParts(time: string) {
  const match = time.match(/(\d+)\s+tháng\s+(\d+),\s*(\d+)/i);
  if (!match) return null;
  const day = Number(match[1]);
  const month = Number(match[2]);
  const year = Number(match[3]);
  if (!day || !month || !year) return null;
  return { day, month, year };
}

function Heart() {
  return (
    <svg className="month-heart" viewBox="0 0 24 24" aria-hidden>
      <path
        fill="currentColor"
        d="M12 20.2s-6.6-4.1-6.6-8.6C5.4 8.6 7.1 7 9.2 7c1.2 0 2.2.6 2.8 1.5.6-.9 1.6-1.5 2.8-1.5 2.1 0 3.8 1.6 3.8 4.6 0 4.5-6.6 8.6-6.6 8.6z"
      />
    </svg>
  );
}

function MonthSheet() {
  const marked = new Map(
    wedding.events.flatMap((event) => {
      const date = dateParts(event.time);
      return date ? [[date.day, event] as const] : [];
    }),
  );
  const first = dateParts(wedding.events[0]?.time ?? "");
  if (!first) return null;
  const lead = (new Date(first.year, first.month - 1, 1).getDay() + 6) % 7;
  const count = new Date(first.year, first.month, 0).getDate();
  const cells: Array<number | null> = [...Array(lead).fill(null), ...Array.from({ length: count }, (_, index) => index + 1)];
  while (cells.length % 7) cells.push(null);

  return (
    <div className="month-sheet event-card">
      <p className="text-center font-serif text-3xl">Tháng {first.month}, {first.year}</p>
      <div className="month-grid" role="grid" aria-label={`Tháng ${first.month} năm ${first.year}`}>
        {weekdays.map((label) => (
          <p key={label} className="month-weekday" role="columnheader">
            {label}
          </p>
        ))}
        {cells.map((day, index) => {
          const event = day ? marked.get(day) : undefined;
          return (
            <div
              key={`${day ?? "empty"}-${index}`}
              className={event ? "month-day is-marked" : "month-day"}
              role="gridcell"
              aria-label={event ? `${day}, ${event.title}, ${event.hour}` : day ? String(day) : undefined}
            >
              {event ? <Heart /> : null}
              {day ? <span>{day}</span> : null}
            </div>
          );
        })}
      </div>
      <ul className="month-notes">
        {wedding.events.map((event) => {
          const date = dateParts(event.time);
          if (!date) return null;
          return (
            <li key={event.id}>
              <Heart />
              <p>
                <span className="font-serif text-xl">{date.day}</span>
                <span className="mx-2 text-gold">·</span>
                {event.hour} {event.title}
                {event.venue ? ` · ${event.venue}` : ""}
              </p>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export function Events() {
  return (
    <section id="lich-trinh" className="paper-ground pb-12">
      <style>{`
        .month-sheet {
          width: min(28rem, 100%);
          margin: 2.5rem auto 0;
          padding: 1.4rem 1.1rem 1.2rem;
          text-align: center;
        }
        .month-grid {
          display: grid;
          grid-template-columns: repeat(7, minmax(0, 1fr));
          gap: 0.35rem;
          margin-top: 1.1rem;
        }
        .month-weekday {
          font-size: 11px;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: #8f7044;
        }
        .month-day {
          display: grid;
          min-height: 2.7rem;
          place-items: center;
          align-content: center;
          gap: 0.05rem;
          border-radius: 0.7rem;
          font-family: var(--font-serif);
          font-size: 1.15rem;
          color: #74695e;
        }
        .month-day.is-marked {
          background: rgba(142, 47, 43, 0.08);
          color: #1c1712;
          box-shadow: inset 0 0 0 1px rgba(142, 47, 43, 0.28);
        }
        .month-heart {
          width: 0.85rem;
          height: 0.85rem;
          color: #8e2f2b;
        }
        .month-notes {
          display: grid;
          gap: 0.55rem;
          margin: 1.15rem 0 0;
          padding: 0;
          list-style: none;
          text-align: left;
        }
        .month-notes li {
          display: flex;
          align-items: center;
          gap: 0.55rem;
          font-size: 0.95rem;
        }
      `}</style>
      <Ribbon>Lịch trình</Ribbon>
      <div className="mx-auto max-w-6xl px-5 pt-10">
        {wedding.weddingPlace.trim() ? <p className="text-center text-sm">{wedding.weddingPlace.trim()}</p> : null}

        <MonthSheet />

        {weddingCalendar() ? (
          <div className="mt-12 flex justify-center">
            <a
              href="/lich"
              className="press inline-flex min-h-12 items-center justify-center border border-gold/50 px-8 text-[11px] tracking-[0.28em] uppercase transition hover:bg-ink hover:text-ivory"
            >
              Thêm vào lịch
            </a>
          </div>
        ) : null}

        {wedding.dateISO.trim() ? (
          <div className="mt-10">
            <p className="mb-4 text-center text-[11px] tracking-[0.28em] text-gold uppercase">Đến lễ cưới</p>
            <Countdown />
          </div>
        ) : null}

        <HomeMaps />

        {wedding.timeline.length > 0 ? (
          <ol className="mt-12 border-l border-gold/40">
            {wedding.timeline.map((item) => (
              <li key={`${item.time}-${item.title}`} className="relative pb-8 pl-8 last:pb-0">
                <span className="absolute top-1.5 -left-[5px] h-2.5 w-2.5 rounded-full bg-gold ring-4 ring-[#f6f1e8]" />
                <p className="text-xs tracking-[0.2em] text-gold">{item.time}</p>
                <h3 className="mt-1 font-serif text-2xl">{item.title}</h3>
                {item.detail ? <p className="mt-1 text-sm leading-6 text-muted">{item.detail}</p> : null}
              </li>
            ))}
          </ol>
        ) : null}
      </div>
    </section>
  );
}
