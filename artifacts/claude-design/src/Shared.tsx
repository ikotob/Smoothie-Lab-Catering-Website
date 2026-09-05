import React from "react";
import smoothieLabLogo from "../../../attached_assets/SmoothieLab_chest_1788385686637.png";

export function BrandMark({ compact = false }: { compact?: boolean }) {
  return (
    <a
      className={`brand-mark ${compact ? "compact" : ""}`}
      href="/"
      onClick={(e) => {
        if (window.location.pathname !== '/') {
          e.preventDefault();
          window.history.pushState({}, '', '/');
          window.dispatchEvent(new Event('popstate'));
        }
      }}
      aria-label="Smoothie Lab home"
    >
      <img src={smoothieLabLogo} alt="Smoothie Lab — Freshly Formulated" width="755" height="323" decoding="async" />
    </a>
  );
}

export function Button({
  children,
  variant = "primary",
  size = "medium",
  type = "button",
  disabled = false,
  onClick,
  className = "",
  style,
}: {
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "canopy";
  size?: "small" | "medium" | "large";
  type?: "button" | "submit";
  disabled?: boolean;
  onClick?: () => void;
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <button style={style} className={`button ${variant} ${size} ${className}`} type={type} disabled={disabled} onClick={onClick}>
      {children}
    </button>
  );
}

export function Header() {
  const navigate = (path: string) => {
    window.history.pushState({}, '', path);
    window.dispatchEvent(new Event('popstate'));
  };

  return (
    <header id="top" className="site-header">
      <BrandMark />
      <nav aria-label="Primary navigation">
        <a href="/#packages" onClick={(e) => {
          if (window.location.pathname !== '/') {
            e.preventDefault();
            navigate('/');
            setTimeout(() => {
              document.getElementById('packages')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }, 100);
          }
        }}>Packages</a>
        <a href="/#testimonials" onClick={(e) => {
          if (window.location.pathname !== '/') {
            e.preventDefault();
            navigate('/');
            setTimeout(() => {
              document.getElementById('testimonials')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }, 100);
          }
        }}>Reviews</a>
        <a href="/order" className="order-nav-link" onClick={(e) => {
          e.preventDefault();
          navigate('/order');
          window.scrollTo(0, 0);
        }}>Order Drinks</a>
      </nav>
      <Button variant="canopy" size="small" onClick={() => {
        if (window.location.pathname !== '/') {
          navigate('/');
          setTimeout(() => {
            document.getElementById('quote-form')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }, 100);
        } else {
          document.getElementById('quote-form')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }}>Get a Quote</Button>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="site-footer">
      <BrandMark compact />
      <span>© 2026 Smoothie Lab Catering. Freshly Formulated.</span>
    </footer>
  );
}
