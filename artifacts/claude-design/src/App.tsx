import { FormEvent, useEffect, useMemo, useRef, useState } from "react";
import { createQuote } from "@workspace/api-client-react";
import smoothieLabLogo from "../../../attached_assets/SmoothieLab_chest_1788385686637.png";
import fullExperienceImage from "../../../attached_assets/CDA17F57-539C-4B25-AF7D-06863AAE6908_1788381913462.PNG";
import blendBarImage from "../../../attached_assets/20B75165-639A-44E3-A19C-5684AD1901FE_1788381913462.PNG";
import coolersImage from "../../../attached_assets/1F95EF84-4BA8-4F7E-83D4-AC5368761C40_1788381913462.jpg";

const defaultHeroVideo = `${import.meta.env.BASE_URL}videos/Smoothielab_1788379837543.mp4`;
const heroPoster = `${import.meta.env.BASE_URL}videos/hero-poster.jpg`;

type PackageStep = {
  type: "multi" | "single";
  prompt: string;
  options: string[];
  allowCustomText?: boolean;
};

type CateringPackage = {
  id: string;
  tone: "magenta" | "green" | "teal";
  image: string;
  imageAlt: string;
  tag: string;
  title: string;
  description: string;
  features: string[];
  steps: PackageStep[];
};

type Prefill = { packageName: string; selections: string[] };

const flavorOptions = [
  "Mango",
  "Strawberry Banana",
  "Matcha",
  "Salted Almond Butter",
  "Avocado Date",
  "Custom (request entry)",
];

const cupOptions = ["Smoothie Lab branded cups", "Customer branded cups (sticker)"];

const packages: CateringPackage[] = [
  {
    id: "full-experience",
    tone: "magenta",
    image: fullExperienceImage,
    imageAlt: "Fresh pineapple cups topped with colorful branded umbrellas",
    tag: "Most Popular",
    title: "The Full Experience",
    description:
      "Our signature setup: whole pineapples and watermelons cored table-side, topped with your custom-branded umbrellas, plus branded coconuts on offer. It's a show and a snack.",
    features: [
      "Live pineapple & watermelon coring",
      "Custom-branded umbrellas",
      "Branded coconuts",
      "Best for weddings, brand activations, festivals",
    ],
    steps: [
      { type: "multi", prompt: "Which fruits would you like included?", options: ["Pineapple", "Watermelon", "Coconut"] },
      { type: "single", prompt: "Umbrella & coconut branding?", options: ["Custom branded", "No branding"] },
    ],
  },
  {
    id: "blend-bar",
    tone: "green",
    image: blendBarImage,
    imageAlt: "Five colorful Smoothie Lab cups ready to serve",
    tag: "Fan Favorite",
    title: "On-Site Blend Bar",
    description:
      "Our team sets up shop and blends smoothies to order, right in front of your guests. Real fruit, real fast — no pre-batching.",
    features: [
      "Blended fresh, to order",
      "Full staff + equipment on site",
      "Custom flavor menu available",
      "Best for corporate events, parties",
    ],
    steps: [
      { type: "multi", prompt: "Which flavors would you like?", options: flavorOptions, allowCustomText: true },
      { type: "single", prompt: "Which cups should we use?", options: cupOptions },
    ],
  },
  {
    id: "coolers",
    tone: "teal",
    image: coolersImage,
    imageAlt: "Bottled Smoothie Lab juices chilling on ice",
    tag: "Low-Lift",
    title: "Grab & Go Coolers",
    description:
      "We bottle it, chill it, and drop it off. No staff, no setup — just cold, fresh juice ready whenever your guests are.",
    features: [
      "Bottled juice, delivered cold",
      "No on-site staff required",
      "Great for offices, small gatherings",
      "Best for budget or self-serve events",
    ],
    steps: [
      { type: "multi", prompt: "Which flavors would you like?", options: flavorOptions, allowCustomText: true },
      { type: "single", prompt: "Which cups/bottles should we use?", options: cupOptions },
    ],
  },
];

