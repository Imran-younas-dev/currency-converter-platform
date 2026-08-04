export function formatAmount(value: number, maximumFractionDigits = 4): string {
  return new Intl.NumberFormat(undefined, {
    minimumFractionDigits: 0,
    maximumFractionDigits,
  }).format(value);
}

export function formatExchangeRate(value: number): string {
  return new Intl.NumberFormat(undefined, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 5,
  }).format(value);
}

export function formatCurrencyLabel(code: string, name: string): string {
  return `${code} — ${name}`;
}
