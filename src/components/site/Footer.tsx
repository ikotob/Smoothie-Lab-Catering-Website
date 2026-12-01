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
        gap: 16,
      }}
    >
      <img src="/assets/smoothie-lab-lockup.png" alt="Smoothie Lab" style={{ height: 40, opacity: 0.9 }} />
      <span style={{ font: "400 14px var(--font-body)" }}>&copy; 2026 Smoothie Lab Catering. Freshly Formulated.</span>
    </footer>
  );
}
