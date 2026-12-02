export type InvoiceItem = {
  id: string
  description: string
  quantity: number
  price: number
}

export type InvoiceData = {
  businessName: string
  brandSubtitle: string
  accountNumber: string
  accountName: string
  bankName: string
  invoiceDate: string
  administratorName: string
  contact: string
  website: string
  email: string
  paymentNote: string
  secondNote: string
  currencySymbol: string
  items: InvoiceItem[]
}
