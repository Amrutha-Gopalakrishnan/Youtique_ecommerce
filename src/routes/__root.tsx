import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { Navbar } from "../components/Navbar";
import { Footer } from "../components/Footer";
import { ShopProvider } from "../lib/shop-store";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <div className="flex-1 flex items-center justify-center bg-brand-pink-soft px-4 py-20">
        <div className="max-w-md text-center">
          <h1 className="font-serif text-7xl text-brand-red">404</h1>
          <h2 className="mt-4 font-serif text-2xl text-brand-black">Page not found</h2>
          <p className="mt-2 text-sm text-brand-black/60">
            The page you're looking for doesn't exist or has been moved.
          </p>
          <Link
            to="/"
            className="inline-flex mt-6 items-center justify-center rounded-full bg-brand-red px-6 py-3 text-sm font-medium text-white hover:bg-brand-red/90 transition-colors"
          >
            Back to Home
          </Link>
        </div>
      </div>
      <Footer />
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();

  return (
    <div className="flex min-h-screen items-center justify-center bg-brand-pink-soft px-4">
      <div className="max-w-md text-center">
        <h1 className="font-serif text-2xl text-brand-black">Something went wrong</h1>
        <p className="mt-2 text-sm text-brand-black/60">Please try again.</p>
        <div className="mt-6 flex gap-2 justify-center">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="rounded-full bg-brand-red px-6 py-2.5 text-sm font-medium text-white hover:bg-brand-red/90"
          >
            Try again
          </button>
          <a
            href="/"
            className="rounded-full border border-brand-black/20 px-6 py-2.5 text-sm font-medium hover:bg-brand-black hover:text-white transition-colors"
          >
            Go home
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
      { title: "Youtique by Nandhu — Sarees, Salwars & More" },
      {
        name: "description",
        content:
          "Discover elegant sarees, salwar sets, dress materials and premium bedsheets at Youtique by Nandhu — a boutique curated for the modern woman.",
      },
      { name: "author", content: "Youtique by Nandhu" },
      { property: "og:title", content: "Youtique by Nandhu" },
      {
        property: "og:description",
        content: "Elegant sarees, salwars, dress materials & bedsheets — handpicked with love.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "icon", href: "/favicon.ico", type: "image/x-icon" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;500;600;700&family=Poppins:wght@300;400;500;600;700&display=swap",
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
    <html lang="en">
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
      <ShopProvider>
        <div className="min-h-screen flex flex-col bg-white">
          <Navbar />
          <main className="flex-1">
            <Outlet />
          </main>
          <Footer />
        </div>
      </ShopProvider>
    </QueryClientProvider>
  );
}
