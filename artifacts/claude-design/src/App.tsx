import React, { useState, useEffect } from "react";
import { Header, Footer } from "./Shared";
import Home from "./Home";
import Order from "./Order";

export default function App() {
  const [path, setPath] = useState(window.location.pathname);

  useEffect(() => {
    const onPopState = () => setPath(window.location.pathname);
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    if (path === '/order') {
      document.title = "Order Drinks | Smoothie Lab";
      let meta = document.querySelector('meta[name="description"]');
      if (!meta) {
        meta = document.createElement('meta');
        meta.setAttribute('name', 'description');
        document.head.appendChild(meta);
      }
      meta.setAttribute("content", "Order freshly formulated smoothies and juices for local delivery.");
    } else {
      document.title = "Smoothie Lab | Catering & Events";
      let meta = document.querySelector('meta[name="description"]');
      if (!meta) {
        meta = document.createElement('meta');
        meta.setAttribute('name', 'description');
        document.head.appendChild(meta);
      }
      meta.setAttribute("content", "Bring the lab to your event. Fresh, real-fruit smoothies and juice catering.");
    }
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
