import { Link } from "@tanstack/react-router";
import { navItems, practice } from "@/content/practice";

export function SiteFooter() {
  return (
    <footer className="bg-pine text-paper">
      <div className="flex h-1.5" aria-hidden="true">
        <span className="w-16 bg-signal" />
        <span className="flex-1 bg-oak-deep" />
        <span className="flex-1 bg-lime" />
        <span className="flex-1 bg-mint" />
      </div>
      <div className="mx-auto grid w-full max-w-6xl gap-10 px-4 py-14 md:grid-cols-3 md:px-6">
        <div>
          <img src="/media/logo-wit.svg" alt="" className="h-8 w-auto" />
          <p className="mt-5 text-lg">
            {practice.street}
            <br />
            {practice.postalCode} {practice.city}
          </p>
          <p className="mt-3">
            <a className="font-bold underline decoration-white/40 underline-offset-4" href={`tel:${practice.phoneTel}`}>
              {practice.phoneDisplay}
            </a>
          </p>
          <p className="mt-2">
            <a
              className="font-bold break-all underline decoration-white/40 underline-offset-4"
              href={`mailto:${practice.email}`}
            >
              {practice.email}
            </a>
          </p>
        </div>

        <nav aria-label="Footer">
          <p className="font-bold">Pagina's</p>
          <ul className="mt-3 space-y-1">
            {navItems.map((item) => (
              <li key={item.to}>
                <Link
                  to={item.to}
                  className="inline-flex min-h-11 items-center underline decoration-white/40 underline-offset-4"
                >
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link
                to="/spoed"
                className="inline-flex min-h-11 items-center font-bold underline decoration-signal decoration-2 underline-offset-4"
              >
                Spoed
              </Link>
            </li>
          </ul>
        </nav>

        <div>
          <p className="font-bold">Avond, nacht en weekend</p>
          <p className="mt-3">{practice.hapName}. Hier is de praktijk bij aangesloten.</p>
          <p className="mt-3">
            <a className="text-3xl font-bold" href={`tel:${practice.hapPhoneTel}`}>
              {practice.hapPhoneDisplay}
            </a>
          </p>
          <p className="mt-2">{practice.hapAddress}</p>
          <p className="mt-3">
            <a
              className="inline-flex min-h-11 items-center font-bold underline decoration-white/40 underline-offset-4"
              href={practice.hapUrl}
              target="_blank"
              rel="noreferrer"
            >
              {practice.hapUrlLabel}
              <span className="sr-only"> (opent in een nieuw venster)</span>
            </a>
          </p>
        </div>
      </div>
      <div className="border-t border-white/20">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-3 px-4 py-4 md:flex-row md:items-end md:justify-between md:px-6">
          <p className="max-w-2xl">
            Zet geen medische gegevens in een gewone mail of in het contactformulier.
            Voor vertrouwelijke berichten gebruikt u het Zorgmailportaal, of u belt de praktijk.
          </p>
          <p className="shrink-0">
            Ontworpen door{" "}
            <a
              href="https://jjjoshua3.nl"
              className="font-bold underline decoration-white/40 underline-offset-4"
              target="_blank"
              rel="noreferrer"
            >
              jjjoshua3
              <span className="sr-only"> (opent in een nieuw venster)</span>
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
