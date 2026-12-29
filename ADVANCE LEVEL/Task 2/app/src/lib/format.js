/** Price + number formatting helpers shared by ProductPrice, CartSummary, etc. */

const DEFAULT_LOCALE = "en-US";

export function formatPrice(amount, currency = "USD", locale = DEFAULT_LOCALE) {
  const value = Number(amount);
  if (!Number.isFinite(value)) return "";
  try {
    return new Intl.NumberFormat(locale, {
      style: "currency",
      currency,
      minimumFractionDigits: value % 1 === 0 ? 0 : 2,
      maximumFractionDigits: 2,
    }).format(value);
  } catch {
    return `${currency} ${value.toFixed(2)}`;
  }
}

export function formatNumber(value, locale = DEFAULT_LOCALE) {
  const number = Number(value);
  if (!Number.isFinite(number)) return "";
  return new Intl.NumberFormat(locale).format(number);
}

export function formatCount(count, singular, plural = `${singular}s`) {
  return `${formatNumber(count)} ${count === 1 ? singular : plural}`;
}

/** Percentage saved, rounded down so a discount is never overstated. */
export function discountPercent(price, compareAtPrice) {
  const now = Number(price);
  const before = Number(compareAtPrice);
  if (!Number.isFinite(now) || !Number.isFinite(before) || before <= now) return 0;
  return Math.floor(((before - now) / before) * 100);
}
