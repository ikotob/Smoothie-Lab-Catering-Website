import type * as React from "react";
import { CONTACT_EMAIL, INSTAGRAM_HANDLE, INSTAGRAM_URL } from "../../site-meta";

const linkStyle: React.CSSProperties = {
  display: "inline-flex",
  alignItems: "center",
  gap: 8,
  color: "var(--cream-50)",
  textDecoration: "none",
  font: "500 15px var(--font-body)",
};

function MailIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="3" y="5" width="18" height="14" rx="2" stroke="currentColor" strokeWidth="2" />
      <path d="M3.5 6.5L12 13l8.5-6.5" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" stroke="currentColor" strokeWidth="2" />
      <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="2" />
      <circle cx="17.5" cy="6.5" r="1.2" fill="currentColor" />
    </svg>
  );
}

export function Footer() {
  return (
    <footer
      style={{
        padding: "40px var(--section-px)",
        background: "var(--green-900)",
        color: "var(--green-200)",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        flexWrap: "wrap",
        gap: 20,
      }}
    >
      <img src="/assets/smoothie-lab-lockup.png" alt="Smoothie Lab" style={{ height: 40, opacity: 0.9 }} />
      <div style={{ display: "flex", flexWrap: "wrap", gap: "12px 24px" }}>
        <a href={`mailto:${CONTACT_EMAIL}`} style={linkStyle}>
          <MailIcon />
          {CONTACT_EMAIL}
        </a>
        <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" style={linkStyle}>
          <InstagramIcon />
          {INSTAGRAM_HANDLE}
        </a>
      </div>
      <span style={{ font: "400 14px var(--font-body)" }}>&copy; 2026 Smoothie Lab Catering. Freshly Formulated.</span>
    </footer>
  );
}
