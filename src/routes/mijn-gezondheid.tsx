import { createFileRoute } from "@tanstack/react-router";
import { Container } from "@/components/container";
import { patientActions, practice } from "@/content/practice";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/mijn-gezondheid")({
  head: () =>
    pageHead(
      "Afspraak en MijnGezondheid.net | Huisartsenpraktijk Buitenhof",
      "Log in met DigiD op MijnGezondheid.net voor een afspraak, uitslagen, herhaalmedicatie en uw dossier. Hulp nodig? Bel 010 421 40 77.",
    ),
  component: PortalPage,
});

const extra = [
  {
    id: "vraag",
    title: "Een vraag stellen",
    text: "U kunt een vraag stellen die kan wachten, soms met een foto, bijvoorbeeld van een huidplek. Schrijf wat u ziet en sinds wanneer. Kies bij een vervolg de bestaande klacht. Wij antwoorden binnen drie werkdagen.",
  },
];

function PortalPage() {
  return (
    <>
      <header className="border-b border-line">
        <Container className="py-10 md:py-14">
          <p className="text-sm font-semibold tracking-wide text-pine uppercase">
            Patiëntportaal
          </p>
          <h1 className="mt-3 max-w-3xl font-serif text-4xl text-ink md:text-5xl">
            MijnGezondheid.net
          </h1>
          <p className="mt-4 max-w-2xl text-xl text-ink">
            Hier regelt u zaken die kunnen wachten. U logt in met DigiD. Dit is
            niet voor spoed. Bij spoed belt u de praktijk of 112.
          </p>
          <a
            href={practice.portalUrl}
            className="mt-8 inline-flex min-h-12 items-center bg-pine px-5 font-semibold text-paper transition-colors duration-200 hover:bg-pine-deep"
            target="_blank"
            rel="noreferrer"
          >
            Ga naar {practice.portalLabel}
            <span className="sr-only"> (opent in een nieuw venster)</span>
          </a>
        </Container>
      </header>

      <section className="border-b border-line bg-surface" aria-labelledby="stappen">
        <Container className="py-10 md:py-14">
          <h2 id="stappen" className="font-serif text-3xl text-ink">
            Inloggen in drie stappen
          </h2>
          <ol className="mt-8 grid gap-4 md:grid-cols-3">
            {[
              "Open www.mijngezondheid.net op uw telefoon of computer.",
              "Kies inloggen met DigiD. Houd uw gebruikersnaam, wachtwoord en controlecode bij de hand.",
              "Kies wat u wilt doen: afspraak, uitslag, medicatie, vraag of dossier.",
            ].map((step, index) => (
              <li key={step} className="border border-line bg-paper p-5">
                <p className="font-serif text-3xl text-pine">0{index + 1}</p>
                <p className="mt-3 text-ink">{step}</p>
              </li>
            ))}
          </ol>
          <p className="mt-6 max-w-2xl text-ink">
            U kunt ook de app MedGemak gebruiken. Inloggen gaat ook daar met DigiD.
            Deel uw DigiD wachtwoord met niemand, ook niet met de praktijk.
          </p>
        </Container>
      </section>

      <section className="border-b border-line" aria-labelledby="mogelijk">
        <Container className="py-10 md:py-14">
          <h2 id="mogelijk" className="font-serif text-3xl text-ink">
            Wat u kunt doen
          </h2>
          <div className="mt-8 divide-y divide-line border-y border-line">
            {patientActions.map((action) => (
              <article key={action.id} id={action.id} className="scroll-mt-28 py-7">
                <h3 className="font-serif text-2xl text-ink md:text-3xl">{action.title}</h3>
                <p className="mt-2 max-w-2xl">{action.text}</p>
              </article>
            ))}
            {extra.map((action) => (
              <article key={action.id} id={action.id} className="scroll-mt-28 py-7">
                <h3 className="font-serif text-2xl text-ink md:text-3xl">{action.title}</h3>
                <p className="mt-2 max-w-2xl">{action.text}</p>
              </article>
            ))}
          </div>
          <p className="mt-6 max-w-2xl text-muted">
            Uitslagen kunnen iets later in het portaal staan dan de uitslag bij
            het laboratorium. Wij plaatsen ze nadat een arts ze heeft bekeken.
          </p>
        </Container>
      </section>

      <section className="scroll-mt-28 bg-pine-soft" aria-labelledby="hulp-titel" id="hulp">
        <Container className="py-10 md:py-14">
          <h2 id="hulp-titel" className="font-serif text-3xl text-ink">
            Lukt aanmelden of inloggen niet?
          </h2>
          <p className="mt-4 max-w-2xl">
            Bel of mail de praktijk. Een medewerker helpt u op weg. Neem de tijd
            en zorg dat u DigiD bij de hand hebt als u belt.
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <a
              href={`tel:${practice.phoneTel}`}
              className="inline-flex min-h-12 items-center justify-center bg-pine px-5 font-semibold text-paper"
            >
              Bel {practice.phoneDisplay}
            </a>
            <a
              href={`mailto:${practice.email}`}
              className="inline-flex min-h-12 items-center justify-center border-2 border-ink bg-surface px-5 font-semibold text-ink"
            >
              {practice.email}
            </a>
          </div>
        </Container>
      </section>
    </>
  );
}
