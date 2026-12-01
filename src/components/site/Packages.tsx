import * as React from "react";
import { Button, Badge, Dialog, Checkbox, Radio, Input } from "./ui";
import { PACKAGES, type PackageDef } from "./packages-data";

function PackagePhoto({ pkg }: { pkg: PackageDef }) {
  return (
    <img
      src={pkg.image}
      alt={pkg.imageAlt}
      width={900}
      height={900}
      loading="lazy"
      decoding="async"
      style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
    />
  );
}

function PackageStepDialog({
  pkg,
  open,
  onClose,
  onContinue,
}: {
  pkg: PackageDef;
  open: boolean;
  onClose: () => void;
  onContinue: (selections: string[]) => void;
}) {
  const steps = pkg.steps;
  const [stepIndex, setStepIndex] = React.useState(0);
  const [answers, setAnswers] = React.useState<(string | string[])[]>(() =>
    steps.map((s) => (s.type === "multi" ? [] : s.options[0])),
  );
  const [customText, setCustomText] = React.useState("");

  React.useEffect(() => {
    if (!open) {
      setStepIndex(0);
      setAnswers(steps.map((s) => (s.type === "multi" ? [] : s.options[0])));
      setCustomText("");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  const step = steps[stepIndex];
  const isMulti = step.type === "multi";
  const selected = answers[stepIndex];

  const toggleMulti = (opt: string) => {
    setAnswers((prev) => {
      const next = [...prev];
      const cur = next[stepIndex] as string[];
      next[stepIndex] = cur.includes(opt) ? cur.filter((o) => o !== opt) : [...cur, opt];
      return next;
    });
  };

  const setSingle = (opt: string) => {
    setAnswers((prev) => {
      const next = [...prev];
      next[stepIndex] = opt;
      return next;
    });
  };

  const showsCustomInput =
    step.type === "multi" && step.allowCustomText && (selected as string[]).includes("Custom (request entry)");
  const canContinue = isMulti
    ? (selected as string[]).length > 0 && (!showsCustomInput || customText.trim().length > 0)
    : !!selected;
  const isLastStep = stepIndex === steps.length - 1;

  const buildFinalSelections = () => {
    const flat: string[] = [];
    answers.forEach((a) => {
      if (Array.isArray(a)) {
        a.forEach((v) => flat.push(v === "Custom (request entry)" ? `Custom: ${customText.trim()}` : v));
      } else {
        flat.push(a);
      }
    });
    return flat;
  };

  const handlePrimary = () => {
    if (isLastStep) {
      onContinue(buildFinalSelections());
    } else {
      setStepIndex((i) => i + 1);
    }
  };

  return (
    <Dialog
      open={open}
      onClose={onClose}
      title={`${pkg.title} — Step ${stepIndex + 1} of ${steps.length}`}
      footer={
        <>
          {stepIndex > 0 && (
            <Button variant="ghost" size="sm" onClick={() => setStepIndex((i) => i - 1)}>
              Back
            </Button>
          )}
          <Button variant="primary" size="sm" disabled={!canContinue} onClick={handlePrimary}>
            {isLastStep ? "Continue to Quote" : "Next"}
          </Button>
        </>
      }
    >
      <p style={{ margin: "0 0 16px", font: "var(--text-body-font)", color: "var(--text-muted)" }}>{step.prompt}</p>
      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        {step.options.map((opt) =>
          isMulti ? (
            <Checkbox key={opt} checked={(selected as string[]).includes(opt)} onChange={() => toggleMulti(opt)} label={opt} />
          ) : (
            <Radio
              key={opt}
              name={`step-${pkg.id}-${stepIndex}`}
              checked={selected === opt}
              onChange={() => setSingle(opt)}
              label={opt}
            />
          ),
        )}
        {showsCustomInput && (
          <div style={{ marginTop: 4 }}>
            <Input placeholder="Tell us the flavor you'd like" value={customText} onChange={(e) => setCustomText(e.target.value)} />
          </div>
        )}
      </div>
    </Dialog>
  );
}

function PackageCard({
  pkg,
  onProceed,
}: {
  pkg: PackageDef;
  onProceed: (title: string, selections: string[]) => void;
}) {
  const [dialogOpen, setDialogOpen] = React.useState(false);
  return (
    <div
      style={{
        background: "var(--surface-card)",
        borderRadius: "var(--radius-xl)",
        border: "2px solid var(--border-subtle)",
        boxShadow: "var(--shadow-md)",
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <div style={{ position: "relative", width: "100%", height: 220 }}>
        <PackagePhoto pkg={pkg} />
        <div style={{ position: "absolute", top: 14, left: 14, pointerEvents: "none" }}>
          <Badge tone={pkg.tone}>{pkg.tag}</Badge>
        </div>
      </div>
      <div style={{ padding: "var(--space-8)", display: "flex", flexDirection: "column", flex: 1 }}>
        <h3 style={{ margin: "0 0 10px", font: "var(--text-title-2)", color: "var(--text-body)" }}>{pkg.title}</h3>
        <p style={{ margin: "0 0 16px", font: "var(--text-body-font)", color: "var(--text-muted)" }}>{pkg.desc}</p>
        <ul style={{ margin: "0 0 24px", padding: 0, listStyle: "none", display: "flex", flexDirection: "column", gap: 8, flex: 1 }}>
          {pkg.features.map((f) => (
            <li key={f} style={{ display: "flex", gap: 8, alignItems: "flex-start", font: "500 15px var(--font-body)", color: "var(--text-body)" }}>
              <span style={{ color: "var(--action-primary)", fontWeight: 800 }}>&#10003;</span>
              {f}
            </li>
          ))}
        </ul>
        <p style={{ margin: "0 0 18px", font: "800 17px var(--font-body)", color: "var(--green-700)" }}>{pkg.price}</p>
        <Button variant="secondary" onClick={() => setDialogOpen(true)}>
          Request This Package
        </Button>
      </div>
      <PackageStepDialog
        pkg={pkg}
        open={dialogOpen}
        onClose={() => setDialogOpen(false)}
        onContinue={(selections) => {
          setDialogOpen(false);
          onProceed(pkg.title, selections);
        }}
      />
    </div>
  );
}

export function Packages({ onProceed }: { onProceed: (title: string, selections: string[]) => void }) {
  return (
    <section id="packages" style={{ padding: "var(--section-py) var(--section-px)", background: "var(--surface-page)" }}>
      <div style={{ textAlign: "center", marginBottom: 48 }}>
        <h2 style={{ font: "var(--text-title-1)", color: "var(--text-body)", margin: "0 0 8px" }}>Pick your package</h2>
        <p style={{ font: "var(--text-body-font)", color: "var(--text-muted)", margin: 0 }}>
          Every package is built fresh. Mix, match, or ask us to customize.
        </p>
      </div>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(min(320px, 100%), 1fr))",
          gap: 28,
          maxWidth: 1200,
          margin: "0 auto",
        }}
      >
        {PACKAGES.map((pkg) => (
          <PackageCard key={pkg.id} pkg={pkg} onProceed={onProceed} />
        ))}
      </div>
      <p
        style={{
          maxWidth: 1200,
          margin: "24px auto 0",
          textAlign: "center",
          font: "400 13px var(--font-body)",
          color: "var(--text-muted)",
        }}
      >
        Prices before HST. Final quote depends on guest count, venue and date.
      </p>
    </section>
  );
}
