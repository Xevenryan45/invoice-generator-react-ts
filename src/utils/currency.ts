export function formatMoney(value: number, symbol = '₦') {
  const safeValue = Number.isFinite(value) ? value : 0
  return `${symbol}${new Intl.NumberFormat('en-NG', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(safeValue)}`
}
