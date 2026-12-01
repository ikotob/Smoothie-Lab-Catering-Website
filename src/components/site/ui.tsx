import * as React from "react";

/* Smoothie Lab UI primitives — ported 1:1 from the Claude Design system
   project (components/core, components/feedback, components/forms) so the
   live site matches the approved design exactly. */

// ---------------------------------------------------------------- Button ---
type ButtonVariant = "primary" | "secondary" | "ghost" | "on-canopy";
type ButtonSize = "sm" | "md" | "lg";

export function Button({
  children,
  variant = "primary",
  size = "md",
  icon = null,
  disabled = false,
  onClick,
  type = "button",
}: {
  children: React.ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  icon?: React.ReactNode;
  disabled?: boolean;
  onClick?: () => void;
  type?: "button" | "submit";
}) {
  const sizes: Record<ButtonSize, React.CSSProperties> = {
    sm: { padding: "8px 18px", fontSize: 14 },
    md: { padding: "12px 26px", fontSize: 16 },
    lg: { padding: "16px 34px", fontSize: 18 },
  };

  const base: React.CSSProperties = {
    fontFamily: "var(--font-body)",
    fontWeight: 700,
    borderRadius: "var(--radius-pill)",
    border: "2px solid var(--outline-brand)",
    cursor: disabled ? "not-allowed" : "pointer",
    display: "inline-flex",
    alignItems: "center",
    gap: 8,
    justifyContent: "center",
    transition:
      "transform var(--duration-fast) var(--ease-bounce), box-shadow var(--duration-base) var(--ease-standard), background var(--duration-base) var(--ease-standard)",
    opacity: disabled ? 0.5 : 1,
    ...sizes[size],
  };

  const variants: Record<ButtonVariant, React.CSSProperties> = {
    primary: {
      background: "var(--brand-gradient)",
      color: "var(--brown-900)",
      boxShadow: "var(--shadow-sticker)",
    },
    secondary: {
      background: "var(--action-secondary)",
      color: "#fff",
      borderColor: "var(--outline-brand)",
      boxShadow: "var(--shadow-sticker)",
    },
    ghost: {
      background: "transparent",
      color: "var(--text-body)",
      border: "2px solid var(--border-subtle)",
      boxShadow: "none",
    },
    "on-canopy": {
      background: "var(--cream-50)",
      color: "var(--green-700)",
      borderColor: "var(--brown-900)",
      boxShadow: "var(--shadow-sticker)",
    },
  };

  const style = { ...base, ...variants[variant] };

  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      style={style}
      onMouseDown={(e) => {
        if (disabled) return;
        e.currentTarget.style.transform = "translateY(4px)";
        e.currentTarget.style.boxShadow = "none";
      }}
      onMouseUp={(e) => {
        if (disabled) return;
        e.currentTarget.style.transform = "translateY(0)";
        if (variant !== "ghost") e.currentTarget.style.boxShadow = "var(--shadow-sticker)";
      }}
      onMouseLeave={(e) => {
        if (disabled) return;
        e.currentTarget.style.transform = "translateY(0)";
        if (variant !== "ghost") e.currentTarget.style.boxShadow = "var(--shadow-sticker)";
      }}
    >
      {icon}
      {children}
    </button>
  );
}

// ----------------------------------------------------------------- Badge ---
type BadgeTone = "magenta" | "gold" | "teal" | "green";

export function Badge({ children, tone = "magenta" }: { children: React.ReactNode; tone?: BadgeTone }) {
  const tones: Record<BadgeTone, React.CSSProperties> = {
    magenta: { background: "var(--accent-magenta)", color: "#fff" },
    gold: { background: "var(--gold-500)", color: "var(--brown-900)" },
    teal: { background: "var(--action-secondary)", color: "#fff" },
    green: { background: "var(--green-600)", color: "#fff" },
  };
  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        padding: "4px 12px",
        borderRadius: "var(--radius-pill)",
        border: "2px solid var(--outline-brand)",
        fontFamily: "var(--font-body)",
        fontWeight: 700,
        fontSize: 12,
        textTransform: "uppercase",
        letterSpacing: "0.03em",
        ...tones[tone],
      }}
    >
      {children}
    </span>
  );
}

