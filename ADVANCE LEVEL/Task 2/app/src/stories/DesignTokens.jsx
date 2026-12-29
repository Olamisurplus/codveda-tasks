const PALETTE = [
  { name: "Primary", token: "--sg-primary", hex: "#172554", note: "Headers, primary buttons, footer" },
  { name: "Secondary", token: "--sg-secondary", hex: "#2563EB", note: "Links, focus ring, info" },
  { name: "Accent", token: "--sg-accent", hex: "#F59E0B", note: "Sale badges, highlights" },
  { name: "Background", token: "--sg-bg", hex: "#F8FAFC", note: "Page canvas" },
  { name: "White", token: "--sg-white", hex: "#FFFFFF", note: "Cards, surfaces" },
  { name: "Text", token: "--sg-text", hex: "#0F172A", note: "Body copy" },
  { name: "Muted", token: "--sg-muted", hex: "#64748B", note: "Secondary copy ≥18px" },
  { name: "Muted strong", token: "--sg-muted-strong", hex: "#475569", note: "Small muted copy" },
  { name: "Success", token: "--sg-success", hex: "#16A34A", note: "In stock, delivered" },
  { name: "Danger", token: "--sg-danger", hex: "#DC2626", note: "Errors, out of stock" },
  { name: "Success strong", token: "--sg-success-strong", hex: "#15803D", note: "Filled success, AA with white" },
  { name: "Danger strong", token: "--sg-danger-strong", hex: "#B91C1C", note: "Filled danger, AA with white" },
];

const TINTS = [
  { name: "Primary soft", token: "--sg-primary-soft" },
  { name: "Secondary soft", token: "--sg-secondary-soft" },
  { name: "Accent soft", token: "--sg-accent-soft" },
  { name: "Success soft", token: "--sg-success-soft" },
  { name: "Danger soft", token: "--sg-danger-soft" },
  { name: "Neutral soft", token: "--sg-neutral-soft" },
];

const TYPE = [
  { token: "--sg-text-5xl", sample: "Display", css: "3rem" },
  { token: "--sg-text-4xl", sample: "Headline", css: "2.25rem" },
  { token: "--sg-text-3xl", sample: "Section title", css: "1.75rem" },
  { token: "--sg-text-2xl", sample: "Card title", css: "1.375rem" },
  { token: "--sg-text-xl", sample: "Lead paragraph", css: "1.125rem" },
  { token: "--sg-text-md", sample: "Body copy on a product page", css: "0.9375rem" },
  { token: "--sg-text-sm", sample: "Labels and metadata", css: "0.8125rem" },
  { token: "--sg-text-xs", sample: "Helper text", css: "0.75rem" },
];

const SPACING = [1, 2, 3, 4, 5, 6, 7, 8];
const RADII = ["--sg-radius-xs", "--sg-radius-sm", "--sg-radius-md", "--sg-radius-lg", "--sg-radius-xl", "--sg-radius-pill"];
const SHADOWS = ["--sg-shadow-xs", "--sg-shadow-sm", "--sg-shadow-md", "--sg-shadow-lg"];

const text = { fontFamily: "var(--sg-font)", color: "var(--sg-text)" };
const small = { ...text, fontSize: 12, color: "var(--sg-muted-strong)" };
const mono = { fontFamily: "var(--sg-font-mono)", fontSize: 11, color: "var(--sg-muted-strong)" };
const section = { display: "grid", gap: 14, marginBottom: 38 };

