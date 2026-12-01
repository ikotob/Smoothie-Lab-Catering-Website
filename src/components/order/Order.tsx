import * as React from "react";

import { createShopCheckout, type ShopProduct, type ShopVariant } from "../../lib/api/shop.functions";
import { Button, Dialog, Input, Tag, TextArea } from "../site/ui";
import { formatMoney, useCart, type Cart } from "./useCart";

const FALLBACK_IMAGE = "/assets/blend-bar.webp";

// Drink customizations, sent to Shopify as line-item attributes.
const LIQUID_BASES = ["Whole Milk", "Oat Milk", "Almond Milk", "Coconut Water", "Apple Juice"];
const SWEETNESS_LEVELS = ["Normal", "Light", "No added sugar"];
const BOOSTS = ["Protein Powder", "Chia Seeds", "Flax Seeds", "Sea Moss"];

const label: React.CSSProperties = {
  font: "700 12px var(--font-body)",
  textTransform: "uppercase",
  letterSpacing: "0.04em",
  color: "var(--text-muted)",
  margin: "0 0 8px",
};

export function OrderPage({ products }: { products: ShopProduct[] | null }) {
  const cart = useCart();
  const [selected, setSelected] = React.useState<ShopProduct | null>(null);

  return (
    <>
      <section className="sl-order-hero">
        <h1 className="smoothielab-wordmark" style={{ fontSize: "clamp(36px, 6vw, 60px)", margin: "0 0 10px", lineHeight: 1.05 }}>
          Order drinks
        </h1>
        <p style={{ font: "400 18px var(--font-body)", color: "var(--text-on-canopy-muted)", margin: 0 }}>
          Freshly formulated and blended to order. Pick a drink to customize it.
        </p>
      </section>

      <section className="sl-order-layout">
        <div>
          {products === null && (
            <StatusMessage tone="error">Could not load the menu right now. Please try again later.</StatusMessage>
          )}
          {products?.length === 0 && <StatusMessage>No drinks available right now — check back soon!</StatusMessage>}
          {products && products.length > 0 && (
            <div className="sl-menu-grid">
              {products.map((p) => (
                <ProductCard key={p.id} product={p} onOpen={() => setSelected(p)} />
              ))}
            </div>
          )}
        </div>

        <CartPanel cart={cart} />
      </section>

      {cart.count > 0 && (
        <a href="#cart" className="sl-cart-jump">
          View order ({cart.count}) · {formatMoney(cart.total)}
        </a>
      )}

      {selected && (
        <ProductDialog
          product={selected}
          onClose={() => setSelected(null)}
          onAdd={(item) => {
            cart.add(item);
            setSelected(null);
          }}
        />
      )}
    </>
  );
}

function StatusMessage({ children, tone }: { children: React.ReactNode; tone?: "error" }) {
  return (
    <div
      style={{
        padding: "var(--space-8)",
        borderRadius: "var(--radius-lg)",
        border: `2px dashed ${tone === "error" ? "var(--accent-magenta)" : "var(--border-subtle)"}`,
        textAlign: "center",
        font: "600 16px var(--font-body)",
        color: tone === "error" ? "var(--accent-magenta)" : "var(--text-muted)",
      }}
    >
      {children}
    </div>
  );
}

function lowestPrice(p: ShopProduct) {
  const prices = p.variants.map((v) => parseFloat(v.price.amount));
  return prices.length ? Math.min(...prices) : 0;
}

function ProductCard({ product, onOpen }: { product: ShopProduct; onOpen: () => void }) {
  const available = product.variants.some((v) => v.availableForSale);
  return (
    <button type="button" className="sl-product-card" onClick={onOpen} disabled={!available}>
      <img
        src={product.featuredImage?.url || FALLBACK_IMAGE}
        alt={product.featuredImage?.altText || product.title}
        width={600}
        height={600}
        loading="lazy"
        decoding="async"
      />
      <span className="sl-product-card-body">
        <span style={{ font: "var(--text-title-3)", color: "var(--text-body)" }}>{product.title}</span>
        <span className="sl-product-card-desc">{product.description}</span>
        <span style={{ font: "800 17px var(--font-body)", color: "var(--green-700)" }}>
          {available ? `From ${formatMoney(lowestPrice(product), product.variants[0]?.price.currencyCode)}` : "Sold out"}
        </span>
      </span>
    </button>
  );
}

