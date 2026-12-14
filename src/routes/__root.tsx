import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { I18nProvider } from "@/lib/i18n";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Sivua ei löydy</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          Etsimääsi sivua ei ole olemassa tai se on siirretty.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-full bg-primary px-6 py-2.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Etusivulle
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">Sivu ei latautunut</h1>
        <p className="mt-2 text-sm text-muted-foreground">Yritä uudelleen tai palaa etusivulle.</p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="rounded-full bg-primary px-5 py-2 text-sm font-semibold text-primary-foreground hover:bg-primary/90"
          >
            Yritä uudelleen
          </button>
          <a href="/" className="rounded-full border border-input bg-background px-5 py-2 text-sm font-semibold hover:bg-accent">
            Etusivulle
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      // Stops iOS Safari from rewriting phone numbers into links before hydration.
      { name: "format-detection", content: "telephone=no, date=no, email=no, address=no" },
      { title: "Omenaisen Taksit — Luotettava taksipalvelu Kymenlaaksossa 24/7" },
      {
        name: "description",
        content:
          "Luotettava taksi Kouvolassa, Kotkassa, Haminassa ja Iitissä 24/7. Tilaa 040 350 15 15. Kela-taksit, esteettömät kuljetukset ja paaritaksi.",
      },
      { name: "author", content: "Omenaisen Taksit" },
      { property: "og:title", content: "Omenaisen Taksit — Luotettava taksipalvelu Kymenlaaksossa 24/7" },
      { property: "og:description", content: "Luotettava taksi Kouvolassa, Kotkassa, Haminassa ja Iitissä 24/7. Tilaa 040 350 15 15." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Omenaisen Taksit — Luotettava taksipalvelu Kymenlaaksossa 24/7" },
      { name: "twitter:description", content: "Luotettava taksi Kouvolassa, Kotkassa, Haminassa ja Iitissä 24/7. Tilaa 040 350 15 15." },
      { property: "og:image", content: "https://taksi.omenainen.fi/images/hero-octavia.jpg" },
      { property: "og:image:alt", content: "Omenaisen Taksit – taksi Kouvolassa ja Kymenlaaksossa" },
      { name: "twitter:image", content: "https://taksi.omenainen.fi/images/hero-octavia.jpg" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "icon", type: "image/png", href: "/favicon.png" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap",
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="fi">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  return (
    <QueryClientProvider client={queryClient}>
      <I18nProvider>
        <Outlet />
      </I18nProvider>
    </QueryClientProvider>
  );
}
