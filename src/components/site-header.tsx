import { useEffect, useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { navItems, practice } from "@/content/practice";

export function SiteHeader() {
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="sticky top-0 z-30 bg-paper text-ink">
      <div className="mx-auto flex w-full max-w-6xl items-center gap-3 px-4 py-3 md:px-6">
        <Link
          to="/"
          className="min-w-0 shrink"
          aria-label={`${practice.name}, naar de homepage`}
        >
          <img
            src="/media/logo.png"
            alt="Huisartsenpraktijk Buitenhof"
            className="hidden h-8 w-auto sm:block"
          />
          <span className="text-sm leading-tight font-bold sm:hidden">
            Huisartsenpraktijk
            <br />
            Buitenhof
          </span>
        </Link>

        <nav className="ml-auto hidden items-center gap-1 lg:flex" aria-label="Hoofdmenu">
          {navItems.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              activeOptions={{ exact: item.exact }}
              className="inline-flex min-h-11 items-center px-3 text-ink"
              activeProps={{
                className:
                  "inline-flex min-h-11 items-center px-3 font-bold text-ink underline decoration-signal decoration-2 underline-offset-8",
              }}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-2 lg:ml-3">
          <a
            href={`tel:${practice.phoneTel}`}
            className="hidden min-h-11 items-center font-bold text-ink xl:inline-flex"
          >
            {practice.phoneDisplay}
          </a>
          <Link
            to="/spoed"
            className="inline-flex min-h-11 items-center bg-signal px-3 font-bold text-paper transition-colors duration-200 hover:bg-signal-deep sm:px-4"
          >
            Spoed
          </Link>
          <button
            type="button"
            className="inline-flex min-h-11 min-w-11 items-center justify-center border border-ink text-ink lg:hidden"
            aria-expanded={open}
            aria-controls="mobiel-menu"
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
            <span className="sr-only">{open ? "Sluit menu" : "Open menu"}</span>
          </button>
        </div>
      </div>
      <div className="flex h-1.5" aria-hidden="true">
        <span className="flex-1 bg-mint" />
        <span className="flex-1 bg-lime" />
        <span className="flex-1 bg-oak-deep" />
        <span className="w-16 bg-signal" />
      </div>

      {open ? (
        <nav
          id="mobiel-menu"
          aria-label="Mobiel menu"
          className="border-t border-line bg-paper lg:hidden"
        >
          <ul className="mx-auto w-full max-w-6xl px-4 py-2 md:px-6">
            <li>
              <a
                href={`tel:${practice.phoneTel}`}
                className="flex min-h-12 items-center border-b border-line font-bold text-ink"
              >
                Bel {practice.phoneDisplay}
              </a>
            </li>
            {navItems.map((item) => (
              <li key={item.to}>
                <Link
                  to={item.to}
                  activeOptions={{ exact: item.exact }}
                  className="flex min-h-12 items-center border-b border-line text-ink"
                  activeProps={{
                    className:
                      "flex min-h-12 items-center border-b border-line font-bold text-ink",
                  }}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      ) : null}
    </header>
  );
}