export default function DesignTokens() {
  return (
    <div style={{ ...text, maxWidth: 980 }}>
      <h2 style={{ fontFamily: "var(--sg-font-display)", fontSize: 26, margin: "0 0 6px" }}>Design tokens</h2>
      <p style={{ ...small, margin: "0 0 28px", maxWidth: 640 }}>
        Every value below is a CSS custom property in <code>src/styles/tokens.css</code>. Override them on{" "}
        <code>:root</code> to re-skin the whole library without touching a component.
      </p>

      <section style={section}>
        <h3 style={{ fontFamily: "var(--sg-font-display)", fontSize: 17, margin: 0 }}>Colour</h3>
        <div style={{ display: "grid", gap: 12, gridTemplateColumns: "repeat(auto-fill, minmax(170px, 1fr))" }}>
          {PALETTE.map((entry) => (
            <div key={entry.token} style={{ border: "1px solid var(--sg-line)", borderRadius: 12, overflow: "hidden", background: "var(--sg-white)" }}>
              <div style={{ height: 62, background: `var(${entry.token})`, borderBottom: "1px solid var(--sg-line)" }} />
              <div style={{ padding: "10px 12px", display: "grid", gap: 2 }}>
                <span style={{ fontSize: 13, fontWeight: 600 }}>{entry.name}</span>
                <span style={mono}>{entry.hex}</span>
                <span style={{ ...small, fontSize: 11 }}>{entry.note}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section style={section}>
        <h3 style={{ fontFamily: "var(--sg-font-display)", fontSize: 17, margin: 0 }}>Tints</h3>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
          {TINTS.map((entry) => (
            <div key={entry.token} style={{ display: "grid", gap: 6, width: 130 }}>
              <div style={{ height: 40, borderRadius: 10, background: `var(${entry.token})`, border: "1px solid var(--sg-line)" }} />
              <span style={small}>{entry.name}</span>
              <span style={mono}>{entry.token}</span>
            </div>
          ))}
        </div>
      </section>

      <section style={section}>
        <h3 style={{ fontFamily: "var(--sg-font-display)", fontSize: 17, margin: 0 }}>Type scale</h3>
        <div style={{ display: "grid", gap: 10 }}>
          {TYPE.map((entry) => (
            <div key={entry.token} style={{ display: "flex", alignItems: "baseline", gap: 16, borderBottom: "1px dashed var(--sg-line)", paddingBottom: 8 }}>
              <span style={{ fontFamily: `var(${entry.token.includes("5xl") || entry.token.includes("4xl") ? "--sg-font-display" : "--sg-font"})`, fontSize: `var(${entry.token})`, lineHeight: 1.2 }}>
                {entry.sample}
              </span>
              <span style={{ ...mono, marginLeft: "auto" }}>
                {entry.token} · {entry.css}
              </span>
            </div>
          ))}
        </div>
      </section>

      <section style={section}>
        <h3 style={{ fontFamily: "var(--sg-font-display)", fontSize: 17, margin: 0 }}>Spacing</h3>
        <div style={{ display: "grid", gap: 8 }}>
          {SPACING.map((step) => (
            <div key={step} style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <span style={{ ...mono, width: 92 }}>--sg-space-{step}</span>
              <span style={{ height: 12, width: `var(--sg-space-${step})`, background: "var(--sg-secondary)", borderRadius: 3 }} />
            </div>
          ))}
        </div>
      </section>

      <section style={section}>
        <h3 style={{ fontFamily: "var(--sg-font-display)", fontSize: 17, margin: 0 }}>Radius & elevation</h3>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 14 }}>
          {RADII.map((token) => (
            <div key={token} style={{ display: "grid", gap: 6, width: 120 }}>
              <div style={{ height: 56, background: "var(--sg-surface-sunken)", border: "1px solid var(--sg-line)", borderRadius: `var(${token})` }} />
              <span style={mono}>{token}</span>
            </div>
          ))}
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 16, marginTop: 8 }}>
          {SHADOWS.map((token) => (
            <div key={token} style={{ display: "grid", gap: 6 }}>
              <div style={{ width: 120, height: 56, background: "var(--sg-white)", borderRadius: 12, boxShadow: `var(${token})` }} />
              <span style={mono}>{token}</span>
            </div>
          ))}
        </div>
      </section>

      <section style={{ ...section, marginBottom: 0 }}>
        <h3 style={{ fontFamily: "var(--sg-font-display)", fontSize: 17, margin: 0 }}>Controls</h3>
        <div style={{ display: "flex", flexWrap: "wrap", alignItems: "flex-end", gap: 16 }}>
          {[
            { label: "--sg-control-height-sm", height: "var(--sg-control-height-sm)" },
            { label: "--sg-control-height-md", height: "var(--sg-control-height-md)" },
            { label: "--sg-control-height-lg", height: "var(--sg-control-height-lg)" },
          ].map((entry) => (
            <div key={entry.label} style={{ display: "grid", gap: 6 }}>
              <div style={{ width: 96, height: entry.height, border: "1px solid var(--sg-line-strong)", borderRadius: 10, background: "var(--sg-white)" }} />
              <span style={mono}>{entry.label}</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
