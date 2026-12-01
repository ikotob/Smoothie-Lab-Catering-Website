import {
  HeadContent,
  Link,
  Outlet,
  Scripts,
  createRootRoute,
  useRouter,
} from "@tanstack/react-router";
import type { CSSProperties, ReactNode } from "react";

import appCss from "../styles.css?url";
import { SITE_URL } from "../site-meta";

const OG_IMAGE = `${SITE_URL}/assets/og-image.jpg`;

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { name: "theme-color", content: "#185c38" },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: "Smoothie Lab Catering" },
      { property: "og:image", content: OG_IMAGE },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: OG_IMAGE },
    ],
    links: [
      // Fonts load via <link>, not a CSS @import — Vite's CSS bundling
      // silently drops a nested @import of Google Fonts.
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" as const },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Anton&family=Poppins:ital,wght@0,400;0,500;0,600;0,700;0,800;1,700;1,800&display=swap",
      },
      { rel: "stylesheet", href: appCss },
      { rel: "icon", href: "/assets/smoothie-lab-lockup.png" },
    ],
  }),
  shellComponent: RootShell,
  component: Outlet,
  notFoundComponent: NotFound,
  errorComponent: ErrorView,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en" style={{ colorScheme: "light" }}>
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

const brandButton: CSSProperties = {
  fontFamily: "var(--font-body)",
  fontWeight: 700,
  borderRadius: "var(--radius-pill)",
  border: "2px solid var(--outline-brand)",
  padding: "10px 24px",
  background: "var(--brand-gradient)",
  color: "var(--brown-900)",
  boxShadow: "var(--shadow-sticker)",
  textDecoration: "none",
  cursor: "pointer",
  display: "inline-flex",
};

const centered: CSSProperties = {
  minHeight: "100dvh",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  padding: 24,
  textAlign: "center",
};

function NotFound() {
  return (
    <div className="smoothielab-site" style={centered}>
      <div>
        <h1 style={{ font: "var(--text-title-1)", margin: "0 0 8px" }}>404</h1>
        <p style={{ font: "var(--text-body-font)", color: "var(--text-muted)", margin: "0 0 20px" }}>
          The page you're looking for doesn't exist or has been moved.
        </p>
        <Link to="/" style={brandButton}>
          Go home
        </Link>
      </div>
    </div>
  );
}

function ErrorView({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  return (
    <div className="smoothielab-site" style={centered}>
      <div style={{ maxWidth: 420 }}>
        <h1 style={{ font: "var(--text-title-2)", margin: "0 0 8px" }}>This page didn't load</h1>
        <p style={{ font: "var(--text-body-font)", color: "var(--text-muted)", margin: "0 0 20px" }}>
          Something went wrong on our end. You can try refreshing or head back home.
        </p>
        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 12 }}>
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            style={brandButton}
          >
            Try again
          </button>
          <a href="/" style={{ ...brandButton, background: "transparent", color: "var(--text-body)" }}>
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}
