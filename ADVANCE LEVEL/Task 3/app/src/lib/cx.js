/** Tiny className joiner — no runtime dependency. */
export default function cx(...parts) {
  return parts.filter(Boolean).join(" ");
}
