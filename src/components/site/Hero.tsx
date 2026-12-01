import { Button } from "./ui";

function scrollToId(id: string) {
  if (typeof document === "undefined") return;
  document.getElementById(id)?.scrollIntoView({ block: "start", behavior: "smooth" });
}

function HeroMedia() {
  return (
    <div className="sl-hero-media">
      {/* Phones get a centre-cropped vertical cut (sharper in the tall box, smaller
          file); everything else gets full 1080p. The browser picks the first match. */}
      <video
        poster="/assets/hero-poster.jpg"
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        aria-label="Smoothie Lab live blending at an event"
        style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
      >
        <source src="/assets/hero-mobile.mp4" type="video/mp4" media="(max-width: 720px)" />
        <source src="/assets/hero-1080.mp4" type="video/mp4" />
      </video>
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(180deg, rgba(14,61,36,0.35) 0%, rgba(14,61,36,0.05) 30%, rgba(14,61,36,0.55) 100%)",
          pointerEvents: "none",
        }}
      />
    </div>
  );
}

export function Hero() {
  return (
    <section>
      <HeroMedia />
      <div
        style={{
          background: "var(--surface-canopy)",
          backgroundImage: "url('/assets/jungle-leaf-texture-tile.png')",
          backgroundSize: "cover",
          backgroundBlendMode: "multiply",
          padding: "56px var(--section-px) 64px",
          textAlign: "center",
          color: "var(--text-on-canopy)",
        }}
      >
        <h1
          className="smoothielab-wordmark"
          style={{ fontSize: "clamp(40px, 7vw, 72px)", margin: "0 0 14px", lineHeight: 1.05 }}
        >
          Bring the lab to your event.
        </h1>
        <p
          style={{
            font: "400 19px var(--font-body)",
            color: "var(--text-on-canopy-muted)",
            maxWidth: 620,
            margin: "0 auto 32px",
            lineHeight: 1.6,
          }}
        >
          Whole pineapples carved and blended live, a staffed smoothie bar, or chilled bottles
          dropped off ready to serve. Real fruit and no refined sugar, for weddings, corporate
          events and private parties across the GTA.
        </p>
        <div style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" }}>
          <Button variant="primary" size="lg" onClick={() => scrollToId("packages")}>
            See Packages
          </Button>
          <Button variant="on-canopy" size="lg" onClick={() => scrollToId("quote-form")}>
            Request a Quote
          </Button>
        </div>
      </div>
    </section>
  );
}