const testimonials = [
  {
    quote: "The pineapple coring was the highlight of our reception — guests are still talking about the branded coconuts.",
    name: "Jenna R.",
    role: "Wedding, June 2026",
  },
  {
    quote: "On-site blend bar kept the line moving and every smoothie was blended fresh in front of us. Great energy for a company picnic.",
    name: "Marcus T.",
    role: "Corporate Summer Party",
  },
  {
    quote: "Grab & Go coolers were perfect for our office — no setup, and the juice was still ice-cold by lunch.",
    name: "Priya D.",
    role: "Office Event",
  },
];

const faqs = [
  {
    question: "How far in advance should we book?",
    answer:
      "We recommend booking at least 3–4 weeks out, especially for weekend weddings and summer festival season. Smaller drop-off orders can often be arranged with less notice — just ask.",
  },
  {
    question: "What is the minimum guest count?",
    answer:
      "The Full Experience and On-Site Blend Bar packages are best for 40+ guests. Grab & Go Coolers have no minimum — great for small offices or gatherings.",
  },
  {
    question: "Do you travel outside the city?",
    answer:
      "We regularly cater within a 50-mile radius of our home market. Further out? Let us know your location on the quote form and we'll confirm availability and any travel fee.",
  },
  {
    question: "Can umbrellas and coconuts be branded with our logo?",
    answer:
      "Yes — custom branding is included in The Full Experience package. Send your logo and colors after booking and we'll handle production.",
  },
  {
    question: "What do you need from us on-site?",
    answer:
      "For the Full Experience and Blend Bar, we just need a 10x10 ft space and access to power. Grab & Go Coolers need nothing from you — we drop off and pick up empty coolers after.",
  },
];

const scrollTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });

function BrandMark({ compact = false }: { compact?: boolean }) {
  return (
    <a className={`brand-mark ${compact ? "compact" : ""}`} href="#top" aria-label="Smoothie Lab home">
      <img src={smoothieLabLogo} alt="Smoothie Lab — Freshly Formulated" />
    </a>
  );
}

function Button({
  children,
  variant = "primary",
  size = "medium",
  type = "button",
  disabled = false,
  onClick,
}: {
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "canopy";
  size?: "small" | "medium" | "large";
  type?: "button" | "submit";
  disabled?: boolean;
  onClick?: () => void;
}) {
  return (
    <button className={`button ${variant} ${size}`} type={type} disabled={disabled} onClick={onClick}>
      {children}
    </button>
  );
}

function Header() {
  return (
    <header id="top" className="site-header">
      <BrandMark />
      <nav aria-label="Primary navigation">
        <a href="#packages">Packages</a>
        <a href="#testimonials">Reviews</a>
        <a href="#faq">FAQ</a>
      </nav>
      <Button variant="canopy" size="small" onClick={() => scrollTo("quote-form")}>Get a Quote</Button>
    </header>
  );
}

