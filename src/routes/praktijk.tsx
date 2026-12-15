import { createFileRoute, Link } from "@tanstack/react-router";
import { Container } from "@/components/container";
import {
  assistants,
  buildingPartners,
  doctorsDeBont,
  doctorsVervat,
  goodToKnow,
  news,
  support,
  type TeamPerson,
} from "@/content/practice";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/praktijk")({
  head: () =>
    pageHead(
      "Praktijk, team en mededelingen | Huisartsenpraktijk Buitenhof",
      "Huisartsen Elleke Vervat, Alwine Kist, Leonie de Bont en het team. Associatie tot maatschap per januari 2027 en actuele mededelingen.",
    ),
  component: PraktijkPage,
});

function PraktijkPage() {
  return (
    <>
      <header className="border-b border-line">
        <Container className="py-10 md:py-14">
          <p className="text-sm font-semibold tracking-wide text-pine uppercase">
            De praktijk
          </p>
          <h1 className="mt-3 max-w-3xl font-serif text-4xl text-ink md:text-5xl">
            Team, werkwijze en mededelingen
          </h1>
          <p className="mt-4 max-w-2xl text-xl text-ink">
            Huisartsenpraktijk Buitenhof is het adres van twee huisartsenteams:
            praktijk Vervat en praktijk de Bont. U deelt het gebouw, de
            assistentes en het telefoonnummer.
          </p>
        </Container>
      </header>

      <section className="border-b border-line" aria-labelledby="werkwijze">
        <Container className="py-10 md:py-14">
          <h2 id="werkwijze" className="font-serif text-3xl text-ink md:text-4xl">
            Zo werken wij
          </h2>
          <ol className="mt-8 max-w-3xl divide-y divide-line border-y border-line">
            <li className="py-5">
              <p className="font-semibold text-ink">Kan het wachten?</p>
              <p className="mt-1">
                Maak een afspraak of stel een vraag via{" "}
                <Link className="font-semibold underline decoration-pine underline-offset-4" to="/mijn-gezondheid">
                  MijnGezondheid.net
                </Link>
                . Wij reageren binnen drie werkdagen.
              </p>
            </li>
            <li className="py-5">
              <p className="font-semibold text-ink">Is het spoed op een werkdag?</p>
              <p className="mt-1">
                Bel de praktijk. Tijdens de lunch is de deur dicht, de telefoon
                niet. Volg het keuzemenu.
              </p>
            </li>
            <li className="py-5">
              <p className="font-semibold text-ink">Is de praktijk dicht?</p>
              <p className="mt-1">
                Bel de huisartsenpost. Op de{" "}
                <Link className="font-semibold underline decoration-pine underline-offset-4" to="/spoed">
                  spoedpagina
                </Link>{" "}
                staat welk nummer u belt.
              </p>
            </li>
          </ol>
        </Container>
      </section>

      <section className="border-b border-line" aria-labelledby="weten">
        <Container className="py-10 md:py-14">
          <h2 id="weten" className="font-serif text-3xl text-ink md:text-4xl">
            Goed om te weten
          </h2>
          <dl className="mt-8 divide-y divide-line border-y border-line">
            {goodToKnow.map((item) => (
              <div key={item.title} className="grid gap-2 py-5 md:grid-cols-12">
                <dt className="font-semibold text-ink md:col-span-3">{item.title}</dt>
                <dd className="md:col-span-9">{item.text}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      <section className="border-b border-line bg-surface" aria-labelledby="team">
        <Container className="py-10 md:py-14">
          <h2 id="team" className="scroll-mt-28 font-serif text-3xl text-ink md:text-4xl">
            Het team
          </h2>

          <div className="mt-10 grid gap-12 lg:grid-cols-2">
            <TeamBlock
              title="Praktijk Vervat"
              intro="Elleke Vervat en Alwine Kist. Vanaf januari 2027 een associatie tot maatschap."
              people={doctorsVervat}
            />
            <TeamBlock
              title="Praktijk de Bont"
              intro="Leonie de Bont en de huisartsen die waarnemen."
              people={doctorsDeBont}
            />
          </div>

          <div className="mt-12 grid gap-12 lg:grid-cols-2">
            <TeamBlock title="Doktersassistentes" people={assistants} />
            <TeamBlock
              title="Praktijkondersteuners"
              intro="Zij begeleiden onder meer chronische ziekten en geestelijke gezondheid."
              people={support}
            />
          </div>

          <p className="mt-12 max-w-2xl border-t border-line pt-6 text-muted">
            In memoriam. Teun was onze praktijkknuffel.
          </p>
          <img
            src="/media/team/teun.jpg"
            alt="Teun, de praktijkknuffel"
            className="mt-4 aspect-[4/3] w-full max-w-xs object-cover"
          />
        </Container>
      </section>

      <section className="border-b border-line" aria-labelledby="mededelingen">
        <Container className="py-10 md:py-14">
          <h2 id="mededelingen" className="scroll-mt-28 font-serif text-3xl text-ink md:text-4xl">
            Mededelingen
          </h2>
          <p className="mt-3 max-w-2xl">
            Actuele berichten van de praktijk. Oudere tekst herhalen wij hier niet.
          </p>
          <div className="mt-8 border-t border-line">
            {news.map((item) => (
              <article key={item.id} id={item.id} className="scroll-mt-28 border-b border-line py-8">
                <p className="text-sm font-semibold tracking-wide text-pine uppercase">
                  {item.when}
                </p>
                <h3 className="mt-2 font-serif text-3xl text-ink">{item.title}</h3>
                <p className="mt-3 max-w-2xl">{item.body}</p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section aria-labelledby="gebouw">
        <Container className="py-10 md:py-14">
          <h2 id="gebouw" className="font-serif text-3xl text-ink md:text-4xl">
            In hetzelfde gebouw
          </h2>
          <p className="mt-3 max-w-2xl">
            Deze zorgverleners zitten op hetzelfde adres. Zij horen niet bij het
            huisartsenteam. Een afspraak maakt u bij hen zelf.
          </p>
          <ul className="mt-8 divide-y divide-line border-y border-line">
            {buildingPartners.map((partner) => (
              <li key={partner.name} className="py-5">
                <p className="font-serif text-2xl text-ink">{partner.name}</p>
                <p className="mt-1 text-muted">{partner.people}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>
    </>
  );
}

function TeamBlock({
  title,
  intro,
  people,
}: {
  title: string;
  intro?: string;
  people: TeamPerson[];
}) {
  return (
    <div>
      <h3 className="font-serif text-2xl text-ink">{title}</h3>
      {intro ? <p className="mt-2 text-muted">{intro}</p> : null}
      <ul className="mt-5 grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3">
        {people.map((person) => (
          <li key={person.name}>
            {person.photo ? (
              <img
                src={person.photo}
                alt=""
                className="aspect-[3/4] w-full object-cover object-top"
              />
            ) : null}
            <p className={`${person.photo ? "mt-3" : ""} font-semibold text-ink`}>{person.name}</p>
            <p className="text-ink">{person.role}</p>
            {person.note ? <p className="mt-1 text-muted">{person.note}</p> : null}
          </li>
        ))}
      </ul>
    </div>
  );
}
