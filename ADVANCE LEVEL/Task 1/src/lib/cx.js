/** Tiny className joiner — no dependency needed. */
export default function cx(...parts) {
  return parts.filter(Boolean).join(" ");
}
