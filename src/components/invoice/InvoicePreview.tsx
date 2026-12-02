import type { InvoiceData } from '../../types/invoice'
import AccountDetails from './AccountDetails'
import InvoiceFooter from './InvoiceFooter'
import InvoiceHeader from './InvoiceHeader'
import InvoiceTable from './InvoiceTable'

type Props = { invoice: InvoiceData; total: number }

export default function InvoicePreview({ invoice, total }: Props) {
  return (
    <main className="preview-panel">
      <div className="preview-toolbar">
        <div><span className="live-dot" /> Live preview</div>
        <small>Changes appear here instantly</small>
      </div>
      <article className={`invoice-paper theme-${invoice.theme}`} id="invoice-document">
        <InvoiceHeader invoice={invoice} />
        <div className="invoice-paper-divider" />
        <AccountDetails invoice={invoice} />
        <section className="bill-to-section">
          <div>
            <span className="bill-to-label">BILL TO</span>
            <strong>{invoice.customerName || 'Customer name'}</strong>
            {invoice.customerEmail && <span>{invoice.customerEmail}</span>}
            {invoice.customerAddress && <span className="customer-address">{invoice.customerAddress}</span>}
          </div>
          <div className="invoice-stamp">INVOICE<br /><strong>{invoice.invoiceNumber}</strong></div>
        </section>
        <InvoiceTable invoice={invoice} />
        <InvoiceFooter invoice={invoice} total={total} />
      </article>
    </main>
  )
}
