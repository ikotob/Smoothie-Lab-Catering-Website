import * as React from "react";
import { Link, useLocation, useNavigate } from "@tanstack/react-router";

import { ORDERING_ENABLED } from "../../site-meta";
import { Button } from "./ui";

function scrollToId(id: string) {
  if (typeof document === "undefined") return;
  document.getElementById(id)?.scrollIntoView({ block: "start", behavior: "smooth" });
}

export function Header() {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const onHome = pathname === "/";
  // Phone-only dropdown menu (the nav links are always visible on wider screens).
  const [menuOpen, setMenuOpen] = React.useState(false);

  React.useEffect(() => setMenuOpen(false), [pathname]);
  React.useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenuOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  // On the homepage, scroll to the section; elsewhere, go home then scroll.
  const goTo = (id: string) => {
    setMenuOpen(false);
    if (onHome) scrollToId(id);
    else void navigate({ to: "/", hash: id });
  };
  const sectionLink = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    goTo(id);
  };

  return (
    <header className="sl-header">
      <Link to="/" aria-label="Smoothie Lab home" className="sl-header-brand">
        <img src="/assets/smoothie-lab-lockup.png" alt="Smoothie Lab" className="sl-header-logo" />
      </Link>

      <nav id="sl-nav" className={`sl-header-nav${menuOpen ? " is-open" : ""}`} aria-label="Primary">
        <a href="/#packages" onClick={sectionLink("packages")}>
          Packages
        </a>
        <a href="/#menu" onClick={sectionLink("menu")}>
          Menu
        </a>
        <a href="/#testimonials" onClick={sectionLink("testimonials")}>
          Reviews
        </a>
        <a href="/#faq" onClick={sectionLink("faq")}>
          FAQ
        </a>
        {ORDERING_ENABLED && (
          <Link to="/order" className="sl-header-order" activeProps={{ "aria-current": "page" }}>
            Order Drinks
          </Link>
        )}
      </nav>

      <div className="sl-header-actions">
        <Button variant="on-canopy" size="sm" onClick={() => goTo("quote-form")}>
          Get a Quote
        </Button>
        <button
          type="button"
          className="sl-menu-toggle"
          aria-expanded={menuOpen}
          aria-controls="sl-nav"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          onClick={() => setMenuOpen((o) => !o)}
        >
          <svg width="22" height="22" viewBox="0 0 22 22" aria-hidden="true">
            {menuOpen ? (
              <path d="M5 5l12 12M17 5L5 17" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
            ) : (
              <path d="M3 6h16M3 11h16M3 16h16" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
            )}
          </svg>
        </button>
      </div>
    </header>
  );
}
