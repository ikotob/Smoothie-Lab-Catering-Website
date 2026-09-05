import React, { useState } from "react";
import { useGetShopProducts, useCreateShopCheckout, ShopProduct, ShopVariant } from "@workspace/api-client-react";
import { useCart, CartItem } from "./useCart";
import { Button } from "./Shared";

const fallbackImage = `${import.meta.env.BASE_URL}images/blend-bar.webp`;

export default function Order() {
  const { data: products, isLoading, isError } = useGetShopProducts();
  const cart = useCart();
  const [selectedProduct, setSelectedProduct] = useState<ShopProduct | null>(null);

  return (
    <div className="order-page">
      <div className="menu-grid-container">
        <div>
          <h1>Order Drinks</h1>
          <p className="menu-lead">Freshly formulated and blended to order. Select a drink to customize.</p>
        </div>
        
        {isLoading && <div className="status-message">Loading the fresh menu...</div>}
        {isError && <div className="status-message error">Could not load the menu right now. Please try again later.</div>}
        
        {products && products.length === 0 && (
          <div className="status-message">No drinks currently available. Check back soon!</div>
        )}

        {products && products.length > 0 && (
          <div className="menu-grid">
            {products.map(product => (
              <div key={product.id} className="product-card" onClick={() => setSelectedProduct(product)}>
                <div className="product-image">
                  <img src={product.featuredImage?.url || fallbackImage} alt={product.featuredImage?.altText || product.title} width="800" height="800" loading="lazy" decoding="async" />
                </div>
                <div className="product-info">
                  <h3 className="product-title">{product.title}</h3>
                  <p className="product-desc">{product.description}</p>
                  <div className="product-price">
                    From ${product.variants[0]?.price.amount}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <CartSidebar cart={cart} />

      {selectedProduct && (
        <ProductModal 
          product={selectedProduct} 
          onClose={() => setSelectedProduct(null)} 
          onAdd={(item) => {
            cart.addToCart(item);
            setSelectedProduct(null);
          }}
        />
      )}
    </div>
  );
}

const LIQUID_BASES = ["Whole Milk", "Oat Milk", "Almond Milk", "Coconut Water", "Apple Juice"];
const SWEETNESS_LEVELS = ["Normal", "Light", "No added sugar"];
const BOOSTS = ["Protein Powder", "Chia Seeds", "Flax Seeds", "Sea Moss", "None"];

function ProductModal({ product, onClose, onAdd }: { product: ShopProduct, onClose: () => void, onAdd: (item: any) => void }) {
  const [variant, setVariant] = useState<ShopVariant>(product.variants[0]);
  const [liquid, setLiquid] = useState(LIQUID_BASES[1]);
  const [sweetness, setSweetness] = useState(SWEETNESS_LEVELS[0]);
  const [selectedBoosts, setSelectedBoosts] = useState<string[]>([]);
  const [note, setNote] = useState("");

  const toggleBoost = (b: string) => {
    if (b === "None") {
      setSelectedBoosts([]);
      return;
    }
    setSelectedBoosts(prev => {
      const withoutNone = prev.filter(x => x !== "None");
      if (withoutNone.includes(b)) return withoutNone.filter(x => x !== b);
      return [...withoutNone, b];
    });
  };

  const handleAdd = () => {
    const attributes = [
      { key: "Liquid Base", value: liquid },
      { key: "Sweetness", value: sweetness },
    ];
    if (selectedBoosts.length > 0) {
      attributes.push({ key: "Boosts", value: selectedBoosts.join(", ") });
    }
    if (note.trim()) {
      attributes.push({ key: "Special Instructions", value: note.trim() });
    }

    onAdd({
      product,
      variant,
      quantity: 1,
      attributes
    });
  };

  return (
    <div className="dialog-backdrop" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className="dialog" style={{ width: 'min(100%, 800px)', padding: '32px' }}>
        <button type="button" className="dialog-close" onClick={onClose} aria-label="Close">×</button>
        
        <div className="modal-grid">
          <div className="modal-image">
            <img src={product.featuredImage?.url || fallbackImage} alt={product.featuredImage?.altText || product.title} />
          </div>
          
          <div className="modal-details">
            <div>
              <h2 className="modal-title">{product.title}</h2>
              <p className="modal-desc">{product.description}</p>
            </div>
            
            {product.variants.length > 1 && (
              <div className="attr-group">
                <span className="attr-group-label">Size</span>
                <div className="attr-options">
                  {product.variants.map(v => (
                    <button 
                      key={v.id}
                      className={`attr-option ${variant.id === v.id ? 'selected' : ''}`}
                      onClick={() => setVariant(v)}
                      disabled={!v.availableForSale}
                    >
                      {v.title} - ${v.price.amount}
                    </button>
                  ))}
                </div>
              </div>
            )}
            
            <div className="attr-group">
              <span className="attr-group-label">Liquid Base</span>
              <div className="attr-options">
                {LIQUID_BASES.map(l => (
                  <button key={l} className={`attr-option ${liquid === l ? 'selected' : ''}`} onClick={() => setLiquid(l)}>{l}</button>
                ))}
              </div>
            </div>

            <div className="attr-group">
              <span className="attr-group-label">Sweetness</span>
              <div className="attr-options">
                {SWEETNESS_LEVELS.map(s => (
                  <button key={s} className={`attr-option ${sweetness === s ? 'selected' : ''}`} onClick={() => setSweetness(s)}>{s}</button>
                ))}
              </div>
            </div>

            <div className="attr-group">
              <span className="attr-group-label">Boosts (Optional)</span>
              <div className="attr-options">
                {BOOSTS.map(b => (
                  <button 
                    key={b} 
                    className={`attr-option ${selectedBoosts.includes(b) || (b === "None" && selectedBoosts.length === 0) ? 'selected' : ''}`} 
                    onClick={() => toggleBoost(b)}
                  >
                    {b}
                  </button>
                ))}
              </div>
            </div>

            <div className="attr-group">
              <span className="attr-group-label">Special Instructions</span>
              <textarea 
                className="input" 
                rows={2} 
                placeholder="Any allergies or requests?"
                value={note}
                onChange={e => setNote(e.target.value)}
              />
            </div>

            <div className="add-to-cart-bar">
              <Button size="large" onClick={handleAdd} disabled={!variant.availableForSale}>
                Add to Cart — ${variant.price.amount}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function CartSidebar({ cart }: { cart: ReturnType<typeof useCart> }) {
  const checkoutMutation = useCreateShopCheckout();
  
  const [email, setEmail] = useState("");
  const [deliveryDate, setDeliveryDate] = useState("");
  const [deliveryInstructions, setDeliveryInstructions] = useState("");

  const minDate = new Date().toISOString().split("T")[0];

  const handleCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    if (cart.cart.length === 0) return;
    
    const lines = cart.cart.map(item => ({
      merchandiseId: item.variant.id,
      quantity: item.quantity,
      attributes: item.attributes,
    }));

    checkoutMutation.mutate({
      data: {
        lines,
        email,
        deliveryDate,
        deliveryInstructions
      }
    }, {
      onSuccess: (res) => {
        window.location.href = res.checkoutUrl;
      }
    });
  };

  return (
    <div className="cart-sidebar">
      <div className="cart-header">
        <h2>Your Order</h2>
      </div>
      
      {cart.cart.length === 0 ? (
        <div className="cart-empty">
          Your cart is thirsty. Add some drinks!
        </div>
      ) : (
        <div className="cart-items">
          {cart.cart.map((item) => (
            <div key={item.id} className="cart-item">
              <div className="cart-item-info">
                <div className="cart-item-title">
                  <span>{item.quantity}x {item.product.title}</span>
                  <span>${(parseFloat(item.variant.price.amount) * item.quantity).toFixed(2)}</span>
                </div>
                <div className="cart-item-attrs">
                  {item.variant.title !== "Default Title" && <span>Size: {item.variant.title}</span>}
                  {item.attributes.map(attr => (
                    <span key={attr.key}>{attr.key}: {attr.value}</span>
                  ))}
                </div>
                <div className="cart-item-actions">
                  <button type="button" className="qty-btn" onClick={() => cart.updateQuantity(item.id, -1)}>-</button>
                  <span style={{ fontWeight: 800 }}>{item.quantity}</span>
                  <button type="button" className="qty-btn" onClick={() => cart.updateQuantity(item.id, 1)}>+</button>
                  <button type="button" className="cart-remove" onClick={() => cart.removeFromCart(item.id)}>Remove</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="cart-footer">
        <div className="cart-total">
          <span>Total</span>
          <span>${cart.cartTotal.toFixed(2)}</span>
        </div>
        
        <form className="checkout-form" onSubmit={handleCheckout}>
          <label>
            Email for receipt
            <input type="email" className="input" required value={email} onChange={e => setEmail(e.target.value)} />
          </label>
          <label>
            Requested Delivery Date
            <input type="date" className="input" required min={minDate} value={deliveryDate} onChange={e => setDeliveryDate(e.target.value)} />
          </label>
          <label>
            Delivery Instructions
            <textarea className="input" rows={2} placeholder="Gate code, door number..." value={deliveryInstructions} onChange={e => setDeliveryInstructions(e.target.value)} />
          </label>
          
          <Button type="submit" size="large" disabled={cart.cart.length === 0 || checkoutMutation.isPending} style={{ marginTop: '8px' }}>
            {checkoutMutation.isPending ? "Preparing..." : "Proceed to Payment"}
          </Button>
          {checkoutMutation.isError && (
             <div className="form-error" style={{ marginTop: '8px', fontSize: '13px' }}>
               Checkout failed. Please check your details and try again.
             </div>
          )}
        </form>
      </div>
    </div>
  );
}
