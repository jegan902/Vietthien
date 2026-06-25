/**
 * Format a number with thousand separators (Vietnamese style: dot-separated).
 * Example: 241000 → "241.000"
 */
export function formatPrice(value: number | string | null | undefined): string {
  if (value === null || value === undefined || value === "") return "";
  const num = typeof value === "string" ? parseFloat(value) : value;
  if (isNaN(num)) return "";
  return num.toLocaleString("vi-VN");
}

/**
 * Format price with currency.
 * Example: 241000 → "241.000 VND"
 */
export function formatPriceVND(value: number | string | null | undefined): string {
  const formatted = formatPrice(value);
  if (!formatted) return "";
  return `${formatted} VND`;
}
