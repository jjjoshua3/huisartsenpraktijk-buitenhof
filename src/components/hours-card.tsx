import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { practice } from "@/content/practice";
import { openingStatus, type OpeningStatus } from "@/lib/opening-status";

const statusCopy: Record<OpeningStatus, string> = {
  open: "Nu open",
  lunch: "Lunchpauze. De deur is dicht. Voor spoed belt u ons.",
  closed: "Nu gesloten. Bij spoed gaat u naar de spoedpagina.",
};

export function HoursCard() {
  const [status, setStatus] = useState<OpeningStatus | null>(null);

  useEffect(() => {
    const update = () => setStatus(openingStatus(new Date()));
    update();
    const id = window.setInterval(update, 60_000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <aside className="border border-line bg-surface" aria-label="Openingstijden">
      <div className="h-1 bg-signal" aria-hidden="true" />
      <div className="p-6 md:p-7">
        {status ? (
          <p className={`font-extrabold ${status === "lunch" ? "text-signal" : "text-ink"}`}>
            {statusCopy[status]}
          </p>
        ) : (
          <p className="font-extrabold">Openingstijden</p>
        )}
        <p className="mt-3 text-4xl font-extrabold text-ink">{practice.hoursShort}</p>
        <p className="mt-1 text-ink">{practice.hoursLabel}</p>
        <p className="mt-2 text-sm text-muted">
          Feestdagen kunnen afwijken.
        </p>

        <div className="mt-5 border border-signal bg-signal-soft p-4 text-signal">
          <p className="font-semibold">{practice.lunchTitle}</p>
          <p className="mt-1">{practice.lunch}</p>
        </div>

        <a
          href={`tel:${practice.phoneTel}`}
          className="mt-5 flex min-h-12 items-center justify-center bg-pine px-4 font-semibold text-paper transition-colors duration-200 hover:bg-pine-deep"
        >
          Bel {practice.phoneDisplay}
        </a>

        <p className="mt-5 text-ink">
          {practice.street}
          <br />
          {practice.postalCode} {practice.city}
        </p>
        <div className="mt-5 border-t border-line pt-5">
          <p className="font-extrabold">Avond, nacht en weekend</p>
          <p className="mt-1 text-muted">
            {practice.hapName}. Hier is de praktijk bij aangesloten.
          </p>
          <a className="mt-2 inline-flex text-2xl font-extrabold text-signal" href={`tel:${practice.hapPhoneTel}`}>
            {practice.hapPhoneDisplay}
          </a>
          <p className="mt-1 text-muted">{practice.hapAddress}</p>
        </div>
        <a
          href={practice.mapsUrl}
          className="mt-2 inline-flex min-h-11 items-center font-semibold text-pine underline decoration-pine underline-offset-4"
          target="_blank"
          rel="noreferrer"
        >
          Route plannen
          <span className="sr-only"> (opent in een nieuw venster)</span>
        </a>
        {status === "closed" ? (
          <Link
            to="/spoed"
            className="mt-3 inline-flex min-h-11 items-center font-semibold text-ink underline decoration-ink underline-offset-4"
          >
            Wat te doen bij spoed
          </Link>
        ) : null}
      </div>
    </aside>
  );
}