function HeroVideo() {
  const [videoUrl, setVideoUrl] = useState<string | null>(null);
  const [videoState, setVideoState] = useState<"loading" | "ready" | "error">("loading");
  const [dragging, setDragging] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => () => {
    if (videoUrl) URL.revokeObjectURL(videoUrl);
  }, [videoUrl]);

  const acceptFile = (file?: File) => {
    if (!file || !file.type.startsWith("video/")) return;
    if (videoUrl) URL.revokeObjectURL(videoUrl);
    setVideoState("loading");
    setVideoUrl(URL.createObjectURL(file));
  };

  return (
    <div
      className={`hero-video ${dragging ? "dragging" : ""} video-${videoState}`}
      onDragOver={(event) => { event.preventDefault(); setDragging(true); }}
      onDragLeave={() => setDragging(false)}
      onDrop={(event) => {
        event.preventDefault();
        setDragging(false);
        acceptFile(event.dataTransfer.files?.[0]);
      }}
    >
      <video
        src={videoUrl ?? defaultHeroVideo}
        poster={heroPoster}
        autoPlay
        loop
        muted
        playsInline
        controls
        aria-label="Smoothie Lab event video"
        onLoadStart={() => setVideoState("loading")}
        onCanPlay={() => setVideoState("ready")}
        onError={() => setVideoState("error")}
      />
      {videoState === "error" && <div className="hero-video-fallback" style={{ backgroundImage: `url(${heroPoster})` }} aria-hidden="true" />}
      <div className="hero-scrim" />
      {videoState === "loading" && (
        <div className="hero-video-status" role="status" aria-live="polite">
          <span className="loading-orb" aria-hidden="true" />
          <span>Warming up the blend...</span>
          <small>Fresh footage is on the way.</small>
        </div>
      )}
      {videoState === "error" && (
        <div className="hero-video-status error" role="alert">
          <strong>Video took a detour.</strong>
          <span>The Smoothie Lab is still open for business.</span>
          <small>Use the replace button to add another clip.</small>
        </div>
      )}
      <button className="play-upload" type="button" onClick={() => inputRef.current?.click()} aria-label="Replace hero video">
        <span />
      </button>
      <input ref={inputRef} type="file" accept="video/mp4,video/*" onChange={(event) => acceptFile(event.target.files?.[0])} hidden />
      <div className="hero-badge">{videoUrl ? "Watch us blend live" : "Smoothie Lab in motion · click to replace"}</div>
    </div>
  );
}

function Hero() {
  return (
    <section>
      <HeroVideo />
      <div className="hero-copy">
        <h1>Bring the lab to your event.</h1>
        <p>From branded coconuts to on-site blending, we cater weddings, corporate events, and festivals with fresh, real-fruit smoothies and juice — no syrups, no shortcuts.</p>
        <div className="hero-actions">
          <Button size="large" onClick={() => scrollTo("packages")}>See Packages</Button>
          <Button variant="canopy" size="large" onClick={() => scrollTo("quote-form")}>Request a Quote</Button>
        </div>
      </div>
    </section>
  );
}

function PackageDialog({
  cateringPackage,
  onClose,
  onContinue,
}: {
  cateringPackage: CateringPackage;
  onClose: () => void;
  onContinue: (selections: string[]) => void;
}) {
  const [stepIndex, setStepIndex] = useState(0);
  const [answers, setAnswers] = useState<(string | string[])[]>(() =>
    cateringPackage.steps.map((step) => step.type === "multi" ? [] : step.options[0]),
  );
  const [customText, setCustomText] = useState("");
  const step = cateringPackage.steps[stepIndex];
  const selected = answers[stepIndex];
  const isMulti = step.type === "multi";
  const customSelected = isMulti && Array.isArray(selected) && selected.includes("Custom (request entry)");
  const canContinue = isMulti
    ? Array.isArray(selected) && selected.length > 0 && (!customSelected || customText.trim().length > 0)
    : Boolean(selected);

  const toggleOption = (option: string) => {
    setAnswers((current) => {
      const next = [...current];
      if (isMulti) {
        const values = next[stepIndex] as string[];
        next[stepIndex] = values.includes(option) ? values.filter((item) => item !== option) : [...values, option];
      } else {
        next[stepIndex] = option;
      }
      return next;
    });
  };

  const finish = () => {
    const final = answers.flatMap((answer) => Array.isArray(answer) ? answer : [answer])
      .map((answer) => answer === "Custom (request entry)" ? `Custom: ${customText.trim()}` : answer);
    onContinue(final);
  };

  return (
    <div className="dialog-backdrop" role="presentation" onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
      <div className="dialog" role="dialog" aria-modal="true" aria-labelledby="package-dialog-title">
        <button type="button" className="dialog-close" onClick={onClose} aria-label="Close">×</button>
        <div className="step-label">Step {stepIndex + 1} of {cateringPackage.steps.length}</div>
        <h3 id="package-dialog-title">{cateringPackage.title}</h3>
        <p className="dialog-prompt">{step.prompt}</p>
        <div className="option-list">
          {step.options.map((option) => {
            const checked = Array.isArray(selected) ? selected.includes(option) : selected === option;
            return (
              <label className="choice" key={option}>
                <input type={isMulti ? "checkbox" : "radio"} name={`step-${cateringPackage.id}-${stepIndex}`} checked={checked} onChange={() => toggleOption(option)} />
                <span>{option}</span>
              </label>
            );
          })}
        </div>
        {customSelected && (
          <input className="input" value={customText} onChange={(event) => setCustomText(event.target.value)} placeholder="Tell us the flavor you'd like" autoFocus />
        )}
        <div className="dialog-actions">
          {stepIndex > 0 && <Button variant="canopy" onClick={() => setStepIndex(stepIndex - 1)}>Back</Button>}
          <Button disabled={!canContinue} onClick={() => stepIndex === cateringPackage.steps.length - 1 ? finish() : setStepIndex(stepIndex + 1)}>
            {stepIndex === cateringPackage.steps.length - 1 ? "Continue to Quote" : "Next"}
          </Button>
        </div>
      </div>
    </div>
  );
}

