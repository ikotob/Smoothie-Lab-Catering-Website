import { createFileRoute, redirect } from "@tanstack/react-router";

import { OrderPage } from "../components/order/Order";
import { Footer } from "../components/site/Footer";
import { Header } from "../components/site/Header";
import { getShopProducts } from "../lib/api/shop.functions";
import { ORDERING_ENABLED, pageHead } from "../site-meta";

export const Route = createFileRoute("/order")({
  // While online ordering is switched off, /order sends visitors to the homepage.
  beforeLoad: () => {
    if (!ORDERING_ENABLED) throw redirect({ to: "/" });
  },
  // The menu is fetched on the server, so the page arrives with drinks
  // already listed (fast first paint, and visible to search engines).
  loader: () => getShopProducts(),
  // Menu changes rarely; reuse it for a minute when navigating back and forth.
  staleTime: 60_000,
  head: () => pageHead("order", "/order"),
  component: Order,
});

function Order() {
  const products = Route.useLoaderData();
  return (
    <div className="smoothielab-site">
      <Header />
      <main>
        <OrderPage products={products} />
      </main>
      <Footer />
    </div>
  );
}
