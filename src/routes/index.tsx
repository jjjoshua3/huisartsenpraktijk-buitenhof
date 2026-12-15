import { createFileRoute, Link } from "@tanstack/react-router";
import { Container } from "@/components/container";
import { homeDoctors, patientActions, practice } from "@/content/practice";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/")({
  head: () =>
    pageHead(
      "Huisartsenpraktijk Buitenhof",
      "Huisartsenpraktijk Buitenhof aan de Niels Bohrplaats in Rotterdam. Overdag 010 421 40 77. Avond, nacht en weekend: huisartsenpost IJsselland, 010 279 92 62.",
    ),
  component: Home,
});

function Home() {
  return (
    <>
      <section>
        <img
          src="/media/praktijk.jpg"
          alt="Wachtkamer van Huisartsenpraktijk Buitenhof"
          className="h-[58vh] min-h-[280px] w-full object-cover object-center lg:h-[72vh]"
        />
        <Container className="py-8 md:py-12">
          <div className="grid items-end gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="text-lg text-muted">Rotterdam, Nesselande</p>
              <h1 className="mt-2 max-w-xl text-4xl leading-none font-bold sm:text-5xl lg:text-6xl">
                Huisartsenpraktijk
                <br />
                Buitenhof
              </h1>
              <p className="mt-5 max-w-lg text-xl leading-snug">
                Twee teams, één lichte praktijk. U houdt uw eigen huisarts.
              </p>
            </div>
            <div className="lg:col-span-5">
              <p className="text-lg">
                {practice.street}
                <br />
                {practice.postalCode} {practice.city}
              </p>
              <div className="mt-5 flex flex-col gap-3 sm:flex-row">
                <Link
                  to="/mijn-gezondheid"
                  className="inline-flex min-h-12 items-center justify-center bg-pine px-5 font-bold text-paper"
                >
                  Afspraak maken
                </Link>
                <a
                  href={`tel:${practice.phoneTel}`}
                  className="inline-flex min-h-12 items-center justify-center bg-mint px-5 font-bold text-paper"
                >
                  Bel {practice.phoneDisplay}
                </a>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className="grid lg:grid-cols-2" aria-label="De praktijk">
        <figure>
          <img
            src="/media/praktijk-2.jpg"
            alt="Houten balie van de praktijk"
            className="h-72 w-full object-cover lg:h-full lg:min-h-[420px]"
          />
        </figure>
        <figure>
          <img
            src="/media/praktijk-3.jpg"
            alt="Spreekkamer met mintgroene muur, houten bureau en zwarte stoel"
            className="h-72 w-full object-cover lg:h-full lg:min-h-[420px]"
          />
        </figure>
      </section>

      <section className="bg-paper" aria-labelledby="helpen">
        <Container className="py-14 md:py-20">
          <h2 id="helpen" className="max-w-3xl text-4xl font-bold md:text-5xl">
            Waar kunnen we u mee helpen?
          </h2>
          <ul className="mt-10 grid gap-3 sm:grid-cols-2">
            {patientActions.map((action, index) => {
              const tone = ["bg-mint-soft", "bg-oak", "bg-lime", "bg-pine-soft"][index] ?? "bg-surface";
              return (
                <li key={action.id} className={tone}>
                  <Link to="/mijn-gezondheid" hash={action.id} className="block px-6 py-8 md:px-8">
                    <span className="block text-2xl font-bold">{action.title}</span>
                    <span className="mt-3 block max-w-md text-ink">{action.text}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </Container>
      </section>

      <section className="bg-lime text-ink" aria-labelledby="zelftriage">
        <Container className="grid items-end gap-8 py-14 md:grid-cols-12 md:py-16">
          <div className="md:col-span-8">
            <h2 id="zelftriage" className="max-w-3xl text-4xl font-bold md:text-5xl">
              Twijfelt u of u naar de dokter moet?
            </h2>
            <p className="mt-4 max-w-xl text-xl leading-snug">
              Op Moet ik naar de dokter beantwoordt u een paar vragen. U krijgt
              advies: zelf doen, de huisarts bellen, of meteen hulp zoeken.
            </p>
            <p className="mt-3 max-w-xl">
              Dit is de openbare zelftriage. Uw antwoorden komen niet vanzelf bij
              deze praktijk binnen. Voor een afspraak gebruikt u MijnGezondheid.net
              of u belt. Bij levensgevaar belt u 112.
            </p>
          </div>
          <div className="md:col-span-4">
            <a
              href="https://www.moetiknaardedokter.nl/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-14 items-center bg-pine px-6 text-xl font-bold text-paper"
            >
              Start de zelftriage
              <span className="sr-only"> (opent in een nieuw venster)</span>
            </a>
          </div>
        </Container>
      </section>

      <section aria-label="Bereikbaarheid">
        <Container className="grid gap-3 py-12 md:grid-cols-3 md:py-16">
          <div className="bg-mint px-6 py-8 text-paper">
            <h2 className="text-lg font-bold">Overdag</h2>
            <p className="mt-4 text-3xl font-bold">08:00 tot 17:00</p>
            <a className="mt-3 inline-flex text-2xl font-bold" href={`tel:${practice.phoneTel}`}>
              {practice.phoneDisplay}
            </a>
            <p className="mt-2">Werkdagen</p>
          </div>
          <div className="bg-oak px-6 py-8">
            <h2 className="text-lg font-bold text-oak-deep">Lunch</h2>
            <p className="mt-4 text-3xl font-bold">12:00 tot 13:00</p>
            <p className="mt-3 max-w-xs">
              De deur is dicht. Voor spoed belt u de praktijk en volgt u het keuzemenu.
            </p>
          </div>
          <div className="bg-pine px-6 py-8 text-paper">
            <h2 className="text-lg font-bold">Avond, nacht en weekend</h2>
            <a className="mt-4 inline-flex text-3xl font-bold text-lime" href={`tel:${practice.hapPhoneTel}`}>
              {practice.hapPhoneDisplay}
            </a>
            <p className="mt-3 max-w-xs">
              {practice.hapName}. Hier is de praktijk bij aangesloten. {practice.hapAddress}.
            </p>
          </div>
        </Container>
      </section>

      <section className="bg-mint-soft" aria-labelledby="huisartsen">
        <Container className="py-14 md:py-20">
          <h2 id="huisartsen" className="text-4xl font-bold md:text-5xl">
            Uw huisartsen
          </h2>
          <p className="mt-4 max-w-xl text-xl">
            U houdt uw eigen arts. Praktijk Vervat en praktijk de Bont delen deze balie.
          </p>
          <ul className="mt-12 grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-4">
            {homeDoctors.map((person) => (
              <li key={person.name}>
                <Link to="/praktijk" hash="team" className="block">
                  {person.photo ? <img src={person.photo} alt="" className="w-full bg-surface" /> : null}
                  <span className="mt-4 block text-xl font-bold leading-tight">{person.name}</span>
                  <span className="mt-1 block text-muted">{person.role}</span>
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-12 max-w-2xl border-t-4 border-oak-deep pt-6">
            Vanaf januari 2027 gaan Elleke Vervat en Alwine Kist samen verder als een
            associatie tot maatschap. De zorg blijft dezelfde.
          </p>
          <Link
            to="/praktijk"
            hash="team"
            className="mt-4 inline-flex min-h-11 items-center font-bold underline decoration-pine decoration-2 underline-offset-4"
          >
            Het hele team
          </Link>
        </Container>
      </section>
    </>
  );
}