// ------------------------------------------------------------------ Card ---
export function Card({
  children,
  onCanopy = false,
  padding = "var(--space-6)",
  style = {},
}: {
  children: React.ReactNode;
  onCanopy?: boolean;
  padding?: string;
  style?: React.CSSProperties;
}) {
  return (
    <div
      style={{
        background: onCanopy ? "var(--surface-card-on-canopy)" : "var(--surface-card)",
        backdropFilter: onCanopy ? "blur(8px)" : "none",
        border: onCanopy ? "1px solid var(--border-on-canopy)" : "1px solid var(--border-subtle)",
        borderRadius: "var(--radius-lg)",
        boxShadow: onCanopy ? "none" : "var(--shadow-md)",
        padding,
        color: onCanopy ? "var(--text-on-canopy)" : "var(--text-body)",
        fontFamily: "var(--font-body)",
        ...style,
      }}
    >
      {children}
    </div>
  );
}

// ------------------------------------------------------------------- Tag ---
export function Tag({
  children,
  selected = false,
  onClick,
}: {
  children: React.ReactNode;
  selected?: boolean;
  onClick?: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      style={{
        display: "inline-flex",
        alignItems: "center",
        padding: "8px 16px",
        borderRadius: "var(--radius-pill)",
        border: selected ? "2px solid var(--outline-brand)" : "2px solid var(--border-subtle)",
        background: selected ? "var(--green-700)" : "var(--surface-card)",
        color: selected ? "#fff" : "var(--text-body)",
        fontFamily: "var(--font-body)",
        fontWeight: 600,
        fontSize: 14,
        cursor: onClick ? "pointer" : "default",
        transition: "all var(--duration-base) var(--ease-standard)",
      }}
    >
      {children}
    </button>
  );
}

// ---------------------------------------------------------------- Dialog ---
export function Dialog({
  open,
  onClose,
  title,
  children,
  footer,
  width = 420,
}: {
  open: boolean;
  onClose: () => void;
  title?: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
  width?: number;
}) {
  // Escape closes the dialog; the page behind it doesn't scroll while open.
  React.useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [open, onClose]);

  if (!open) return null;
  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(24,92,56,0.55)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 1000,
        fontFamily: "var(--font-body)",
        padding: 16,
      }}
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-label={title}
        style={{
          background: "var(--surface-card)",
          borderRadius: "var(--radius-xl)",
          border: "3px solid var(--outline-brand)",
          boxShadow: "var(--shadow-lg)",
          width,
          maxWidth: "100%",
          maxHeight: "85vh",
          overflowY: "auto",
          padding: "var(--space-8)",
          position: "relative",
        }}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          style={{
            position: "absolute",
            top: 16,
            right: 16,
            width: 32,
            height: 32,
            borderRadius: "50%",
            border: "2px solid var(--outline-brand)",
            background: "var(--gold-500)",
            cursor: "pointer",
            fontWeight: 700,
            fontSize: 14,
            color: "var(--brown-900)",
            lineHeight: 1,
          }}
        >
          &#10005;
        </button>
        {title && (
          <h3 style={{ font: "var(--text-title-3)", margin: "0 0 12px", paddingRight: 40, color: "var(--text-body)" }}>{title}</h3>
        )}
        <div style={{ color: "var(--text-body)", font: "var(--text-body-font)" }}>{children}</div>
        {footer && (
          <div style={{ marginTop: "var(--space-6)", display: "flex", gap: 12, justifyContent: "flex-end" }}>
            {footer}
          </div>
        )}
      </div>
    </div>
  );
}

// -------------------------------------------------------------- Checkbox ---
export function Checkbox({
  checked = false,
  onChange,
  label,
  disabled = false,
}: {
  checked?: boolean;
  onChange?: React.ChangeEventHandler<HTMLInputElement>;
  label?: React.ReactNode;
  disabled?: boolean;
}) {
  return (
    <label
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 10,
        cursor: disabled ? "not-allowed" : "pointer",
        fontFamily: "var(--font-body)",
        opacity: disabled ? 0.5 : 1,
      }}
    >
      <input type="checkbox" checked={checked} disabled={disabled} onChange={onChange} style={{ display: "none" }} />
      <span
        style={{
          width: 22,
          height: 22,
          borderRadius: "var(--radius-sm)",
          border: "2px solid var(--outline-brand)",
          background: checked ? "var(--action-primary)" : "var(--surface-card)",
          display: "inline-flex",
          alignItems: "center",
          justifyContent: "center",
          transition: "background var(--duration-fast) var(--ease-standard)",
          flexShrink: 0,
        }}
      >
        {checked && (
          <svg width="13" height="10" viewBox="0 0 13 10" fill="none">
            <path
              d="M1 5L4.5 8.5L12 1"
              stroke="var(--brown-900)"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        )}
      </span>
      {label && <span style={{ fontSize: 15, color: "var(--text-body)" }}>{label}</span>}
    </label>
  );
}

