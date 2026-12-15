import { useId, useState, type FormEvent, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { practice, subjects } from "@/content/practice";
import {
  mailtoHref,
  subjectLabel,
  validateContact,
  type ContactErrors,
  type ContactInput,
  type ContactValue,
} from "@/lib/contact-form";

const empty: ContactInput = {
  naam: "",
  telefoon: "",
  email: "",
  onderwerp: "",
  bericht: "",
  geenSpoed: false,
};

const fieldClass =
  "mt-2 w-full min-h-12 border border-line bg-surface px-3 text-ink";

export function ContactForm() {
  const baseId = useId();
  const [fields, setFields] = useState<ContactInput>(empty);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [ready, setReady] = useState<ContactValue | null>(null);

  function update<K extends keyof ContactInput>(key: K, value: ContactInput[K]) {
    setFields((current) => ({ ...current, [key]: value }));
    setErrors((current) => {
      if (!current[key]) return current;
      const next = { ...current };
      delete next[key];
      return next;
    });
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const result = validateContact(fields);
    if (!result.ok) {
      setErrors(result.errors);
      setReady(null);
      const first = Object.keys(result.errors)[0];
      if (first) {
        document.getElementById(`${baseId}-${first}`)?.focus();
      }
      return;
    }
    setErrors({});
    setReady(result.value);
  }

  if (ready) {
    return (
      <div className="border border-line bg-surface p-6 md:p-8" role="status">
        <h2 className="font-serif text-3xl text-ink">Het formulier is in orde</h2>
        <p className="mt-4 max-w-xl">
          Deze website verstuurt uw bericht niet en bewaart het niet. Zo blijft er
          niets achter op een server. Hieronder staat wat u invulde. Open daarna
          uw mailprogramma, of bel de praktijk.
        </p>
        <dl className="mt-6 space-y-3 border-t border-line pt-6">
          <div>
            <dt className="text-sm font-semibold text-muted">Naam</dt>
            <dd>{ready.naam}</dd>
          </div>
          <div>
            <dt className="text-sm font-semibold text-muted">Telefoon</dt>
            <dd>{ready.telefoon}</dd>
          </div>
          <div>
            <dt className="text-sm font-semibold text-muted">Mail</dt>
            <dd className="break-all">{ready.email}</dd>
          </div>
          <div>
            <dt className="text-sm font-semibold text-muted">Onderwerp</dt>
            <dd>{subjectLabel(ready.onderwerp)}</dd>
          </div>
          <div>
            <dt className="text-sm font-semibold text-muted">Bericht</dt>
            <dd className="whitespace-pre-wrap">{ready.bericht}</dd>
          </div>
        </dl>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <a
            href={mailtoHref(ready)}
            className="inline-flex min-h-12 items-center justify-center bg-pine px-5 font-semibold text-paper transition-colors duration-200 hover:bg-pine-deep"
          >
            Open dit bericht in uw mail
          </a>
          <button
            type="button"
            className="inline-flex min-h-12 items-center justify-center border-2 border-ink px-5 font-semibold text-ink"
            onClick={() => {
              setReady(null);
              setFields(empty);
            }}
          >
            Nieuw bericht
          </button>
        </div>
        <p className="mt-6 text-ink">
          Liever bellen?{" "}
          <a className="font-semibold underline decoration-pine underline-offset-4" href={`tel:${practice.phoneTel}`}>
            {practice.phoneDisplay}
          </a>
          . Voor een vertrouwelijk bericht gebruikt u het{" "}
          <Link className="font-semibold underline decoration-pine underline-offset-4" to="/zorgmail">
            Zorgmailportaal
          </Link>
          .
        </p>
      </div>
    );
  }

  const errorEntries = Object.entries(errors).filter((entry) => entry[1]);

  return (
    <form className="border border-line bg-surface p-6 md:p-8" onSubmit={onSubmit} noValidate>
      <h2 className="font-serif text-3xl text-ink">Stel een vraag</h2>
      <p className="mt-3 max-w-xl">
        Alleen voor zaken die kunnen wachten. Zet hier geen medische details in.
        Bij spoed belt u direct.
      </p>

      {errorEntries.length > 0 ? (
        <div className="mt-5 border border-signal bg-signal-soft p-4 text-signal" role="alert">
          <p className="font-semibold">Controleer het formulier.</p>
          <ul className="mt-2 list-disc pl-5">
            {errorEntries.map(([key, message]) => (
              <li key={key}>
                <a className="underline underline-offset-4" href={`#${baseId}-${key}`}>
                  {message}
                </a>
              </li>
            ))}
          </ul>
        </div>
      ) : null}

      <div className="mt-6 space-y-5">
        <Field
          id={`${baseId}-naam`}
          label="Naam"
          error={errors.naam}
          required
        >
          <input
            id={`${baseId}-naam`}
            name="naam"
            autoComplete="name"
            className={fieldClass}
            value={fields.naam}
            aria-invalid={Boolean(errors.naam)}
            aria-describedby={errors.naam ? `${baseId}-naam-fout` : undefined}
            onChange={(event) => update("naam", event.target.value)}
          />
        </Field>

        <Field
          id={`${baseId}-telefoon`}
          label="Telefoon"
          error={errors.telefoon}
          required
        >
          <input
            id={`${baseId}-telefoon`}
            name="telefoon"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            className={fieldClass}
            value={fields.telefoon}
            aria-invalid={Boolean(errors.telefoon)}
            aria-describedby={errors.telefoon ? `${baseId}-telefoon-fout` : undefined}
            onChange={(event) => update("telefoon", event.target.value)}
          />
        </Field>

        <Field
          id={`${baseId}-email`}
          label="Mailadres"
          error={errors.email}
          required
        >
          <input
            id={`${baseId}-email`}
            name="email"
            type="email"
            autoComplete="email"
            className={fieldClass}
            value={fields.email}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? `${baseId}-email-fout` : undefined}
            onChange={(event) => update("email", event.target.value)}
          />
        </Field>

        <Field
          id={`${baseId}-onderwerp`}
          label="Onderwerp"
          error={errors.onderwerp}
          required
        >
          <select
            id={`${baseId}-onderwerp`}
            name="onderwerp"
            className={fieldClass}
            value={fields.onderwerp}
            aria-invalid={Boolean(errors.onderwerp)}
            aria-describedby={errors.onderwerp ? `${baseId}-onderwerp-fout` : undefined}
            onChange={(event) => update("onderwerp", event.target.value)}
          >
            <option value="">Kies een onderwerp</option>
            {subjects.map((item) => (
              <option key={item.value} value={item.value}>
                {item.label}
              </option>
            ))}
          </select>
        </Field>

        <Field
          id={`${baseId}-bericht`}
          label="Bericht"
          error={errors.bericht}
          required
          hint="Geen uitslagen, klachten of medicatiegegevens. Die horen niet in dit formulier."
        >
          <textarea
            id={`${baseId}-bericht`}
            name="bericht"
            rows={6}
            className={`${fieldClass} min-h-36 py-3`}
            value={fields.bericht}
            aria-invalid={Boolean(errors.bericht)}
            aria-describedby={
              errors.bericht
                ? `${baseId}-bericht-fout ${baseId}-bericht-hint`
                : `${baseId}-bericht-hint`
            }
            onChange={(event) => update("bericht", event.target.value)}
          />
        </Field>

        <div>
          <label className="flex min-h-12 items-start gap-3" htmlFor={`${baseId}-geenSpoed`}>
            <input
              id={`${baseId}-geenSpoed`}
              name="geenSpoed"
              type="checkbox"
              className="mt-1 size-5 accent-pine"
              checked={fields.geenSpoed}
              aria-invalid={Boolean(errors.geenSpoed)}
              aria-describedby={errors.geenSpoed ? `${baseId}-geenSpoed-fout` : undefined}
              onChange={(event) => update("geenSpoed", event.target.checked)}
            />
            <span>Dit is geen spoed. Het kan wachten tot een werkdag.</span>
          </label>
          {errors.geenSpoed ? (
            <p id={`${baseId}-geenSpoed-fout`} className="mt-2 text-signal">
              {errors.geenSpoed}
            </p>
          ) : null}
        </div>
      </div>

      <button
        type="submit"
        className="mt-6 inline-flex min-h-12 items-center justify-center bg-pine px-5 font-semibold text-paper transition-colors duration-200 hover:bg-pine-deep"
      >
        Controleer mijn bericht
      </button>
    </form>
  );
}

function Field({
  id,
  label,
  error,
  hint,
  required,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  hint?: string;
  required?: boolean;
  children: ReactNode;
}) {
  return (
    <div>
      <label className="font-semibold text-ink" htmlFor={id}>
        {label}
        {required ? <span className="font-normal text-muted"> (verplicht)</span> : null}
      </label>
      {hint ? (
        <p id={`${id}-hint`} className="mt-1 text-muted">
          {hint}
        </p>
      ) : null}
      {children}
      {error ? (
        <p id={`${id}-fout`} className="mt-2 text-signal">
          {error}
        </p>
      ) : null}
    </div>
  );
}
