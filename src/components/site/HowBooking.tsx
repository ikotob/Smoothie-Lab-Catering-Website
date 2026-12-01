// "How booking works" section: the four steps from enquiry to event day.

const STEPS = [
  { title: "Send your details", body: "Tell us your date, guest count and package using the quote form below." },
  { title: "Get your quote", body: "We'll send you a quote within 48 hours." },
  { title: "Hold your date", body: "A 50% deposit locks in your booking." },
  { title: "We handle the rest", body: "On the day, we set up, serve and clear." },
];

export function HowBooking() {
  return (
    <section id="how-booking-works" style={{ padding: "var(--section-py) var(--section-px)", background: "var(--teal-100)" }}>
      <div style={{ textAlign: "center", marginBottom: 44 }}>
        <h2 style={{ font: "var(--text-title-1)", color: "var(--text-body)", margin: "0 0 8px" }}>How booking works</h2>
        <p style={{ font: "var(--text-body-font)", color: "var(--text-muted)", margin: 0 }}>
          Four simple steps from first message to last sip.
        </p>
      </div>
      <ol
        style={{
          listStyle: "none",
          padding: 0,
          margin: "0 auto",
          maxWidth: 1100,
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(min(220px, 100%), 1fr))",
          gap: 20,
        }}
      >
        {STEPS.map((step, i) => (
          <li
            key={step.title}
            style={{
              background: "var(--surface-card)",
              border: "1px solid var(--border-subtle)",
              borderRadius: "var(--radius-lg)",
              boxShadow: "var(--shadow-sm)",
              padding: "24px 22px",
            }}
          >
            <div
              aria-hidden="true"
              style={{
                width: 44,
                height: 44,
                borderRadius: "50%",
                background: "var(--brand-gradient)",
                border: "2px solid var(--outline-brand)",
                color: "var(--brown-900)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                font: "400 22px var(--font-display)",
                marginBottom: 14,
              }}
            >
              {i + 1}
            </div>
            <h3 style={{ font: "700 18px var(--font-body)", color: "var(--text-body)", margin: "0 0 6px" }}>{step.title}</h3>
            <p style={{ font: "400 15px/1.5 var(--font-body)", color: "var(--text-muted)", margin: 0 }}>{step.body}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