// ----------------------------------------------------------------- Radio ---
export function Radio({
  checked = false,
  onChange,
  label,
  name,
  disabled = false,
}: {
  checked?: boolean;
  onChange?: React.ChangeEventHandler<HTMLInputElement>;
  label?: React.ReactNode;
  name?: string;
  disabled?: boolean;
}) {
  return (
    <label
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 10,
        cursor: disabled ? "not-allowed" : "pointer",
        fontFamily: "var(--font-body)",
        opacity: disabled ? 0.5 : 1,
      }}
    >
      <input type="radio" name={name} checked={checked} disabled={disabled} onChange={onChange} style={{ display: "none" }} />
      <span
        style={{
          width: 22,
          height: 22,
          borderRadius: "50%",
          border: "2px solid var(--outline-brand)",
          background: "var(--surface-card)",
          display: "inline-flex",
          alignItems: "center",
          justifyContent: "center",
          flexShrink: 0,
        }}
      >
        {checked && <span style={{ width: 12, height: 12, borderRadius: "50%", background: "var(--action-secondary)" }} />}
      </span>
      {label && <span style={{ fontSize: 15, color: "var(--text-body)" }}>{label}</span>}
    </label>
  );
}

// ----------------------------------------------------------------- Input ---
export function Input({
  placeholder,
  value,
  onChange,
  type = "text",
  disabled = false,
  name,
  required,
  icon = null,
  id,
  min,
  max,
  inputMode,
  autoComplete,
}: {
  id?: string;
  min?: string | number;
  max?: string | number;
  inputMode?: React.HTMLAttributes<HTMLInputElement>["inputMode"];
  autoComplete?: string;
  placeholder?: string;
  value?: string;
  onChange?: React.ChangeEventHandler<HTMLInputElement>;
  type?: string;
  disabled?: boolean;
  name?: string;
  required?: boolean;
  icon?: React.ReactNode;
}) {
  return (
    <div style={{ position: "relative", fontFamily: "var(--font-body)" }}>
      {icon && (
        <span
          style={{
            position: "absolute",
            left: 14,
            top: "50%",
            transform: "translateY(-50%)",
            color: "var(--text-muted)",
            display: "flex",
          }}
        >
          {icon}
        </span>
      )}
      <input
        id={id}
        min={min}
        max={max}
        inputMode={inputMode}
        autoComplete={autoComplete}
        type={type}
        name={name}
        placeholder={placeholder}
        value={value}
        disabled={disabled}
        onChange={onChange}
        required={required}
        style={{
          width: "100%",
          boxSizing: "border-box",
          padding: icon ? "12px 16px 12px 42px" : "12px 16px",
          borderRadius: "var(--radius-md)",
          border: "2px solid var(--border-subtle)",
          fontSize: 15,
          fontFamily: "var(--font-body)",
          color: "var(--text-body)",
          background: disabled ? "var(--cream-100)" : "var(--surface-card)",
          outline: "none",
          transition: "border-color var(--duration-base) var(--ease-standard), box-shadow var(--duration-base) var(--ease-standard)",
        }}
        onFocus={(e) => {
          e.currentTarget.style.borderColor = "var(--focus-ring)";
          e.currentTarget.style.boxShadow = "0 0 0 3px rgba(63,157,183,0.2)";
        }}
        onBlur={(e) => {
          e.currentTarget.style.borderColor = "var(--border-subtle)";
          e.currentTarget.style.boxShadow = "none";
        }}
      />
    </div>
  );
}

export function TextArea({
  placeholder,
  value,
  onChange,
  name,
  rows = 4,
}: {
  placeholder?: string;
  value?: string;
  onChange?: React.ChangeEventHandler<HTMLTextAreaElement>;
  name?: string;
  rows?: number;
}) {
  return (
    <textarea
      name={name}
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      rows={rows}
      style={{
        width: "100%",
        boxSizing: "border-box",
        padding: "12px 16px",
        borderRadius: "var(--radius-md)",
        border: "2px solid var(--border-subtle)",
        fontSize: 15,
        fontFamily: "var(--font-body)",
        color: "var(--text-body)",
        background: "var(--surface-card)",
        outline: "none",
        resize: "vertical",
      }}
      onFocus={(e) => {
        e.currentTarget.style.borderColor = "var(--focus-ring)";
      }}
      onBlur={(e) => {
        e.currentTarget.style.borderColor = "var(--border-subtle)";
      }}
    />
  );
}
