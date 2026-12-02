import * as React from "react";
import { createFileRoute } from "@tanstack/react-router";

import { Header } from "../components/site/Header";
import { Hero } from "../components/site/Hero";
import { Packages } from "../components/site/Packages";
import { Testimonials } from "../components/site/Testimonials";
import { FAQ } from "../components/site/FAQ";
import { Menu } from "../components/site/Menu";
import { Ingredients } from "../components/site/Ingredients";
import { HowBooking } from "../components/site/HowBooking";
import { QuoteForm, type QuotePrefill } from "../components/site/QuoteForm";
import { Footer } from "../components/site/Footer";
import { pageHead } from "../site-meta";

export const Route = createFileRoute("/")({
  head: () => pageHead("home", "/"),
  component: Index,
});

function Index() {
  const [prefill, setPrefill] = React.useState<QuotePrefill>(null);

  const handleProceed = (packageName: string, selections: string[]) => {
    setPrefill({ packageName, selections });
    setTimeout(() => {
      if (typeof document === "undefined") return;
      document.getElementById("quote-form")?.scrollIntoView({ block: "start", behavior: "smooth" });
    }, 50);
  };

  return (
    <div className="smoothielab-site">
      <Header />
      <main>
      <Hero />
      <Packages onProceed={handleProceed} />
      <Menu />
      <Ingredients />
      <Testimonials />
      <HowBooking />
      <FAQ />
      <QuoteForm prefill={prefill} />
      </main>
      <Footer />
    </div>
  );
}
