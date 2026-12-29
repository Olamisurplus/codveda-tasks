import { memo } from "react";

import { CATEGORIES } from "../data/products.js";
import { SectionHeading, Panel } from "./SectionKit.jsx";

/**
 * Pick black-ish or white ink for a swatch by contrast ratio.
 * The palette's brand green cannot carry white text at AA for 15px, so the chip
 * label ink is derived from the background instead of being hard-coded.
 */
function relativeLuminance(hex) {
  const value = hex.replace("#", "");
  const channels = [0, 2, 4].map((offset) => {
    const channel = parseInt(value.slice(offset, offset + 2), 16) / 255;
    return channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * channels[0] + 0.7152 * channels[1] + 0.0722 * channels[2];
}

function contrastRatio(a, b) {
  const [light, dark] = [relativeLuminance(a), relativeLuminance(b)].sort((x, y) => y - x);
  return (light + 0.05) / (dark + 0.05);
}

const INKS = ["#FFFFFF", "#0F172A"];

/**
 * Keep the ink the palette was designed with when it clears AA (4.5:1) at 15px;
 * otherwise fall back to whichever of white / near-black wins on that fill.
 * The brand green cannot carry white text at AA, so it lands on dark ink.
 */
export function pickInk(background, designedInk = "#FFFFFF") {
  if (contrastRatio(background, designedInk) >= 4.5) return designedInk;
  return INKS.reduce((best, ink) =>
    contrastRatio(background, ink) > contrastRatio(background, best) ? ink : best
  );
}

function TokensSection() {
  return (
    <>
    <SectionHeading
      id="tokens"
      eyebrow="Foundation"
      title="Brand design system"
      description="The palette, type scale, spacing, radii and elevation that every component reads from. All 90+ values are CSS custom properties in tokens.css."
    />

    <Panel title="Palette">
      <ul className="demo-swatches">
        {[
          ["Primary", "#172554", "var(--sg-primary)", "#fff"],
          ["Secondary", "#2563EB", "var(--sg-secondary)", "#fff"],
          ["Accent", "#F59E0B", "var(--sg-accent)", "#172554"],
          ["Background", "#F8FAFC", "var(--sg-bg)", "#0F172A"],
          ["White", "#FFFFFF", "var(--sg-white)", "#0F172A"],
          ["Text", "#0F172A", "var(--sg-text)", "#fff"],
          ["Muted", "#64748B", "var(--sg-muted)", "#fff"],
          ["Success", "#16A34A", "var(--sg-success)", "#fff"],
          ["Danger", "#DC2626", "var(--sg-danger)", "#fff"],
        ].map(([name, hex, token, ink]) => (
          <li key={name} className="demo-swatch">
            <span className="demo-swatch__chip" style={{ background: hex, color: pickInk(hex, ink) }} aria-hidden="true">
              Aa
            </span>
            <div>
              <p className="demo-swatch__name">{name}</p>
              <p className="demo-swatch__hex">{hex}</p>
              <code className="demo-swatch__token">{token}</code>
            </div>
          </li>
        ))}
      </ul>
      <p className="demo-panel__note demo-panel__note--mt">
        Muted copy at 15px and below uses <code>--sg-muted-strong</code> (#475569) for 7:1 contrast;
        filled success and danger buttons use their darker <code>-strong</code> variants. The chip label
        picks white or navy ink by contrast ratio, so <code>--sg-success</code> reads as navy instead of
        failing AA white-on-green at 3.3:1.
      </p>
    </Panel>

    <div className="demo-grid demo-grid--2">
      <Panel title="Type scale" note="Manrope for display, Inter for UI copy, JetBrains Mono for code.">
        <div className="demo-type">
          <p className="demo-type__xl">Manrope 48 / Display</p>
          <p className="demo-type__lg">Manrope 38 / Page title</p>
          <p className="demo-type__md">Manrope 24 / Section</p>
          <p className="demo-type__sm">Manrope 17 / Card title</p>
          <p className="demo-type__body">Inter 15 / Body — the reading size across the library.</p>
          <p className="demo-type__tiny">Inter 12 / Meta, timestamps, captions</p>
        </div>
      </Panel>

      <Panel title="Radius & elevation">
        <div className="demo-tiles">
          {[
            ["xs 8", "var(--sg-radius-xs)"],
            ["sm 10", "var(--sg-radius-sm)"],
            ["md 14", "var(--sg-radius-md)"],
            ["lg 20", "var(--sg-radius-lg)"],
            ["pill", "var(--sg-radius-pill)"],
          ].map(([label, radius]) => (
            <div key={label} className="demo-tile" style={{ borderRadius: radius }}>
              <span>{label}</span>
            </div>
          ))}
        </div>
        <div className="demo-shadows">
          {["xs", "sm", "md", "lg"].map((shadow) => (
            <div key={shadow} className="demo-shadow" style={{ boxShadow: `var(--sg-shadow-${shadow})` }}>
              shadow-{shadow}
            </div>
          ))}
        </div>
      </Panel>
    </div>

    <Panel title="Categories in use" note="The demo data behind the cards, filters and breadcrumbs.">
      <ul className="demo-categories">
        {CATEGORIES.map((category) => (
          <li key={category.id}>
            <span>{category.label}</span>
            <span className="demo-categories__count">{category.count}</span>
          </li>
        ))}
      </ul>
    </Panel>
    </>
  );
}

export default memo(TokensSection);
