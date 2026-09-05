import React, { useState, useEffect } from "react";
import { Header, Footer } from "./Shared";
import Home from "./Home";
import Order from "./Order";

const siteUrl = "https://smoothielab.replit.app";

function setMeta(selector: string, attribute: "name" | "property", key: string, content: string) {
  let meta = document.querySelector<HTMLMetaElement>(selector);
  if (!meta) {
    meta = document.createElement("meta");
    meta.setAttribute(attribute, key);
    document.head.appendChild(meta);
  }
  meta.setAttribute("content", content);
}

export default function App() {
  const [path, setPath] = useState(window.location.pathname);

  useEffect(() => {
    const onPopState = () => setPath(window.location.pathname);
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    const isOrder = path === "/order";
    const title = isOrder
      ? "Order Smoothies for Delivery | Smoothie Lab"
      : "Smoothie Catering for Events | Smoothie Lab";
    const description = isOrder
      ? "Customize and order freshly formulated Smoothie Lab drinks for local delivery, then complete secure payment through Shopify checkout."
      : "Book fresh smoothie and juice catering for weddings, corporate events, festivals, and parties with live blending and custom-branded fruit.";
    const canonicalUrl = `${siteUrl}${isOrder ? "/order" : "/"}`;

    document.title = title;
    setMeta('meta[name="description"]', "name", "description", description);
    setMeta('meta[property="og:title"]', "property", "og:title", title);
    setMeta('meta[property="og:description"]', "property", "og:description", description);
    setMeta('meta[property="og:url"]', "property", "og:url", canonicalUrl);
    setMeta('meta[name="twitter:title"]', "name", "twitter:title", title);
    setMeta('meta[name="twitter:description"]', "name", "twitter:description", description);

    let canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.rel = "canonical";
      document.head.appendChild(canonical);
    }
    canonical.href = canonicalUrl;
  }, [path]);

  return (
    <>
      <Header />
      <main>
        {path === '/order' ? <Order /> : <Home />}
      </main>
      <Footer />
    </>
  );
}
