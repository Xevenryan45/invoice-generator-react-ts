import type { InvoiceData } from '../../types/invoice'
import { formatMoney } from '../../utils/currency'

type Props = { invoice: InvoiceData; total: number }

export default function InvoiceFooter({ invoice, total }: Props) {
  return (
    <>
      <section className="invoice-bottom-grid">
        <div className="invoice-notes">
          <h3>NOTES</h3>
          {invoice.paymentNote && <p>{invoice.paymentNote}</p>}
          {invoice.secondNote && <p>{invoice.secondNote}</p>}
        </div>
        <div className="invoice-total-card">
          <span>TOTAL DUE</span>
          <strong>{formatMoney(total, invoice.currencySymbol)}</strong>
        </div>
      </section>
      <section className="invoice-signoff">
        <div className="signature-block">
          <div className="signature-line" />
          <span>{invoice.administratorName || 'Authorized signature'}</span>
        </div>
        <strong>THANK YOU!</strong>
      </section>
      <footer className="invoice-footer">
        <div className="invoice-footer-line" />
        <div className="invoice-footer-row">
          {invoice.contact && <span>{invoice.contact}</span>}
          {invoice.website && <span>{invoice.website}</span>}
          {invoice.email && <span>{invoice.email}</span>}
        </div>
      </footer>
    </>
  )
}
