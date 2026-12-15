import { createFileRoute, Link } from "@tanstack/react-router";
import { Container } from "@/components/container";
import { practice } from "@/content/practice";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/spoed")({
  head: () =>
    pageHead(
      "Spoed | Huisartsenpraktijk Buitenhof",
      "Bij levensgevaar belt u 112. Overdag belt u de praktijk, ook tijdens de lunch. Buiten openingstijden belt u de huisartsenpost: 010 279 92 62.",
    ),
  component: SpoedPage,
});

function SpoedPage() {
  return (
    <>
      <header className="border-b-4 border-pine">
        <Container className="py-10 md:py-14">
          <h1 className="max-w-3xl font-serif text-4xl text-ink md:text-5xl">
            Spoed en buiten openingstijden
          </h1>
          <p className="mt-4 max-w-2xl text-xl text-ink">
            Kies hieronder wat bij uw situatie past. Wacht niet als het ernstig is.
          </p>
        </Container>
      </header>

      <section className="bg-signal text-paper" aria-labelledby="levensgevaar">
        <Container className="py-10 md:py-14">
          <h2 id="levensgevaar" className="max-w-3xl font-serif text-4xl md:text-5xl">
            Levensgevaar? Bel 112.
          </h2>
          <p className="mt-4 max-w-2xl text-lg">
            Bel 112 bij bewusteloosheid, geen ademhaling, hevig bloedverlies,
            ernstige benauwdheid, pijn op de borst, of als iemand plots niet meer
            kan bewegen of praten.
          </p>
          <a
            href="tel:112"
            className="mt-8 inline-flex min-h-14 items-center bg-paper px-6 font-serif text-4xl text-signal"
          >
            Bel 112
          </a>
        </Container>
      </section>

      <section className="border-b border-line" aria-labelledby="overdag">
        <Container className="grid gap-8 py-10 md:grid-cols-12 md:py-14">
          <div className="md:col-span-4">
            <h2 id="overdag" className="font-serif text-3xl text-ink md:text-4xl">
              Spoed overdag
            </h2>
          </div>
          <div className="md:col-span-8">
            <p className="max-w-2xl text-ink">
              Is de praktijk open en kan het niet wachten tot een gewone afspraak?
              Bel ons. Een assistente beoordeelt hoe snel u geholpen moet worden.
            </p>
            <p className="mt-5">
              <a className="font-serif text-4xl text-ink md:text-5xl" href={`tel:${practice.phoneTel}`}>
                {practice.phoneDisplay}
              </a>
            </p>
            <p className="mt-2 text-ink">{practice.hoursLabel}</p>
            <div className="mt-6 max-w-2xl border border-signal bg-signal-soft p-5 text-signal">
              <h3 className="font-serif text-2xl">Ook tijdens de lunch</h3>
              <p className="mt-2">
                Tussen 12:00 en 13:00 uur is de deur dicht. De telefoon blijft
                bereikbaar voor spoed. Volg het keuzemenu. Kom niet naar de deur
                voor iets dat kan wachten.
              </p>
            </div>
          </div>
        </Container>
      </section>

      <section className="border-b border-line bg-surface" aria-labelledby="avond">
        <Container className="grid gap-8 py-10 md:grid-cols-12 md:py-14">
          <div className="md:col-span-4">
            <h2 id="avond" className="font-serif text-3xl text-ink md:text-4xl">
              Avond, nacht en weekend
            </h2>
          </div>
          <div className="md:col-span-8">
            <p className="max-w-2xl text-ink">
              Bel niet het nummer van de praktijk. In de avond, de nacht en het
              weekend is Huisartsenpraktijk Buitenhof aangesloten bij de
              huisartsenpost op Spoedplein IJsselland. Dat is het nummer dat u
              dan belt.
            </p>
            <p className="mt-6">
              <a className="text-4xl font-extrabold text-signal md:text-5xl" href={`tel:${practice.hapPhoneTel}`}>
                {practice.hapPhoneDisplay}
              </a>
            </p>
            <p className="mt-3 text-xl font-extrabold text-ink">{practice.hapName}</p>
            <p className="mt-1">{practice.hapPlace}</p>
            <p className="mt-1">{practice.hapAddress}</p>
            <p className="mt-5">
              <a
                className="inline-flex min-h-11 items-center font-semibold text-pine underline decoration-pine underline-offset-4"
                href={practice.hapUrl}
                target="_blank"
                rel="noreferrer"
              >
                {practice.hapUrlLabel}
                <span className="sr-only"> (opent in een nieuw venster)</span>
              </a>
            </p>
          </div>
        </Container>
      </section>

      <section aria-labelledby="geen-spoed">
        <Container className="py-10 md:py-14">
          <h2 id="geen-spoed" className="font-serif text-3xl text-ink">
            Kan het wachten?
          </h2>
          <p className="mt-3 max-w-2xl">
            Een afspraak, een uitslag of herhaalmedicatie regelt u niet via 112
            en niet via de huisartsenpost. Gebruik MijnGezondheid.net. Twijfelt u
            of een bezoek nodig is, en is er geen levensgevaar, doe dan de
            openbare zelftriage van Moet ik naar de dokter. Die stuurt uw
            antwoorden niet naar deze praktijk.
          </p>
          <div className="mt-5 flex flex-col gap-3 sm:flex-row">
            <Link
              to="/mijn-gezondheid"
              className="inline-flex min-h-12 items-center justify-center bg-pine px-5 font-semibold text-paper"
            >
              Naar MijnGezondheid.net
            </Link>
            <a
              href="https://www.moetiknaardedokter.nl/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-12 items-center justify-center bg-lime px-5 font-bold text-ink"
            >
              Moet ik naar de dokter
              <span className="sr-only"> (opent in een nieuw venster)</span>
            </a>
          </div>
        </Container>
      </section>
    </>
  );
}
