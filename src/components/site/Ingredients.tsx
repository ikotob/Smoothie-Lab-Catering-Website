// "Allergens and ingredients" section: what never goes into a Smoothie Lab drink.

const NEVER = [
  "Refined sugar",
  "Artificial syrups",
  "Artificial colours",
  "Artificial flavours",
];

function Cross() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
      <path d="M3 3L11 11M11 3L3 11" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
    </svg>
  );
}

export function Ingredients() {
  return (
    <section
      id="ingredients"
      style={{ padding: "var(--section-py) var(--section-px)", background: "var(--green-900)", color: "var(--text-on-canopy)" }}
    >
      <div style={{ maxWidth: 960, margin: "0 auto", textAlign: "center" }}>
        <div className="smoothielab-tagline" style={{ color: "var(--teal-400)", fontSize: 15, marginBottom: 10 }}>
          Allergens and ingredients
        </div>
        <h2 style={{ font: "var(--text-title-1)", color: "var(--text-on-canopy)", margin: "0 0 12px" }}>What never goes in</h2>
        <p style={{ font: "var(--text-body-font)", color: "var(--text-on-canopy-muted)", margin: "0 auto 36px", maxWidth: 560 }}>
          Just real fruit, blended fresh. Here's what you won't find in any of our drinks.
        </p>

        <ul
          style={{
            listStyle: "none",
            padding: 0,
            margin: "0 auto 40px",
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "center",
            gap: 12,
          }}
        >
          {NEVER.map((item) => (
            <li
              key={item}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 10,
                padding: "10px 18px 10px 12px",
                borderRadius: "var(--radius-pill)",
                border: "1px solid var(--border-on-canopy)",
                background: "var(--surface-card-on-canopy)",
                font: "600 15px var(--font-body)",
              }}
            >
              <span
                style={{
                  width: 26,
                  height: 26,
                  borderRadius: "50%",
                  background: "var(--magenta-500)",
                  color: "var(--cream-50)",
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                }}
              >
                <Cross />
              </span>
              No {item.toLowerCase()}
            </li>
          ))}
        </ul>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(260px, 100%), 1fr))",
            gap: 16,
            maxWidth: 720,
            margin: "0 auto",
            textAlign: "left",
          }}
        >
          <div style={{ borderRadius: "var(--radius-lg)", background: "var(--cream-50)", color: "var(--text-body)", padding: "20px 22px" }}>
            <div style={{ font: "700 17px var(--font-body)", color: "var(--green-700)", marginBottom: 4 }}>Dairy-free</div>
            <div style={{ font: "400 15px/1.5 var(--font-body)", color: "var(--text-muted)" }}>
              All of our smoothies are made with oat milk.
            </div>
          </div>
          <div style={{ borderRadius: "var(--radius-lg)", background: "var(--cream-50)", color: "var(--text-body)", padding: "20px 22px" }}>
            <div style={{ font: "700 17px var(--font-body)", color: "var(--green-700)", marginBottom: 4 }}>Nut-free and gluten-free options</div>
            <div style={{ font: "400 15px/1.5 var(--font-body)", color: "var(--text-muted)" }}>
              Some recipes contain almond, peanut or oats. Look for the NF and GF markers on the menu, and tell us about allergies on your quote request.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
