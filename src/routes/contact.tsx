import { createFileRoute } from "@tanstack/react-router";
import { ContactForm } from "@/components/contact-form";
import { Container } from "@/components/container";
import { HoursCard } from "@/components/hours-card";
import { practice } from "@/content/practice";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/contact")({
  head: () =>
    pageHead(
      "Contact | Huisartsenpraktijk Buitenhof",
      "Bel 010 421 40 77 of mail centraal@hapbuitenhof.nl. Adres: Niels Bohrplaats 9, 3068 JK Rotterdam. Deur dicht tussen 12:00 en 13:00.",
    ),
  component: ContactPage,
});

function ContactPage() {
  return (
    <>
      <header className="border-b border-line">
        <Container className="py-10 md:py-14">
          <p className="text-sm font-semibold tracking-wide text-pine uppercase">
            Bereikbaarheid
          </p>
          <h1 className="mt-3 font-serif text-4xl text-ink md:text-5xl">Contact</h1>
          <p className="mt-4 max-w-2xl text-xl text-ink">
            Voor een vraag die kan wachten. Bij spoed belt u, ook als de deur
            tijdens de lunch dicht is.
          </p>
        </Container>
      </header>

      <section className="border-b border-line">
        <Container className="grid gap-8 py-10 md:py-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <HoursCard />
            <div className="mt-6 border border-line bg-surface p-6">
              <h2 className="font-serif text-2xl text-ink">Mail</h2>
              <p className="mt-2">
                Voor een korte, niet vertrouwelijke vraag.
              </p>
              <a
                className="mt-3 inline-flex min-h-11 items-center break-all font-semibold text-ink underline decoration-pine underline-offset-4"
                href={`mailto:${practice.email}`}
              >
                {practice.email}
              </a>
              <p className="mt-4 text-muted">
                Medische gegevens horen niet in een gewone mail. Gebruik daarvoor
                het Zorgmailportaal of bel ons.
              </p>
            </div>
          </div>
          <div className="lg:col-span-7">
            <ContactForm />
          </div>
        </Container>
      </section>
    </>
  );
}
