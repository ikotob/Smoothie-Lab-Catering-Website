import * as React from "react";
import { Input, Checkbox, Radio, Button, Tag, TextArea } from "./ui";
import { submitQuoteRequest } from "../../lib/api/quote.functions";
import { PACKAGE_OPTION_GROUPS, NOT_SURE_OPTION, CUSTOM_FLAVOR_OPTION, type Step } from "./packages-data";
import { CONTACT_EMAIL, INSTAGRAM_HANDLE, INSTAGRAM_URL } from "../../site-meta";

const PACKAGE_GROUPS = [...PACKAGE_OPTION_GROUPS, { id: "not-sure", title: NOT_SURE_OPTION, steps: [] as Step[] }];

export type QuotePrefill = { packageName: string; selections: string[] } | null;

function scrollToId(id: string) {
  if (typeof document === "undefined") return;
  document.getElementById(id)?.scrollIntoView({ block: "start", behavior: "smooth" });
}

function ChevronIcon({ open }: { open: boolean }) {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 14 14"
      fill="none"
      style={{ transform: open ? "rotate(180deg)" : "none", transition: "transform var(--duration-base) var(--ease-standard)", flexShrink: 0 }}
    >
      <path d="M2 5L7 10L12 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

const stepLabel: React.CSSProperties = {
  font: "700 12px var(--font-body)",
  textTransform: "uppercase",
  letterSpacing: "0.04em",
  color: "var(--text-muted)",
  margin: "10px 0 6px",
};

// Nested package picker: top level is the package name (one choice). Each
// expanded package reveals its OWN steps, kept SEPARATE — a multi-select
// step (e.g. "which fruits") renders as checkboxes, a single-select step
// (e.g. "branding") renders as radios so only one can be picked — never
// flattened into one mixed list. Catalog comes from packages-data.ts so it
// can't drift from the Packages section's step dialog.
function PackageDropdown({
  pkg,
  onSelectPackage,
  selections,
  onToggleMulti,
  onSelectSingle,
  customFlavorEnabled,
  customFlavorText,
  onToggleCustomFlavor,
  onCustomFlavorTextChange,
}: {
  pkg: string;
  onSelectPackage: (title: string) => void;
  selections: string[];
  onToggleMulti: (option: string) => void;
  onSelectSingle: (stepOptions: string[], option: string) => void;
  customFlavorEnabled: Record<string, boolean>;
  customFlavorText: Record<string, string>;
  onToggleCustomFlavor: (pkgId: string) => void;
  onCustomFlavorTextChange: (pkgId: string, text: string) => void;
}) {
  const [open, setOpen] = React.useState(false);
  const [expandedId, setExpandedId] = React.useState<string | null>(
    PACKAGE_GROUPS.find((g) => g.title === pkg)?.id ?? null,
  );

  return (
    <div style={{ position: "relative" }}>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        style={{
          width: "100%",
          boxSizing: "border-box",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "12px 16px",
          borderRadius: "var(--radius-md)",
          border: "2px solid var(--border-subtle)",
          background: "var(--surface-card)",
          fontFamily: "var(--font-body)",
          fontSize: 15,
          fontWeight: 600,
          color: pkg ? "var(--text-body)" : "var(--text-muted)",
          cursor: "pointer",
        }}
      >
        {pkg || "Choose a package"}
        <ChevronIcon open={open} />
      </button>

      {open && (
        <>
          <div
            onClick={() => setOpen(false)}
            style={{ position: "fixed", inset: 0, zIndex: 999, background: "transparent" }}
          />
          <div
            style={{
              position: "absolute",
              top: "calc(100% + 8px)",
              left: 0,
              right: 0,
              zIndex: 1000,
              background: "var(--surface-card)",
              border: "2px solid var(--outline-brand)",
              borderRadius: "var(--radius-lg)",
              boxShadow: "var(--shadow-lg)",
              padding: "var(--space-3)",
              maxHeight: 400,
              overflowY: "auto",
            }}
          >
            {PACKAGE_GROUPS.map((group) => {
              const isSelected = pkg === group.title;
              const isExpanded = expandedId === group.id;
              return (
                <div key={group.id} style={{ borderBottom: "1px solid var(--border-subtle)" }}>
                  <button
                    type="button"
                    onClick={() => {
                      onSelectPackage(group.title);
                      setExpandedId(isExpanded ? null : group.id);
                    }}
                    style={{
                      width: "100%",
                      display: "flex",
                      alignItems: "center",
                      gap: 10,
                      padding: "10px 6px",
                      background: "none",
                      border: "none",
                      cursor: "pointer",
                      textAlign: "left",
                      font: "600 15px var(--font-body)",
                      color: "var(--text-body)",
                    }}
                  >
                    <span
                      style={{
                        width: 20,
                        height: 20,
                        borderRadius: "50%",
                        border: "2px solid var(--outline-brand)",
                        background: "var(--surface-card)",
                        display: "inline-flex",
                        alignItems: "center",
                        justifyContent: "center",
                        flexShrink: 0,
                      }}
                    >
                      {isSelected && <span style={{ width: 10, height: 10, borderRadius: "50%", background: "var(--action-secondary)" }} />}
                    </span>
                    <span style={{ flex: 1 }}>{group.title}</span>
                    {group.steps.length > 0 && <ChevronIcon open={isExpanded} />}
                  </button>
                  {isExpanded && group.steps.length > 0 && (
                    <div style={{ padding: "0 6px 12px 40px" }}>
                      {group.steps.map((step, stepIdx) => (
                        <div key={stepIdx}>
                          <div style={stepLabel}>{step.prompt}</div>
                          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                            {step.options.map((opt) => {
                              const isCustomFlavorRow = step.type === "multi" && step.allowCustomText && opt === CUSTOM_FLAVOR_OPTION;
                              if (isCustomFlavorRow) {
                                const enabled = customFlavorEnabled[group.id] ?? false;
                                return (
                                  <div key={opt}>
                                    <Checkbox
                                      checked={enabled}
                                      onChange={() => onToggleCustomFlavor(group.id)}
                                      label="Custom flavor (type below)"
                                    />
                                    {enabled && (
                                      <div style={{ marginTop: 8 }}>
                                        <Input
                                          placeholder="Tell us the flavor you'd like"
                                          value={customFlavorText[group.id] ?? ""}
                                          onChange={(e) => onCustomFlavorTextChange(group.id, e.target.value)}
                                        />
                                      </div>
                                    )}
                                  </div>
                                );
                              }
                              if (step.type === "multi") {
                                return (
                                  <Checkbox
                                    key={opt}
                                    checked={selections.includes(opt)}
                                    onChange={() => onToggleMulti(opt)}
                                    label={opt}
                                  />
                                );
                              }
                              return (
                                <Radio
                                  key={opt}
                                  name={`${group.id}-step-${stepIdx}`}
                                  checked={selections.includes(opt)}
                                  onChange={() => onSelectSingle(step.options, opt)}
                                  label={opt}
                                />
                              );
                            })}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
            <div style={{ paddingTop: 10, display: "flex", justifyContent: "flex-end" }}>
              <Button variant="ghost" size="sm" onClick={() => setOpen(false)}>
                Done
              </Button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

/** Pulls the first human-readable message out of a server-side validation error, if that's what failed. */
function validationMessage(err: unknown): string | null {
  if (!(err instanceof Error)) return null;
  try {
    const issues = JSON.parse(err.message);
    if (Array.isArray(issues) && typeof issues[0]?.message === "string") return issues[0].message;
  } catch {
    // not a validation error
  }
  return null;
}

export function QuoteForm({ prefill }: { prefill: QuotePrefill }) {
  const [pkg, setPkg] = React.useState("The Fruit Experience");
  const [selections, setSelections] = React.useState<string[]>([]);
  const [customFlavorEnabled, setCustomFlavorEnabled] = React.useState<Record<string, boolean>>({});
  const [customFlavorText, setCustomFlavorText] = React.useState<Record<string, string>>({});
  const [firstName, setFirstName] = React.useState("");
  const [lastName, setLastName] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [phone, setPhone] = React.useState("");
  const [eventDate, setEventDate] = React.useState("");
  const [guestCount, setGuestCount] = React.useState("");
  const [details, setDetails] = React.useState("");
  const [contactByPhone, setContactByPhone] = React.useState(false);
  const [submitted, setSubmitted] = React.useState(false);
  const [submitting, setSubmitting] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);

  React.useEffect(() => {
    if (prefill && prefill.packageName) {
      setPkg(prefill.packageName);
      setSelections(prefill.selections || []);
      const customEntry = (prefill.selections || []).find((s) => s.startsWith("Custom: "));
      const group = PACKAGE_GROUPS.find((g) => g.title === prefill.packageName);
      if (customEntry && group) {
        setCustomFlavorEnabled((prev) => ({ ...prev, [group.id]: true }));
        setCustomFlavorText((prev) => ({ ...prev, [group.id]: customEntry.slice("Custom: ".length) }));
      }
    }
  }, [prefill]);

  const removeSelection = (s: string) => setSelections((prev) => prev.filter((x) => x !== s));

  const toggleMultiOption = (option: string) =>
    setSelections((prev) => (prev.includes(option) ? prev.filter((x) => x !== option) : [...prev, option]));

  // Single-select step: clear any other option from THAT step, then set this one —
  // guarantees mutual exclusivity (e.g. "Custom branded" and "No branding" can't both be picked).
  const selectSingleStepOption = (stepOptions: string[], option: string) =>
    setSelections((prev) => [...prev.filter((x) => !stepOptions.includes(x)), option]);

  const toggleCustomFlavor = (pkgId: string) => {
    const nowEnabled = !customFlavorEnabled[pkgId];
    setCustomFlavorEnabled((prev) => ({ ...prev, [pkgId]: nowEnabled }));
    if (!nowEnabled) {
      setCustomFlavorText((prev) => ({ ...prev, [pkgId]: "" }));
      setSelections((prev) => prev.filter((s) => !s.startsWith("Custom: ")));
    }
  };

  const setCustomFlavorTextFor = (pkgId: string, text: string) => {
    setCustomFlavorText((prev) => ({ ...prev, [pkgId]: text }));
    setSelections((prev) => {
      const withoutCustom = prev.filter((s) => !s.startsWith("Custom: "));
      const trimmed = text.trim();
      return trimmed ? [...withoutCustom, `Custom: ${trimmed}`] : withoutCustom;
    });
  };

  const clearPackageOptions = () => {
    setSelections([]);
    setCustomFlavorEnabled({});
    setCustomFlavorText({});
  };

  // Switching to a different package drops the previous package's options,
  // so a request never mixes e.g. Fruit Experience fruits with Blend Bar cups.
  const selectPackage = (title: string) => {
    if (title !== pkg) clearPackageOptions();
    setPkg(title);
  };

  const startOver = () => {
    clearPackageOptions();
    scrollToId("packages");
  };

  // Earliest pickable event date = today in the visitor's own timezone.
  // Computed after mount so server and browser render the same HTML.
  const [minDate, setMinDate] = React.useState<string | undefined>(undefined);
  React.useEffect(() => {
    const now = new Date();
    const local = new Date(now.getTime() - now.getTimezoneOffset() * 60000);
    setMinDate(local.toISOString().slice(0, 10));
  }, []);

  const resetForm = () => {
    clearPackageOptions();
    setPkg("The Fruit Experience");
    setFirstName("");
    setLastName("");
    setEmail("");
    setPhone("");
    setEventDate("");
    setGuestCount("");
    setDetails("");
    setContactByPhone(false);
    setError(null);
    setSubmitted(false);
  };

  const field: React.CSSProperties = { display: "flex", flexDirection: "column", gap: 6 };
  const label: React.CSSProperties = { font: "600 14px var(--font-body)", color: "var(--text-body)" };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      await submitQuoteRequest({
        data: {
          firstName,
          lastName,
          email,
          phone,
          eventDate,
          guestCount: Number(guestCount),
          packageName: pkg,
          selections,
          details,
          preferPhone: contactByPhone,
        },
      });
      setSubmitted(true);
    } catch (err) {
      setError(
        validationMessage(err) ??
          `Something went wrong sending your request. Please try again in a moment, or email us at ${CONTACT_EMAIL}.`,
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="quote-form"
      style={{
        padding: "var(--section-py) var(--section-px)",
        background: "var(--green-700)",
        backgroundImage: "url('/assets/jungle-leaf-texture-tile.png')",
        backgroundSize: "cover",
        backgroundBlendMode: "multiply",
      }}
    >
      <div
        style={{
          maxWidth: 640,
          margin: "0 auto",
          background: "var(--surface-card)",
          borderRadius: "var(--radius-xl)",
          border: "3px solid var(--outline-brand)",
          boxShadow: "var(--shadow-lg)",
          padding: "var(--quote-card-pad)",
        }}
      >
        <h2 style={{ font: "var(--text-title-1)", color: "var(--text-body)", margin: "0 0 8px", textAlign: "center" }}>
          Request a quote
        </h2>
        <p style={{ font: "var(--text-body-font)", color: "var(--text-muted)", margin: "0 0 8px", textAlign: "center" }}>
          Tell us about your event and we'll send your quote within 48 hours.
        </p>
        <p style={{ font: "400 14px/1.5 var(--font-body)", color: "var(--text-muted)", margin: "0 0 32px", textAlign: "center" }}>
          Prefer to reach out directly? Email <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> or message us on
          Instagram{" "}
          <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">
            {INSTAGRAM_HANDLE}
          </a>
          .
        </p>

        {submitted ? (
          <div style={{ textAlign: "center", padding: "32px 0" }}>
            <div style={{ font: "700 22px var(--font-body)", color: "var(--green-700)", marginBottom: 8 }}>Thanks!</div>
            <p style={{ font: "var(--text-body-font)", color: "var(--text-muted)", margin: "0 0 24px" }}>
              We've got your request and will get back to you{contactByPhone ? " by phone" : ""} with your quote
              within 48 hours.
            </p>
            <Button variant="ghost" size="sm" onClick={resetForm}>
              Send another request
            </Button>
          </div>
        ) : (
          <form style={{ display: "flex", flexDirection: "column", gap: 20 }} onSubmit={handleSubmit}>
            {selections.length > 0 && (
              <div
                style={{
                  background: "var(--green-100)",
                  border: "2px solid var(--green-600)",
                  borderRadius: "var(--radius-lg)",
                  padding: "var(--space-5)",
                  display: "flex",
                  flexDirection: "column",
                  gap: 10,
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 8 }}>
                  <span style={{ font: "700 16px var(--font-body)", color: "var(--green-700)" }}>Your booking: {pkg}</span>
                  <button
                    type="button"
                    onClick={startOver}
                    style={{ background: "none", border: "none", color: "var(--text-link)", font: "600 13px var(--font-body)", cursor: "pointer", textDecoration: "underline", padding: 0 }}
                  >
                    Change package
                  </button>
                </div>
                <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                  {selections.map((s) => (
                    <Tag key={s} selected onClick={() => removeSelection(s)}>
                      {s} &#10005;
                    </Tag>
                  ))}
                </div>
              </div>
            )}
            <div className="sl-grid-2">
              <div style={field}>
                <span style={label}>First name</span>
                <Input placeholder="Jane" value={firstName} onChange={(e) => setFirstName(e.target.value)} required />
              </div>
              <div style={field}>
                <span style={label}>Last name</span>
                <Input placeholder="Doe" value={lastName} onChange={(e) => setLastName(e.target.value)} required />
              </div>
            </div>
            <div className="sl-grid-2">
              <div style={field}>
                <span style={label}>Email</span>
                <Input placeholder="you@email.com" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
              </div>
              <div style={field}>
                <span style={label}>
                  Phone number{" "}
                  <span style={{ fontWeight: 400, color: "var(--text-muted)" }}>
                    {contactByPhone ? "(needed for a call)" : "(optional)"}
                  </span>
                </span>
                <Input
                  placeholder="(555) 555-5555"
                  type="tel"
                  autoComplete="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  required={contactByPhone}
                />
              </div>
            </div>
            <div className="sl-grid-2">
              <div style={field}>
                <span style={label}>Event date</span>
                <Input type="date" min={minDate} value={eventDate} onChange={(e) => setEventDate(e.target.value)} required />
              </div>
              <div style={field}>
                <span style={label}>Guest count</span>
                <Input
                  type="number"
                  inputMode="numeric"
                  min={1}
                  placeholder="e.g. 100"
                  value={guestCount}
                  onChange={(e) => setGuestCount(e.target.value)}
                  required
                />
              </div>
            </div>
            <div style={field}>
              <span style={label}>Which package?</span>
              <PackageDropdown
                pkg={pkg}
                onSelectPackage={selectPackage}
                selections={selections}
                onToggleMulti={toggleMultiOption}
                onSelectSingle={selectSingleStepOption}
                customFlavorEnabled={customFlavorEnabled}
                customFlavorText={customFlavorText}
                onToggleCustomFlavor={toggleCustomFlavor}
                onCustomFlavorTextChange={setCustomFlavorTextFor}
              />
            </div>
            <div style={field}>
              <span style={label}>Tell us about your event</span>
              <TextArea placeholder="Location, timing, any special requests..." value={details} onChange={(e) => setDetails(e.target.value)} />
            </div>
            <Checkbox
              checked={contactByPhone}
              onChange={(e) => setContactByPhone(e.target.checked)}
              label="I'd prefer a phone call instead of email"
            />
            {error && <p style={{ color: "var(--accent-magenta)", font: "600 14px var(--font-body)", margin: 0 }}>{error}</p>}
            <Button variant="primary" size="lg" type="submit" disabled={submitting}>
              {submitting ? "Sending..." : "Send Request"}
            </Button>
          </form>
        )}
      </div>
    </section>
  );
}
