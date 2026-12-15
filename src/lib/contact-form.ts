import { practice, subjects, type SubjectValue } from "@/content/practice";

export type ContactInput = {
  naam: string;
  telefoon: string;
  email: string;
  onderwerp: string;
  bericht: string;
  geenSpoed: boolean;
};

export type ContactValue = {
  naam: string;
  telefoon: string;
  email: string;
  onderwerp: SubjectValue;
  bericht: string;
  geenSpoed: true;
};

export type ContactErrors = Partial<Record<keyof ContactInput, string>>;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const SUBJECTS = new Set<string>(subjects.map((item) => item.value));

export function validateContact(
  input: ContactInput,
): { ok: true; value: ContactValue } | { ok: false; errors: ContactErrors } {
  const errors: ContactErrors = {};
  const naam = input.naam.trim();
  const telefoon = input.telefoon.trim();
  const email = input.email.trim();
  const bericht = input.bericht.trim();
  const digits = telefoon.replace(/\D/g, "");

  if (naam.length < 2) errors.naam = "Vul uw naam in.";
  if (digits.length < 10) errors.telefoon = "Vul een telefoonnummer in.";
  if (!EMAIL.test(email)) errors.email = "Vul een geldig mailadres in.";
  if (!SUBJECTS.has(input.onderwerp)) {
    errors.onderwerp = "Kies waar uw vraag over gaat.";
  }
  if (bericht.length < 12) {
    errors.bericht = "Schrijf kort waar het over gaat.";
  } else if (bericht.length > 2000) {
    errors.bericht = "Maak uw bericht korter dan 2000 tekens.";
  }
  if (!input.geenSpoed) {
    errors.geenSpoed =
      "Vink aan dat dit geen spoed is. Bij spoed belt u de praktijk of 112.";
  }

  if (Object.keys(errors).length > 0) return { ok: false, errors };

  return {
    ok: true,
    value: {
      naam,
      telefoon,
      email,
      onderwerp: input.onderwerp as SubjectValue,
      bericht,
      geenSpoed: true,
    },
  };
}

export function subjectLabel(value: SubjectValue): string {
  return subjects.find((item) => item.value === value)?.label ?? value;
}

export function mailtoHref(value: ContactValue): string {
  const subject = `Vraag via de website: ${subjectLabel(value.onderwerp)}`;
  const body = [
    `Naam: ${value.naam}`,
    `Telefoon: ${value.telefoon}`,
    `Mail: ${value.email}`,
    `Onderwerp: ${subjectLabel(value.onderwerp)}`,
    "",
    value.bericht,
    "",
    "Dit is geen spoed. Het bericht is ingevuld op de website en nog niet verstuurd.",
  ].join("\n");

  return `mailto:${practice.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