function PackageCard({ cateringPackage, onProceed }: { cateringPackage: CateringPackage; onProceed: (prefill: Prefill) => void }) {
  const [dialogOpen, setDialogOpen] = useState(false);
  return (
    <article className="package-card">
      <div className={`package-image ${cateringPackage.id}`}>
        <img src={cateringPackage.image} alt={cateringPackage.imageAlt} />
        <div className={`badge ${cateringPackage.tone}`}>{cateringPackage.tag}</div>
      </div>
      <div className="package-body">
        <h3>{cateringPackage.title}</h3>
        <p>{cateringPackage.description}</p>
        <ul>{cateringPackage.features.map((feature) => <li key={feature}><b>✓</b>{feature}</li>)}</ul>
        <Button variant="secondary" onClick={() => setDialogOpen(true)}>Request This Package</Button>
      </div>
      {dialogOpen && (
        <PackageDialog
          cateringPackage={cateringPackage}
          onClose={() => setDialogOpen(false)}
          onContinue={(selections) => {
            setDialogOpen(false);
            onProceed({ packageName: cateringPackage.title, selections });
          }}
        />
      )}
    </article>
  );
}

function Packages({ onProceed }: { onProceed: (prefill: Prefill) => void }) {
  return (
    <section id="packages" className="page-section packages-section">
      <div className="section-heading">
        <h2>Pick your package</h2>
        <p>Every package is built fresh — mix, match, or ask us to customize.</p>
      </div>
      <div className="package-grid">{packages.map((item) => <PackageCard key={item.id} cateringPackage={item} onProceed={onProceed} />)}</div>
    </section>
  );
}

function Testimonials() {
  return (
    <section id="testimonials" className="page-section testimonials-section">
      <div className="section-heading">
        <h2>From the field</h2>
        <p>Real feedback from real events.</p>
      </div>
      <div className="testimonial-grid">
        {testimonials.map((item) => (
          <article className="testimonial-card" key={item.name}>
            <p>“{item.quote}”</p>
            <strong>{item.name}</strong>
            <small>{item.role}</small>
          </article>
        ))}
      </div>
    </section>
  );
}

function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);
  return (
    <section id="faq" className="page-section faq-section">
      <div className="section-heading"><h2>Questions? Answered.</h2></div>
      <div className="faq-list">
        {faqs.map((item, index) => (
          <div className="faq-item" key={item.question}>
            <button type="button" onClick={() => setOpenIndex(openIndex === index ? -1 : index)} aria-expanded={openIndex === index}>
              {item.question}<span className={openIndex === index ? "open" : ""}>+</span>
            </button>
            {openIndex === index && <p>{item.answer}</p>}
          </div>
        ))}
      </div>
    </section>
  );
}

