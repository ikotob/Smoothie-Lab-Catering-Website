import * as React from "react";

const FAQS = [
  {
    q: "How far in advance should we book?",
    a: "We recommend booking at least 2 weeks ahead, especially for weekend weddings and the summer season. Bottled Drop-Off orders can often be arranged with less notice, so just ask.",
  },
  {
    q: "How do the deposit and balance work?",
    a: "A 50% deposit holds your date. The remaining 50% balance is due before your event, and we'll confirm the exact due date on your invoice. Prices are before HST.",
  },
  {
    q: "What is the minimum guest count?",
    a: "The Fruit Experience has a 50-guest minimum. The Formula Bar can serve up to 300 guests. Bottled Drop-Off starts at 30 bottles, which makes it a great fit for meetings and offices.",
  },
  {
    q: "Do you travel outside the city?",
    a: "We regularly cater within a 50 km radius, which covers the entire GTA. Further out? Let us know your location on the quote form and we'll confirm availability and any travel fee.",
  },
  {
    q: "Can you add our logo or names?",
    a: "Yes. The Fruit Experience offers optional custom toppers with your logo or names, and at the Formula Bar we can add your branded stickers to the cups. Send us your artwork after booking and we'll handle the rest.",
  },
  {
    q: "What do you need from us on-site?",
    a: "For the Fruit Experience and Formula Bar, we just need a 10x10 ft space and access to power. Bottled Drop-Off needs nothing from you. We deliver the bottles chilled and ready to hand out, or add a host to serve and clean up.",
  },
];

function FAQItem({
  item,
  open,
  onToggle,
}: {
  item: (typeof FAQS)[number];
  open: boolean;
  onToggle: () => void;
}) {
  return (
    <div style={{ borderBottom: "1px solid var(--border-subtle)" }}>
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={open}
        style={{
          width: "100%",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "20px 0",
          background: "none",
          border: "none",
          cursor: "pointer",
          textAlign: "left",
          font: "700 18px var(--font-body)",
          color: "var(--text-body)",
        }}
      >
        {item.q}
        <span
          aria-hidden="true"
          style={{
            flexShrink: 0,
            width: 32,
            height: 32,
            marginLeft: 16,
            borderRadius: "50%",
            border: "2px solid var(--green-700)",
            background: open ? "var(--green-700)" : "transparent",
            color: open ? "var(--cream-50)" : "var(--green-700)",
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            transition: "background var(--duration-base) var(--ease-standard), color var(--duration-base) var(--ease-standard)",
          }}
        >
          <svg
            width="14"
            height="14"
            viewBox="0 0 14 14"
            fill="none"
            style={{
              transform: open ? "rotate(180deg)" : "none",
              transition: "transform var(--duration-base) var(--ease-standard)",
            }}
          >
            <path d="M2 5L7 10L12 5" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
      </button>
      {open && (
        <p style={{ margin: "0 0 20px", font: "400 15px var(--font-body)", color: "var(--text-muted)", lineHeight: 1.6, maxWidth: 680 }}>
          {item.a}
        </p>
      )}
    </div>
  );
}

export function FAQ() {
  const [openIdx, setOpenIdx] = React.useState(0);
  return (
    <section id="faq" style={{ padding: "var(--section-py) var(--section-px)", background: "var(--surface-page)" }}>
      <div style={{ textAlign: "center", marginBottom: 40 }}>
        <h2 style={{ font: "var(--text-title-1)", color: "var(--text-body)", margin: "0 0 8px" }}>Questions? Answered.</h2>
      </div>
      <div style={{ maxWidth: 720, margin: "0 auto" }}>
        {FAQS.map((item, i) => (
          <FAQItem key={item.q} item={item} open={openIdx === i} onToggle={() => setOpenIdx(openIdx === i ? -1 : i)} />
        ))}
      </div>
    </section>
  );
}
