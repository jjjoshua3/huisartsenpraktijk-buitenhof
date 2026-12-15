import { useEffect, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Container } from "@/components/container";
import { homeDoctors, patientActions, practice } from "@/content/practice";
import { openingStatus, type OpeningStatus } from "@/lib/opening-status";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/")({
  head: () =>
    pageHead(
      "Huisartsenpraktijk Buitenhof",
      "Welkom bij huisartsenpraktijk Buitenhof in Rotterdam. Open op werkdagen van 08:00 tot 17:00. Afspraak via MijnGezondheid.net. Bij spoed bellen.",
    ),
  component: Home,
});

const statusLabel: Record<OpeningStatus, string> = {
  open: "Nu open",
  lunch: "Lunchpauze, deur dicht",
  closed: "Nu gesloten",
};

function Home() {
  const [status, setStatus] = useState<OpeningStatus | null>(null);

  useEffect(() => {
    const update = () => setStatus(openingStatus(new Date()));
    update();
    const id = window.setInterval(update, 60_000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <>
      <section className="bg-ink">
        <img
          src="/media/praktijk.jpg"
          alt="Wachtkamer van huisartsenpraktijk Buitenhof"
          className="h-[46vh] min-h-72 w-full object-cover object-[center_60%] sm:h-[62vh] sm:min-h-[420px]"
        />
      </section>

      <section className="border-b border-line">
        <Container className="grid gap-10 py-10 md:grid-cols-12 md:gap-16 md:py-16">
          <div className="md:col-span-7">
            <h1 className="max-w-xl font-serif text-4xl text-ink md:text-5xl">
              Welkom bij de praktijk
            </h1>
            <p className="mt-5 max-w-xl text-xl leading-relaxed">
              Huisartsenpraktijk Buitenhof aan de Niels Bohrplaats in Rotterdam.
              Voor een afspraak die kan wachten, gebruikt u MijnGezondheid.net
              met DigiD. Bij spoed belt u ons.
            </p>
            <p className="mt-5 text-ink">
              <span className="font-semibold">{practice.hoursLabel}.</span>{" "}
              Tussen 12:00 en 13:00 uur is de deur dicht. Voor spoed blijft de
              telefoon bereikbaar via het keuzemenu.
              {status ? (
                <span
                  className={`mt-2 block font-semibold ${status === "lunch" ? "text-signal" : "text-pine"}`}
                >
                  {statusLabel[status]}
                </span>
              ) : null}
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                to="/mijn-gezondheid"
                className="inline-flex min-h-12 items-center justify-center bg-pine px-5 font-semibold text-paper transition-colors duration-200 hover:bg-pine-deep"
              >
                Afspraak maken
              </Link>
              <a
                href={`tel:${practice.phoneTel}`}
                className="inline-flex min-h-12 items-center justify-center border-2 border-ink px-5 font-semibold text-ink"
              >
                Bel {practice.phoneDisplay}
              </a>
            </div>
          </div>
          <div className="md:col-span-5 md:border-l md:border-line md:pl-12">
            <p className="text-sm font-semibold tracking-wide text-pine uppercase">
              Adres
            </p>
            <p className="mt-2 font-serif text-3xl text-ink">
              {practice.street}
              <br />
              {practice.postalCode} {practice.city}
            </p>
            <a
              href={practice.mapsUrl}
              className="mt-3 inline-flex min-h-11 items-center font-semibold text-pine underline decoration-pine underline-offset-4"
              target="_blank"
              rel="noreferrer"
            >
              Route plannen
              <span className="sr-only"> (opent in een nieuw venster)</span>
            </a>
            <p className="mt-8 text-sm font-semibold tracking-wide text-pine uppercase">
              Buiten openingstijden
            </p>
            <p className="mt-2">{practice.hapName}</p>
            <a className="mt-1 inline-flex font-serif text-3xl text-ink" href={`tel:${practice.hapPhoneTel}`}>
              {practice.hapPhoneDisplay}
            </a>
            <p className="mt-6">
              <Link
                to="/spoed"
                className="font-semibold text-signal underline decoration-signal underline-offset-4"
              >
                Wat te doen bij spoed
              </Link>
            </p>
          </div>
        </Container>
      </section>

      <section className="border-b border-line" aria-labelledby="regelen">
        <Container className="py-8 md:py-10">
          <h2 id="regelen" className="sr-only">
            Wat u zelf kunt regelen
          </h2>
          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {patientActions.map((action) => (
              <li key={action.id} className="border-t border-pine pt-4">
                <Link to="/mijn-gezondheid" hash={action.id} className="group block">
                  <span className="font-serif text-2xl text-ink group-hover:underline">{action.title}</span>
                  <span className="mt-2 block text-muted">{action.text}</span>
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section className="border-b border-line" aria-labelledby="huisartsen">
        <Container className="py-12 md:py-16">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 id="huisartsen" className="font-serif text-3xl text-ink md:text-4xl">
              De huisartsen
            </h2>
            <Link
              to="/praktijk"
              hash="team"
              className="inline-flex min-h-11 items-center font-semibold text-pine underline decoration-pine underline-offset-4"
            >
              Het hele team
            </Link>
          </div>
          <ul className="mt-8 grid grid-cols-2 gap-x-4 gap-y-8 lg:grid-cols-4">
            {homeDoctors.map((person) => (
              <li key={person.name}>
                <Link to="/praktijk" hash="team" className="block">
                  {person.photo ? (
                    <img
                      src={person.photo}
                      alt=""
                      className="aspect-[3/4] w-full object-cover object-top"
                    />
                  ) : null}
                  <span className="mt-3 block font-serif text-2xl text-ink">{person.name}</span>
                  <span className="block text-muted">{person.role}</span>
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section aria-labelledby="maatschap">
        <Container className="grid items-center gap-8 py-12 md:grid-cols-12 md:py-16">
          <img
            src="/media/team-banner.jpg"
            alt="Groene deur van de praktijk"
            className="aspect-[4/3] w-full object-cover md:col-span-5"
          />
          <div className="md:col-span-7">
            <p className="text-sm font-semibold tracking-wide text-pine uppercase">
              Januari 2027
            </p>
            <h2 id="maatschap" className="mt-2 font-serif text-3xl text-ink md:text-4xl">
              Vervat en Kist
            </h2>
            <p className="mt-4 max-w-xl">
              Elleke Vervat en Alwine Kist werken al lang samen. Vanaf januari
              2027 wordt die samenwerking een associatie tot maatschap. De naam
              wordt Huisartsenpraktijk Vervat en Kist. Voor u blijft de zorg
              hetzelfde.
            </p>
            <Link
              to="/praktijk"
              hash="mededelingen"
              className="mt-5 inline-flex min-h-11 items-center font-semibold text-pine underline decoration-pine underline-offset-4"
            >
              Alle mededelingen
            </Link>
          </div>
        </Container>
      </section>
    </>
  );
}
