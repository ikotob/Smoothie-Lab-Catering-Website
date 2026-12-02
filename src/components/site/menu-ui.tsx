import type * as React from "react";
// Small shared pieces for showing menu items: allergen markers and the
// name + ingredients label used in the package pop-ups and quote form.
import { menuItem, type MenuItem } from "./menu-data";

function Mark({ children, title }: { children: string; title: string }) {
  return (
    <span
      title={title}
      aria-label={title}
      style={{
        display: "inline-block",
        padding: "1px 6px",
        borderRadius: "var(--radius-pill)",
        border: "1.5px solid var(--teal-600)",
        color: "var(--teal-600)",
        font: "700 10px/1.4 var(--font-body)",
        letterSpacing: "0.04em",
        whiteSpace: "nowrap",
      }}
    >
      {children}
    </span>
  );
}

export function AllergenMarks({ item }: { item: MenuItem }) {
  if (!item.nutFree && !item.glutenFree) return null;
  return (
    <span style={{ display: "inline-flex", gap: 4, verticalAlign: "middle" }}>
      {item.nutFree && <Mark title="Nut free">NF</Mark>}
      {item.glutenFree && <Mark title="Gluten free">GF</Mark>}
    </span>
  );
}

/** Checkbox label: drink name, allergen marks, and ingredients underneath. */
export function OptionLabel({ name }: { name: string }) {
  const item = menuItem(name);
  if (!item) return <>{name}</>;
  return (
    <span style={{ display: "flex", flexDirection: "column", gap: 2 }}>
      <span style={{ display: "inline-flex", flexWrap: "wrap", alignItems: "center", gap: 6, font: "600 15px var(--font-body)", color: "var(--text-body)" }}>
        {item.name}
        {item.note && <span style={{ font: "400 13px var(--font-body)", color: "var(--text-muted)" }}>({item.note})</span>}
        <AllergenMarks item={item} />
      </span>
      <span style={{ font: "400 13px/1.4 var(--font-body)", color: "var(--text-muted)" }}>{item.ingredients}</span>
    </span>
  );
}

export const groupHeading: React.CSSProperties = {
  font: "700 12px var(--font-body)",
  textTransform: "uppercase",
  letterSpacing: "0.05em",
  color: "var(--teal-600)",
  margin: "6px 0 2px",
};
