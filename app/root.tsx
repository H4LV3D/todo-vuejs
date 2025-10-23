import {
  isRouteErrorResponse,
  Links,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
} from "react-router";

import type { Route } from "./+types/root";
import "./app.css";
import { Button } from "./components/ui/button";

export const links: Route.LinksFunction = () => [
  { rel: "preconnect", href: "https://fonts.googleapis.com" },
  {
    rel: "preconnect",
    href: "https://fonts.gstatic.com",
    crossOrigin: "anonymous",
  },
  {
    rel: "stylesheet",
    href: "https://fonts.googleapis.com/css2?family=Montserrat:wght@100..900&display=swap",
  },
];

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <Meta />
        <Links />

        <title>ZapTasks ⚡ | Task Management App</title>
        <meta name="title" content="ZapTasks ⚡ | Task Management App" />
        <meta
          name="description"
          content="Boost productivity with ZapTasks — responsive, and accessible todo app powered by React, Vite, and Tailwind."
        />

        <link rel="icon" href="https://fav.farm/🖥" />
        {/* <link rel="icon" type="image/x-icon" href="/favicon.ico" /> */}

        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://zaptasks.vercel.app" />
        <meta
          property="og:title"
          content="ZapTasks ⚡ | Lightning-Fast Task Management App"
        />
        <meta
          property="og:description"
          content="Boost productivity with ZapTasks — responsive, and accessible todo app powered by React, Vite, and Tailwind."
        />
        <meta
          property="og:image"
          content="https://zaptasks.vercel.app/banner.png"
        />

        <meta property="twitter:card" content="summary_large_image" />
        <meta property="twitter:url" content="https://zaptasks.vercel.app" />
        <meta
          property="twitter:title"
          content="ZapTasks ⚡ | Lightning-Fast Task Management App"
        />
        <meta
          property="twitter:description"
          content="Boost productivity with ZapTasks — responsive, and accessible todo app powered by React, Vite, and Tailwind."
        />
        <meta
          property="twitter:image"
          content="https://zaptasks.vercel.app/banner.png"
        />

        <link rel="apple-touch-icon" href="/icon-192.png" />

        <link rel="manifest" href="/manifest.json" />

        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      </head>
      <body className="bg-white dark:bg-dark">
        {children}
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

export default function App() {
  return <Outlet />;
}

export function ErrorBoundary({ error }: Route.ErrorBoundaryProps) {
  let message = "Oops!";
  let details = "An unexpected error occurred.";
  let stack: string | undefined;

  if (isRouteErrorResponse(error)) {
    message = error.status === 404 ? "404" : "Error";
    details =
      error.status === 404
        ? "The requested page could not be found."
        : error.statusText || details;
  } else if (import.meta.env.DEV && error && error instanceof Error) {
    details = error.message;
    stack = error.stack;
  }

  return (
    <main className="pt-16 p-4 container mx-auto">
      <h1>{message}</h1>
      <p>{details}</p>
      <Button
        variant="outline"
        className="mt-4"
        onClick={() => window.location.reload()}
      >
        Reload
      </Button>
      {/* {stack && (
        <pre className="w-full p-4 overflow-x-auto">
          <code>{stack}</code>
        </pre>
      )} */}
    </main>
  );
}
