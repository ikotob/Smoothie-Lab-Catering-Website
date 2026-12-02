import { Card } from "./ui";

const TESTIMONIALS = [
  {
    quote:
      "The pineapple carving was the highlight of our reception. Guests are still talking about it.",
    name: "Jenna R.",
    role: "Wedding, June 2026",
  },
  {
    quote:
      "The Formula Bar kept the line moving and every smoothie was blended fresh in front of us. Great energy for a company picnic.",
    name: "Marcus T.",
    role: "Corporate Summer Party",
  },
  {
    quote: "Bottled drop-off was perfect for our office. No setup, and the juice was still ice-cold by lunch.",
    name: "Priya D.",
    role: "Office Event",
  },
];

export function Testimonials() {
  return (
    <section id="testimonials" style={{ padding: "var(--section-py) var(--section-px)", background: "var(--surface-page)" }}>
      <div style={{ textAlign: "center", marginBottom: 44 }}>
        <h2 style={{ font: "var(--text-title-1)", color: "var(--text-body)", margin: "0 0 8px" }}>From the field</h2>
        <p style={{ font: "var(--text-body-font)", color: "var(--text-muted)", margin: 0 }}>
          Real feedback from real events.
        </p>
      </div>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(min(280px, 100%), 1fr))",
          gap: 24,
          maxWidth: 1100,
          margin: "0 auto",
        }}
      >
        {TESTIMONIALS.map((t) => (
          <Card key={t.name}>
            <p style={{ margin: "0 0 16px", font: "italic 500 17px var(--font-body)", color: "var(--text-body)", lineHeight: 1.5 }}>
              &ldquo;{t.quote}&rdquo;
            </p>
            <div style={{ font: "700 14px var(--font-body)", color: "var(--green-700)" }}>{t.name}</div>
            <div style={{ font: "400 13px var(--font-body)", color: "var(--text-muted)" }}>{t.role}</div>
          </Card>
        ))}
      </div>
    </section>
  );
}
