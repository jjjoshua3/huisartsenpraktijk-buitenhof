import { createRootRoute, HeadContent, Link, Outlet, Scripts } from "@tanstack/react-router";
import { AuthProvider } from "@/lib/auth/provider";
import { PreviewHostBridge } from "@/components/preview-host-bridge";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { practice } from "@/content/practice";
import appCss from "../styles.css?url";

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: practice.name },
      {
        name: "description",
        content:
          "Huisartsenpraktijk Buitenhof in Rotterdam. Werkdagen 08:00 tot 17:00. Spoed, afspraak via MijnGezondheid.net en contact.",
      },
      { name: "theme-color", content: "#16352d" },
    ],
    links: [
      { rel: "icon", type: "image/svg+xml", href: "/favicon.svg" },
      { rel: "stylesheet", href: appCss },
      { rel: "manifest", href: "/__grok/manifest.webmanifest" },
      { rel: "apple-touch-icon", href: "/__grok/icon-180.png" },
    ],
  }),
  component: RootComponent,
  notFoundComponent: NotFound,
});

function RootComponent() {
  return (
    <html lang="nl" suppressHydrationWarning>
      <head>
        <HeadContent />
      </head>
      <body>
        <PreviewHostBridge />
        <AuthProvider>
          <a className="skip-link" href="#inhoud">
            Ga naar de inhoud
          </a>
          <SiteHeader />
          <main id="inhoud">
            <Outlet />
          </main>
          <SiteFooter />
        </AuthProvider>
        <Scripts />
      </body>
    </html>
  );
}

function NotFound() {
  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-16 md:px-6 md:py-24">
      <p className="text-sm font-semibold tracking-wide text-pine uppercase">
        Pagina niet gevonden
      </p>
      <h1 className="mt-3 font-serif text-4xl text-ink md:text-5xl">
        Deze pagina bestaat niet
      </h1>
      <p className="mt-4 max-w-xl text-ink">
        De link klopt niet, of de pagina is verplaatst. Ga terug naar de homepage
        of bel de praktijk.
      </p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <Link
          to="/"
          className="inline-flex min-h-12 items-center justify-center bg-pine px-5 font-semibold text-paper"
        >
          Naar de homepage
        </Link>
        <a
          href={`tel:${practice.phoneTel}`}
          className="inline-flex min-h-12 items-center justify-center border-2 border-ink px-5 font-semibold text-ink"
        >
          Bel {practice.phoneDisplay}
        </a>
      </div>
    </div>
  );
}
