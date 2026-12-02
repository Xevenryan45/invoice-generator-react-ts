import type { SavedInvoice } from '../types/invoice'

const SAVED_INVOICES_KEY = 'invoice-studio:saved-invoices:v1'
const DRAFT_KEY = 'invoice-studio:current-draft:v1'

export type DraftState = {
  invoice: import('../types/invoice').InvoiceData
  editingSavedId: string | null
}

export function readSavedInvoices(): SavedInvoice[] {
  try {
    const raw = localStorage.getItem(SAVED_INVOICES_KEY)
    if (!raw) return []
    const parsed: unknown = JSON.parse(raw)
    return Array.isArray(parsed) ? (parsed as SavedInvoice[]) : []
  } catch {
    return []
  }
}

export function writeSavedInvoices(invoices: SavedInvoice[]) {
  localStorage.setItem(SAVED_INVOICES_KEY, JSON.stringify(invoices))
}

export function readDraft(): DraftState | null {
  try {
    const raw = localStorage.getItem(DRAFT_KEY)
    if (!raw) return null
    return JSON.parse(raw) as DraftState
  } catch {
    return null
  }
}

export function writeDraft(draft: DraftState) {
  localStorage.setItem(DRAFT_KEY, JSON.stringify(draft))
}

export function getNextInvoiceNumber() {
  const year = new Date().getFullYear()
  const key = `invoice-studio:sequence:${year}`
  const storedSequence = Number(localStorage.getItem(key) || 0)
  const savedSequence = readSavedInvoices().reduce((highest, saved) => {
    const match = saved.invoice.invoiceNumber.match(new RegExp(`^INV-${year}-(\\d+)$`))
    return match ? Math.max(highest, Number(match[1])) : highest
  }, 0)
  const nextSequence = Math.max(storedSequence, savedSequence) + 1

  localStorage.setItem(key, String(nextSequence))
  return `INV-${year}-${String(nextSequence).padStart(4, '0')}`
}
