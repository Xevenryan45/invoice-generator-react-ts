import type { SavedInvoice } from '../types/invoice'

export function downloadBackup(invoices: SavedInvoice[]) {
  const payload = {
    app: 'Invoice Studio',
    version: 1,
    exportedAt: new Date().toISOString(),
    invoices,
  }
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' })
  const url = URL.createObjectURL(blob)
  const anchor = document.createElement('a')
  anchor.href = url
  anchor.download = `invoice-studio-backup-${new Date().toISOString().slice(0, 10)}.json`
  anchor.click()
  URL.revokeObjectURL(url)
}

export async function readBackup(file: File): Promise<SavedInvoice[]> {
  const parsed: unknown = JSON.parse(await file.text())
  if (!parsed || typeof parsed !== 'object' || !('invoices' in parsed)) {
    throw new Error('This file is not an Invoice Studio backup.')
  }

  const invoices = (parsed as { invoices?: unknown }).invoices
  if (!Array.isArray(invoices)) throw new Error('The backup does not contain an invoice list.')

  const validInvoices = invoices.filter((item): item is SavedInvoice => {
    if (!item || typeof item !== 'object') return false
    const candidate = item as Record<string, unknown>
    const invoice = candidate.invoice
    if (!invoice || typeof invoice !== 'object') return false
    const invoiceRecord = invoice as Record<string, unknown>
    return typeof candidate.id === 'string'
      && typeof invoiceRecord.invoiceNumber === 'string'
      && Array.isArray(invoiceRecord.items)
      && ['draft', 'sent', 'paid', 'overdue'].includes(String(candidate.status))
  })

  if (validInvoices.length !== invoices.length) {
    throw new Error('Some records in this backup are invalid. No invoices were imported.')
  }

  return validInvoices
}
