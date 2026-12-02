// "Our menu" section: every drink, its ingredients and allergen markers.
// Content lives in menu-data.ts.
import { SMOOTHIES, JUICES, FRUITS, type MenuItem } from "./menu-data";
import { AllergenMarks } from "./menu-ui";

function Column({ title, subtitle, items, footnote }: { title: string; subtitle: string; items: MenuItem[]; footnote?: string }) {
  return (
    <div>
      <h3 style={{ font: "700 22px var(--font-body)", color: "var(--green-700)", margin: "0 0 4px", textTransform: "uppercase", letterSpacing: "0.02em" }}>
        {title}
      </h3>
      <div
        style={{
          font: "700 12px var(--font-body)",
          color: "var(--teal-600)",
          textTransform: "uppercase",
          letterSpacing: "0.06em",
          paddingBottom: 12,
          marginBottom: 16,
          borderBottom: "2px solid var(--brown-900)",
        }}
      >
        {subtitle}
      </div>
      <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "flex", flexDirection: "column", gap: 14 }}>
        {items.map((item) => (
          <li key={item.name}>
            <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 8, font: "700 16px var(--font-body)", color: "var(--text-body)" }}>
              {item.name}
              {item.note && <span style={{ font: "400 13px var(--font-body)", color: "var(--text-muted)" }}>({item.note})</span>}
              <AllergenMarks item={item} />
            </div>
            <div style={{ font: "400 14px/1.45 var(--font-body)", color: "var(--text-muted)" }}>{item.ingredients}</div>
          </li>
        ))}
      </ul>
      {footnote && <p style={{ margin: "16px 0 0", font: "italic 400 14px var(--font-body)", color: "var(--text-muted)" }}>{footnote}</p>}
    </div>
  );
}

export function Menu() {
  return (
    <section id="menu" style={{ padding: "var(--section-py) var(--section-px)", background: "var(--green-100)" }}>
      <div style={{ textAlign: "center", marginBottom: 44 }}>
        <h2 style={{ font: "var(--text-title-1)", color: "var(--text-body)", margin: "0 0 8px" }}>Our menu</h2>
        <p style={{ font: "var(--text-body-font)", color: "var(--text-muted)", margin: "0 auto", maxWidth: 600 }}>
          Bottled cold or blended to order at our Formula Bar. Pick your favourites when you request a package.
        </p>
      </div>

      <div
        className="sl-menu-grid"
        style={{
          maxWidth: 1000,
          margin: "0 auto",
          background: "var(--surface-card)",
          borderRadius: "var(--radius-xl)",
          boxShadow: "var(--shadow-md)",
          padding: "var(--quote-card-pad)",
        }}
      >
        <Column title="Smoothies" subtitle="Bottled & Formula Bar · 16oz at the bar" items={SMOOTHIES} />
        <div style={{ display: "flex", flexDirection: "column", gap: 40 }}>
          <Column
            title="Juices"
            subtitle="Cold-pressed · Bottled only"
            items={JUICES}
            footnote="Want a single-fruit juice? Just tell us on your quote request."
          />
          <Column title="Fruit Experience" subtitle="Fresh-cut fruit, served on site" items={FRUITS} />
        </div>

        <div
          style={{
            gridColumn: "1 / -1",
            borderTop: "1px solid var(--border-subtle)",
            paddingTop: 20,
            display: "flex",
            flexWrap: "wrap",
            gap: "10px 28px",
            alignItems: "center",
            font: "400 14px/1.5 var(--font-body)",
            color: "var(--text-muted)",
          }}
        >
          <span style={{ display: "inline-flex", gap: 14, alignItems: "center" }}>
            <span style={{ display: "inline-flex", gap: 6, alignItems: "center" }}>
              <AllergenMarks item={{ name: "", ingredients: "", nutFree: true }} /> Nut free
            </span>
            <span style={{ display: "inline-flex", gap: 6, alignItems: "center" }}>
              <AllergenMarks item={{ name: "", ingredients: "", glutenFree: true }} /> Gluten free
            </span>
          </span>
          <span style={{ flex: "1 1 320px" }}>
            <strong style={{ color: "var(--text-body)" }}>Allergy alert:</strong> some recipes contain nuts (almond, peanut)
            and gluten (oats). Let us know about any allergies or dietary restrictions before booking.
          </span>
        </div>
      </div>
    </section>
  );
}
