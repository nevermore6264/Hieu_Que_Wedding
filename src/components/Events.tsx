import { Countdown } from "@/components/Countdown";
import { HomeMaps } from "@/components/HomeMaps";
import { Ribbon } from "@/components/Ribbon";
import { weddingCalendar } from "@/lib/calendar";
import { wedding, type Ceremony } from "@/lib/wedding";

function Calendar({ event }: { event: Ceremony }) {
  return (
    <article className="event-card h-full" style={{ padding: "1.45rem 1.25rem 1.3rem", textAlign: "left" }}>
      <p className="text-[11px] tracking-[0.28em] text-gold uppercase">{event.eyebrow}</p>
      <h3 className="mt-2 font-serif text-3xl leading-none font-medium">{event.title}</h3>
      {event.hour ? <p className="mt-5 font-serif text-5xl leading-none">{event.hour}</p> : null}
      <p className="mt-4 text-sm leading-6">{event.time}</p>
      {event.venue ? <p className="mt-4 font-serif text-2xl leading-none">{event.venue}</p> : null}
      {event.address ? <p className="mt-2 text-sm leading-6 text-muted">{event.address}</p> : null}
      {event.note ? <p className="mt-3 text-sm leading-6 text-muted">{event.note}</p> : null}
    </article>
  );
}

export function Events() {
  return (
    <section id="lich-trinh" className="paper-ground pb-12">
      <style>{`
        .schedule-grid {
          display: grid;
          gap: 1rem;
          width: min(46rem, 100%);
          margin: 2.5rem auto 0;
          padding: 0;
          list-style: none;
        }
        @media (min-width: 800px) {
          .schedule-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 1.15rem;
          }
        }
      `}</style>
      <Ribbon>Lịch trình</Ribbon>
      <div className="mx-auto max-w-6xl px-5 pt-10">
        {wedding.weddingPlace.trim() ? <p className="text-center text-sm">{wedding.weddingPlace.trim()}</p> : null}

        <ol className="schedule-grid">
          {wedding.events.map((event) => (
            <li key={event.id}>
              <Calendar event={event} />
            </li>
          ))}
        </ol>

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
