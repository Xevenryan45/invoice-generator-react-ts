import type { InvoiceData } from '../types/invoice'
import { addDays, toLocalDateString } from '../utils/date'
import { createId } from '../utils/id'

export function createDefaultInvoice(invoiceNumber: string): InvoiceData {
  const issueDate = toLocalDateString(new Date())

  return {
    invoiceNumber,
    issueDate,
    dueDate: addDays(issueDate, 7),
    businessName: 'Fragrance and hair',
    brandSubtitle: 'by DeJohnson',
    accountNumber: '5177302244',
    accountName: 'Fragrance and hair by DeJohnson',
    bankName: 'Moniepoint MFB',
    administratorName: 'Administrator',
    contact: '08064957806',
    website: 'Fragranceandhair.com',
    email: 'columbau...@gmail.com',
    customerName: '',
    customerEmail: '',
    customerAddress: '',
    paymentNote: 'Please note that full payment validates order',
    secondNote: 'No refund policy applies after payment',
    currencySymbol: '₦',
    logoDataUrl: null,
    theme: 'slate',
    items: [
      { id: createId(), description: '', quantity: 1, price: 0 },
    ],
  }
}
