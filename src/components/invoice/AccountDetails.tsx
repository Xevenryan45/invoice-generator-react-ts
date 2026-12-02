import type { InvoiceData } from '../../types/invoice'
import { formatDate } from '../../utils/date'

type Props = { invoice: InvoiceData }

export default function AccountDetails({ invoice }: Props) {
  return (
    <section className="invoice-meta-grid">
      <div className="meta-card">
        <h3>PAYMENT DETAILS</h3>
        <p><span>Account number</span><strong>{invoice.accountNumber || '—'}</strong></p>
        <p><span>Account name</span><strong>{invoice.accountName || '—'}</strong></p>
        <p><span>Bank</span><strong>{invoice.bankName || '—'}</strong></p>
      </div>
      <div className="meta-card meta-dates">
        <h3>INVOICE INFORMATION</h3>
        <p><span>Invoice date</span><strong>{formatDate(invoice.issueDate)}</strong></p>
        <p><span>Due date</span><strong>{formatDate(invoice.dueDate)}</strong></p>
      </div>
    </section>
  )
}
