import type { InvoiceData } from '../types/invoice'

export const defaultInvoice: InvoiceData = {
  businessName: 'Fragrance and hair',
  brandSubtitle: 'by DeJohnson',
  accountNumber: '5177302244',
  accountName: 'Fragrance and hair by DeJohnson',
  bankName: 'Moniepoint MFB',
  invoiceDate: '2025-12-29',
  administratorName: 'Administrator',
  contact: '08064957806',
  website: 'Fragranceandhair.com',
  email: 'columbau...@gmail.com',
  paymentNote: 'Please note that full payment validates order',
  secondNote: 'No refund policy applies after payment',
  currencySymbol: '₦',
  items: [
    { id: crypto.randomUUID(), description: '', quantity: 1, price: 0 },
    { id: crypto.randomUUID(), description: '', quantity: 1, price: 0 },
    { id: crypto.randomUUID(), description: '', quantity: 1, price: 0 },
  ],
}