function QuoteForm({ prefill }: { prefill: Prefill | null }) {
  const [packageName, setPackageName] = useState("The Full Experience");
  const [selections, setSelections] = useState<string[]>([]);
  const [contactByPhone, setContactByPhone] = useState(false);
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    if (!prefill) return;
    setPackageName(prefill.packageName);
    setSelections(prefill.selections);
  }, [prefill]);

  const minimumDate = useMemo(() => new Date().toISOString().split("T")[0], []);

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    setStatus("submitting");
    setErrorMessage("");
    try {
      await createQuote({
        name: String(data.get("name") ?? ""),
        email: String(data.get("email") ?? ""),
        eventDate: String(data.get("eventDate") ?? ""),
        guestCount: Number(data.get("guestCount")),
        packageName,
        selections,
        eventDetails: String(data.get("eventDetails") ?? ""),
        contactByPhone,
      });
      setStatus("success");
    } catch (error) {
      setStatus("error");
      setErrorMessage(error instanceof Error ? error.message : "We couldn't send your request. Please try again.");
    }
  };

  return (
    <section id="quote-form" className="quote-section">
      <div className="quote-card">
        <h2>Request a quote</h2>
        <p>Tell us about your event and we'll get back to you within 1 business day.</p>
        {status === "success" ? (
          <div className="success-message" role="status">
            <strong>Thanks! 🎉</strong>
            <p>We've got your request — check your inbox soon.</p>
            <Button onClick={() => setStatus("idle")}>Send another request</Button>
          </div>
        ) : (
          <form onSubmit={submit}>
            {selections.length > 0 && (
              <div className="booking-summary">
                <div><strong>Your booking: {packageName}</strong><button type="button" onClick={() => { setSelections([]); scrollTo("packages"); }}>Change package</button></div>
                <div className="tag-row">{selections.map((selection) => <button type="button" className="tag selected" key={selection} onClick={() => setSelections(selections.filter((item) => item !== selection))}>{selection} ×</button>)}</div>
              </div>
            )}
            <div className="field-grid">
              <label>Name<input className="input" name="name" placeholder="Your name" required /></label>
              <label>Email<input className="input" name="email" type="email" placeholder="you@email.com" required /></label>
            </div>
            <div className="field-grid">
              <label>Event date<input className="input" name="eventDate" type="date" min={minimumDate} required /></label>
              <label>Guest count<input className="input" name="guestCount" type="number" min="1" placeholder="e.g. 100" required /></label>
            </div>
            <div className="field">
              <span>Which package?</span>
              <div className="tag-row">
                {[...packages.map((item) => item.title), "Not sure yet"].map((option) => (
                  <button type="button" className={`tag ${packageName === option ? "selected" : ""}`} key={option} onClick={() => setPackageName(option)}>{option}</button>
                ))}
              </div>
            </div>
            <label>Tell us about your event<textarea className="input" name="eventDetails" rows={4} placeholder="Location, timing, any special requests..." /></label>
            <label className="phone-choice"><input type="checkbox" checked={contactByPhone} onChange={(event) => setContactByPhone(event.target.checked)} /><span>I'd prefer a phone call instead of email</span></label>
            {status === "error" && <div className="form-error" role="alert">{errorMessage}</div>}
            <Button size="large" type="submit" disabled={status === "submitting"}>{status === "submitting" ? "Sending..." : "Send Request"}</Button>
          </form>
        )}
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <BrandMark compact />
      <span>© 2026 Smoothie Lab Catering. Freshly Formulated.</span>
    </footer>
  );
}

export default function App() {
  const [prefill, setPrefill] = useState<Prefill | null>(null);
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Packages onProceed={(nextPrefill) => { setPrefill(nextPrefill); window.setTimeout(() => scrollTo("quote-form"), 50); }} />
        <Testimonials />
        <FAQ />
        <QuoteForm prefill={prefill} />
      </main>
      <Footer />
    </>
  );
}