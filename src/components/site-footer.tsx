import { Link } from "@tanstack/react-router";
import { navItems, practice } from "@/content/practice";

export function SiteFooter() {
  return (
    <footer className="border-t border-line bg-surface">
      <div className="mx-auto grid w-full max-w-6xl gap-10 px-4 py-12 md:grid-cols-3 md:px-6">
        <div>
          <p className="font-serif text-2xl text-ink">{practice.name}</p>
          <p className="mt-3 text-ink">
            {practice.street}
            <br />
            {practice.postalCode} {practice.city}
          </p>
          <p className="mt-3">
            <a
              className="font-semibold text-ink underline decoration-pine underline-offset-4"
              href={`tel:${practice.phoneTel}`}
            >
              {practice.phoneDisplay}
            </a>
          </p>
          <p className="mt-2">
            <a
              className="font-semibold break-all text-ink underline decoration-pine underline-offset-4"
              href={`mailto:${practice.email}`}
            >
              {practice.email}
            </a>
          </p>
        </div>

        <nav aria-label="Footer">
          <p className="font-semibold text-ink">Pagina's</p>
          <ul className="mt-3 space-y-2">
            {navItems.map((item) => (
              <li key={item.to}>
                <Link
                  to={item.to}
                  className="inline-flex min-h-11 items-center text-ink underline decoration-line underline-offset-4"
                >
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link
                to="/spoed"
                className="inline-flex min-h-11 items-center font-semibold text-signal underline decoration-signal underline-offset-4"
              >
                Spoed
              </Link>
            </li>
          </ul>
        </nav>

        <div>
          <p className="font-semibold text-ink">Buiten openingstijden</p>
          <p className="mt-3">{practice.hapName}</p>
          <p className="mt-2">
            <a
              className="font-serif text-3xl text-ink"
              href={`tel:${practice.hapPhoneTel}`}
            >
              {practice.hapPhoneDisplay}
            </a>
          </p>
          <p className="mt-3">
            <a
              className="inline-flex min-h-11 items-center font-semibold text-ink underline decoration-pine underline-offset-4"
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
      <div className="border-t border-line">
        <p className="mx-auto w-full max-w-6xl px-4 py-4 text-base text-muted md:px-6">
          Zet geen medische gegevens in een gewone mail of in het contactformulier.
          Voor vertrouwelijke berichten gebruikt u het Zorgmailportaal, of u belt de praktijk.
        </p>
      </div>
    </footer>
  );
}
