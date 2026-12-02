export type InvoiceTheme = 'slate' | 'navy' | 'emerald' | 'rose'

export type InvoiceStatus = 'draft' | 'sent' | 'paid' | 'overdue'

export type InvoiceItem = {
  id: string
  description: string
  quantity: number
  price: number
}

export type InvoiceData = {
  invoiceNumber: string
  issueDate: string
  dueDate: string
  businessName: string
  brandSubtitle: string
  accountNumber: string
  accountName: string
  bankName: string
  administratorName: string
  contact: string
  website: string
  email: string
  customerName: string
  customerEmail: string
  customerAddress: string
  paymentNote: string
  secondNote: string
  currencySymbol: string
  logoDataUrl: string | null
  theme: InvoiceTheme
  items: InvoiceItem[]
}

export type SavedInvoice = {
  id: string
  invoice: InvoiceData
  status: InvoiceStatus
  total: number
  savedAt: string
  updatedAt: string
}