function ProductDialog({
  product,
  onClose,
  onAdd,
}: {
  product: ShopProduct;
  onClose: () => void;
  onAdd: Cart["add"];
}) {
  const [variant, setVariant] = React.useState<ShopVariant>(
    product.variants.find((v) => v.availableForSale) ?? product.variants[0],
  );
  const [liquid, setLiquid] = React.useState("Oat Milk");
  const [sweetness, setSweetness] = React.useState("Normal");
  const [boosts, setBoosts] = React.useState<string[]>([]);
  const [note, setNote] = React.useState("");
  const [quantity, setQuantity] = React.useState(1);

  const toggleBoost = (b: string) =>
    setBoosts((prev) => (prev.includes(b) ? prev.filter((x) => x !== b) : [...prev, b]));

  const add = () => {
    const attributes = [
      { key: "Liquid Base", value: liquid },
      { key: "Sweetness", value: sweetness },
    ];
    if (boosts.length) attributes.push({ key: "Boosts", value: boosts.join(", ") });
    if (note.trim()) attributes.push({ key: "Special Instructions", value: note.trim() });
    onAdd({
      product: { id: product.id, title: product.title, featuredImage: product.featuredImage },
      variant,
      quantity,
      attributes,
    });
  };

  return (
    <Dialog open onClose={onClose} width={780}>
      <div className="sl-product-dialog">
        <img
          src={product.featuredImage?.url || FALLBACK_IMAGE}
          alt={product.featuredImage?.altText || product.title}
          className="sl-product-dialog-img"
        />
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div>
            <h2 style={{ font: "var(--text-title-2)", margin: "0 0 6px", paddingRight: 36 }}>{product.title}</h2>
            <p style={{ margin: 0, color: "var(--text-muted)" }}>{product.description}</p>
          </div>

          {product.variants.length > 1 && (
            <OptionRow title="Size">
              {product.variants.map((v) => (
                <Tag key={v.id} selected={variant.id === v.id} onClick={v.availableForSale ? () => setVariant(v) : undefined}>
                  {v.title} · {formatMoney(v.price.amount, v.price.currencyCode)}
                  {!v.availableForSale && " (sold out)"}
                </Tag>
              ))}
            </OptionRow>
          )}

          <OptionRow title="Liquid base">
            {LIQUID_BASES.map((l) => (
              <Tag key={l} selected={liquid === l} onClick={() => setLiquid(l)}>
                {l}
              </Tag>
            ))}
          </OptionRow>

          <OptionRow title="Sweetness">
            {SWEETNESS_LEVELS.map((s) => (
              <Tag key={s} selected={sweetness === s} onClick={() => setSweetness(s)}>
                {s}
              </Tag>
            ))}
          </OptionRow>

          <OptionRow title="Boosts (optional)">
            {BOOSTS.map((b) => (
              <Tag key={b} selected={boosts.includes(b)} onClick={() => toggleBoost(b)}>
                {b}
              </Tag>
            ))}
          </OptionRow>

          <div>
            <div style={label}>Special instructions</div>
            <TextArea rows={2} placeholder="Any allergies or requests?" value={note} onChange={(e) => setNote(e.target.value)} />
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: 16, flexWrap: "wrap" }}>
            <QuantityStepper value={quantity} onChange={setQuantity} />
            <Button size="lg" onClick={add} disabled={!variant?.availableForSale}>
              Add to order · {formatMoney(parseFloat(variant.price.amount) * quantity, variant.price.currencyCode)}
            </Button>
          </div>
        </div>
      </div>
    </Dialog>
  );
}

function OptionRow({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <div style={label}>{title}</div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>{children}</div>
    </div>
  );
}

function QuantityStepper({ value, onChange }: { value: number; onChange: (n: number) => void }) {
  return (
    <span className="sl-qty">
      <button type="button" aria-label="Decrease quantity" onClick={() => onChange(Math.max(1, value - 1))}>
        −
      </button>
      <span aria-live="polite">{value}</span>
      <button type="button" aria-label="Increase quantity" onClick={() => onChange(value + 1)}>
        +
      </button>
    </span>
  );
}

