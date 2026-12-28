import "../styles/tokens.css";
import "./Tokens.css";

const COLOURS = [
  { name: "Navy", token: "--dn-navy", hex: "#101B35", use: "Headings, dark bars" },
  { name: "Blue", token: "--dn-blue", hex: "#3563E9", use: "Primary actions, links" },
  { name: "Blue 2", token: "--dn-blue-secondary", hex: "#6287F5", use: "Gradients, hovers" },
  { name: "Background", token: "--dn-bg", hex: "#F7F8FC", use: "Page background" },
  { name: "White", token: "--dn-white", hex: "#FFFFFF", use: "Surfaces" },
  { name: "Text", token: "--dn-text", hex: "#1C2740", use: "Body copy" },
  { name: "Muted", token: "--dn-muted", hex: "#75819A", use: "Meta copy, 15px+" },
  { name: "Success", token: "--dn-success", hex: "#16A36A", use: "Positive states" },
  { name: "Warning", token: "--dn-warning", hex: "#E9A23B", use: "Caution states" },
  { name: "Danger", token: "--dn-danger", hex: "#DC4C4C", use: "Errors, destructive" },
];

const TYPE = [
  { token: "--dn-text-4xl", size: "38px", sample: "Display" },
  { token: "--dn-text-3xl", size: "30px", sample: "Heading 1" },
  { token: "--dn-text-2xl", size: "24px", sample: "Heading 2" },
  { token: "--dn-text-xl", size: "20px", sample: "Heading 3" },
  { token: "--dn-text-lg", size: "17px", sample: "Lead paragraph" },
  { token: "--dn-text-md", size: "15px", sample: "Body copy" },
  { token: "--dn-text-sm", size: "13px", sample: "Labels and meta" },
  { token: "--dn-text-xs", size: "12px", sample: "Captions" },
];

const SPACE = [1, 2, 3, 4, 5, 6, 7, 8];
const RADII = ["xs", "sm", "md", "lg", "xl", "pill"];
const SHADOWS = ["xs", "sm", "md", "lg"];

export default function Tokens() {
  return (
    <div className="tok">
      <header className="tok__intro">
        <p className="tok__eyebrow">Foundation</p>
        <h1 className="tok__title">Design tokens</h1>
        <p className="tok__lede">
          Every value the library uses lives in <code>src/styles/tokens.css</code> as a CSS custom
          property. Override a token on <code>:root</code> — or scope a new theme with a
          <code> data-dn-theme</code> attribute — and every component follows.
        </p>
      </header>

      <section className="tok__section">
        <h2 className="tok__h2">Colour</h2>
        <div className="tok__swatches">
          {COLOURS.map((colour) => (
            <div className="tok__swatch" key={colour.token}>
              <span className="tok__chip" style={{ background: colour.hex }} aria-hidden="true" />
              <div>
                <p className="tok__name">{colour.name}</p>
                <p className="tok__meta">{colour.hex}</p>
                <code className="tok__code">{colour.token}</code>
                <p className="tok__use">{colour.use}</p>
              </div>
            </div>
          ))}
        </div>
        <p className="tok__note">
          <strong>Contrast:</strong> muted <code>#75819A</code> is ~3.7:1 on the tinted background, so it is
          used for 15px-and-up copy or on white. Small copy on the background uses <code>#5b6780</code>
          (5.1:1) instead. Body text (<code>--dn-text</code>) is 13.1:1.
        </p>
      </section>

      <section className="tok__section">
        <h2 className="tok__h2">Type</h2>
        <p className="tok__lede">Inter for interface copy, JetBrains Mono for code and tokens.</p>
        <ul className="tok__list">
          {TYPE.map((type) => (
            <li className="tok__typeRow" key={type.token}>
              <span className="tok__typeSample" style={{ fontSize: type.size }}>
                {type.sample}
              </span>
              <span className="tok__typeMeta">
                <code>{type.token}</code> · {type.size}
              </span>
            </li>
          ))}
        </ul>
      </section>

      <section className="tok__section">
        <h2 className="tok__h2">Space</h2>
        <ul className="tok__space">
          {SPACE.map((step) => (
            <li key={step}>
              <span className="tok__spaceBar" style={{ width: `var(--dn-space-${step})` }} aria-hidden="true" />
              <span className="tok__typeMeta">
                <code>--dn-space-{step}</code>
              </span>
            </li>
          ))}
        </ul>
      </section>

      <section className="tok__section">
        <h2 className="tok__h2">Radius</h2>
        <div className="tok__radii">
          {RADII.map((radius) => (
            <div className="tok__radius" key={radius}>
              <span
                className="tok__radiusBox"
                style={{ borderRadius: `var(--dn-radius-${radius})` }}
                aria-hidden="true"
              />
              <code>--dn-radius-{radius}</code>
            </div>
          ))}
        </div>
      </section>

      <section className="tok__section">
        <h2 className="tok__h2">Elevation</h2>
        <div className="tok__radii">
          {SHADOWS.map((shadow) => (
            <div className="tok__radius" key={shadow}>
              <span className="tok__shadowBox" style={{ boxShadow: `var(--dn-shadow-${shadow})` }} aria-hidden="true" />
              <code>--dn-shadow-{shadow}</code>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
