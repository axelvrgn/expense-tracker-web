export function parseAmountInput(value) {
  if (!value) return null;
  const parsed = parseFloat(String(value).replace(",", "."));
  return !isNaN(parsed) && parsed > 0 ? parsed : null;
}