function CartPanel({ cart }: { cart: Cart }) {
  const [email, setEmail] = React.useState("");
  const [deliveryDate, setDeliveryDate] = React.useState("");
  const [instructions, setInstructions] = React.useState("");
  const [pending, setPending] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);
  const [minDate, setMinDate] = React.useState<string | undefined>(undefined);

  React.useEffect(() => {
    const now = new Date();
    setMinDate(new Date(now.getTime() - now.getTimezoneOffset() * 60000).toISOString().slice(0, 10));
  }, []);

  const checkout = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!cart.items.length) return;
    setPending(true);
    setError(null);
    try {
      const res = await createShopCheckout({
        data: {
          lines: cart.items.map((i) => ({ merchandiseId: i.variant.id, quantity: i.quantity, attributes: i.attributes })),
          email,
          deliveryDate,
          deliveryInstructions: instructions,
        },
      });
      if (res.ok) {
        window.location.href = res.checkoutUrl;
        return; // keep the button in its "Preparing…" state while the browser leaves
      }
      setError(res.error);
    } catch {
      setError("Checkout failed. Please check your details and try again.");
    }
    setPending(false);
  };

  return (
    <aside id="cart" className="sl-cart" aria-label="Your order">
      <h2 style={{ font: "var(--text-title-2)", margin: "0 0 16px" }}>Your order</h2>

      {cart.items.length === 0 ? (
        <p style={{ color: "var(--text-muted)", textAlign: "center", padding: "24px 0", margin: 0 }}>
          Your cart is thirsty. Add some drinks!
        </p>
      ) : (
        <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "flex", flexDirection: "column", gap: 14 }}>
          {cart.items.map((item) => (
            <li key={item.id} style={{ borderBottom: "1px solid var(--border-subtle)", paddingBottom: 14 }}>
              <div style={{ display: "flex", justifyContent: "space-between", gap: 12, font: "700 15px var(--font-body)" }}>
                <span>
                  {item.quantity}× {item.product.title}
                </span>
                <span>{formatMoney(parseFloat(item.variant.price.amount) * item.quantity, item.variant.price.currencyCode)}</span>
              </div>
              <div style={{ font: "400 13px var(--font-body)", color: "var(--text-muted)", margin: "4px 0 8px" }}>
                {[item.variant.title !== "Default Title" ? `Size: ${item.variant.title}` : null, ...item.attributes.map((a) => `${a.key}: ${a.value}`)]
                  .filter(Boolean)
                  .join(" · ")}
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <QuantityStepper value={item.quantity} onChange={(n) => cart.changeQuantity(item.id, n - item.quantity)} />
                <button type="button" className="sl-link-button" onClick={() => cart.remove(item.id)}>
                  Remove
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}

      <div style={{ display: "flex", justifyContent: "space-between", font: "800 18px var(--font-body)", margin: "18px 0" }}>
        <span>Total</span>
        <span>{formatMoney(cart.total)}</span>
      </div>

      <form onSubmit={checkout} style={{ display: "flex", flexDirection: "column", gap: 14 }}>
        <label className="sl-field">
          <span>Email for receipt</span>
          <Input type="email" autoComplete="email" required value={email} onChange={(e) => setEmail(e.target.value)} />
        </label>
        <label className="sl-field">
          <span>Requested delivery date</span>
          <Input type="date" required min={minDate} value={deliveryDate} onChange={(e) => setDeliveryDate(e.target.value)} />
        </label>
        <label className="sl-field">
          <span>Delivery instructions</span>
          <TextArea rows={2} placeholder="Gate code, door number…" value={instructions} onChange={(e) => setInstructions(e.target.value)} />
        </label>
        <Button type="submit" size="lg" disabled={!cart.items.length || pending}>
          {pending ? "Preparing…" : "Proceed to payment"}
        </Button>
        {error && (
          <p role="alert" style={{ color: "var(--accent-magenta)", font: "600 14px var(--font-body)", margin: 0 }}>
            {error}
          </p>
        )}
        <p style={{ font: "400 12px var(--font-body)", color: "var(--text-muted)", margin: 0, textAlign: "center" }}>
          Secure payment through Shopify checkout.
        </p>
      </form>
    </aside>
  );
}
