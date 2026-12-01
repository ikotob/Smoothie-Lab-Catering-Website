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

  // On the homepage, scroll to the section; elsewhere, go home then scroll.
  const goToSection = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    if (onHome) {
      scrollToId(id);
    } else {
      void navigate({ to: "/", hash: id });
    }
  };

  return (
    <header className="sl-header">
      <Link to="/" aria-label="Smoothie Lab home" style={{ display: "flex" }}>
        <img src="/assets/smoothie-lab-lockup.png" alt="Smoothie Lab" className="sl-header-logo" />
      </Link>
      <nav className="sl-header-nav" aria-label="Primary">
        <a href="/#packages" onClick={goToSection("packages")}>
          Packages
        </a>
        <a href="/#testimonials" onClick={goToSection("testimonials")} className={ORDERING_ENABLED ? "sl-hide-sm" : undefined}>
          Reviews
        </a>
        <a href="/#faq" onClick={goToSection("faq")} className={ORDERING_ENABLED ? "sl-hide-sm" : undefined}>
          FAQ
        </a>
        {ORDERING_ENABLED && (
          <Link to="/order" className="sl-header-order" activeProps={{ "aria-current": "page" }}>
            Order Drinks
          </Link>
        )}
      </nav>
      <Button variant="on-canopy" size="sm" onClick={() => (onHome ? scrollToId("quote-form") : void navigate({ to: "/", hash: "quote-form" }))}>
        Get a Quote
      </Button>
    </header>
  );
}
