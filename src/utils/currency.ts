export function formatMoney(value: number, symbol = '₦') {
  return `${symbol}${new Intl.NumberFormat('en-NG', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(Number.isFinite(value) ? value : 0)}`
}
