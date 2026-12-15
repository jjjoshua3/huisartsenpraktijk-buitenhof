import { createFileRoute, Link } from "@tanstack/react-router";
import { Container } from "@/components/container";
import { practice } from "@/content/practice";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/zorgmail")({
  head: () =>
    pageHead(
      "Veilig berichten via Zorgmail | Huisartsenpraktijk Buitenhof",
      "Vertrouwelijke zorgberichten wisselt de praktijk uit via het Zorgmailportaal, ingericht op NTA 7516, NEN 7510, 7512 en 7513. Geen formeel certificaat.",
    ),
  component: ZorgmailPage,
});

const measures = [
  {
    term: "NTA 7516",
    text: "Er is een toelatingslijst van bekende zorgadressen. Het bericht gaat via een beveiligde route. In een gewone inbox staat geen leesbare zorginhoud.",
  },
  {
    term: "NEN 7510",
    text: "De norm voor informatiebeveiliging in de zorg: wie mag erbij, hoe worden gegevens beschermd, en wat gebeurt er bij een incident.",
  },
  {
    term: "NEN 7512",
    text: "Afspraken over vertrouwde domeinen, zodat een bericht niet zomaar van een vals adres kan lijken te komen.",
  },
  {
    term: "NEN 7513",
    text: "Logging. Zo is na te gaan wie gegevens heeft bekeken of verstuurd.",
  },
  {
    term: "AVG",
    text: "De privacywet. Gegevens worden alleen gebruikt voor de zorg en niet langer bewaard dan nodig is.",
  },
  {
    term: "Besluit elektronische gegevensverwerking",
    text: "Het Besluit elektronische gegevensverwerking door zorgaanbieders. Dat zijn de wettelijke regels voor het digitaal verwerken van zorggegevens.",
  },
  {
    term: "Inloggen",
    text: "Toegang via eIDAS, met een wachtwoord en een authenticator. Eén wachtwoord is niet genoeg.",
  },
  {
    term: "Mailbeveiliging",
    text: "De verbinding is versleuteld met TLS. SPF, DKIM en DMARC helpen nepmail tegen te houden. DNSSEC en DANE controleren het adres en het certificaat.",
  },
];

function ZorgmailPage() {
  return (
    <>
      <header className="border-b border-line">
        <Container className="py-10 md:py-14">
          <p className="text-sm font-semibold tracking-wide text-pine uppercase">
            Vertrouwelijk
          </p>
          <h1 className="mt-3 max-w-3xl font-serif text-4xl text-ink md:text-5xl">
            Veilig berichten via het Zorgmailportaal
          </h1>
          <p className="mt-4 max-w-2xl text-xl text-ink">
            Een gewone mail is niet veilig voor medische gegevens. Patiënten,
            verwijzers en ketenpartners gebruiken daarom het Zorgmailportaal als
            een bericht wél zorginhoud heeft.
          </p>
        </Container>
      </header>

      <section className="border-b border-line" aria-labelledby="patienten">
        <Container className="grid gap-8 py-10 md:grid-cols-12 md:py-14">
          <div className="md:col-span-5">
            <h2 id="patienten" className="font-serif text-3xl text-ink">
              Voor patiënten
            </h2>
          </div>
          <div className="md:col-span-7">
            <p>
              Heeft u iets te sturen dat anderen niet mogen lezen? Bel de praktijk.
              Wij leggen uit hoe u het portaal gebruikt. Zet klachten, uitslagen
              of medicatie niet in het contactformulier en niet in een gewone mail.
            </p>
            <p className="mt-4">
              Dingen die kunnen wachten, zoals een afspraak of herhaalmedicatie,
              regelt u via{" "}
              <Link className="font-semibold underline decoration-pine underline-offset-4" to="/mijn-gezondheid">
                MijnGezondheid.net
              </Link>
              . Dat is een ander portaal, met DigiD.
            </p>
            <a
              href={`tel:${practice.phoneTel}`}
              className="mt-6 inline-flex min-h-12 items-center bg-pine px-5 font-semibold text-paper"
            >
              Bel {practice.phoneDisplay}
            </a>
          </div>
        </Container>
      </section>

      <section className="border-b border-line bg-surface" aria-labelledby="verwijzers">
        <Container className="grid gap-8 py-10 md:grid-cols-12 md:py-14">
          <div className="md:col-span-5">
            <h2 id="verwijzers" className="font-serif text-3xl text-ink">
              Voor verwijzers en partners
            </h2>
          </div>
          <div className="md:col-span-7">
            <p>
              Verwijzers en ketenpartners sturen berichten en bijlagen via het
              Zorgmailportaal. Het algemene mailadres van de praktijk is{" "}
              <a className="font-semibold underline decoration-pine underline-offset-4" href={`mailto:${practice.email}`}>
                {practice.email}
              </a>
              . Gebruik dat adres niet voor leesbare zorginhoud buiten de
              beveiligde route.
            </p>
          </div>
        </Container>
      </section>

      <section className="border-b border-line" aria-labelledby="maatstaf">
        <Container className="py-10 md:py-14">
          <h2 id="maatstaf" className="font-serif text-3xl text-ink md:text-4xl">
            De maatstaf van het portaal
          </h2>
          <p className="mt-4 max-w-3xl">
            Het portaal is ingericht op de normen en maatregelen die in de zorg
            gelden. Hieronder staat in gewone taal wat dat betekent.
          </p>
          <dl className="mt-8 divide-y divide-line border-y border-line">
            {measures.map((item) => (
              <div key={item.term} className="grid gap-2 py-6 md:grid-cols-12">
                <dt className="font-semibold text-ink md:col-span-4">{item.term}</dt>
                <dd className="md:col-span-8">{item.text}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      <section aria-labelledby="eerlijk">
        <Container className="py-10 md:py-14">
          <div className="border border-ink bg-surface p-6 md:p-8">
            <h2 id="eerlijk" className="font-serif text-3xl text-ink">
              Eerlijk over certificering
            </h2>
            <p className="mt-4 max-w-3xl text-lg">
              Dit is de maatstaf waarop het portaal is gebouwd. Het is geen
              formeel gecertificeerd product. Wij zeggen dus niet dat een
              externe instantie een certificaat heeft afgegeven.
            </p>
          </div>
        </Container>
      </section>
    </>
  );
}
