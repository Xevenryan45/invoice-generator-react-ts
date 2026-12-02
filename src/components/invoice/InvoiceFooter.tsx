import type { InvoiceData } from '../../types/invoice'
import { formatMoney } from '../../utils/currency'

type Props = {
  invoice: InvoiceData
  total: number
}

export default function InvoiceFooter({ invoice, total }: Props) {
  return (
    <>
      <section className="invoice-notes-total">
        <div className="invoice-notes">
          <p>{invoice.paymentNote}</p>
          <p>{invoice.secondNote}</p>
        </div>

        <div className="invoice-total">
          <div className="total-rule" />
          <p>
            <span>TOTAL:</span>
            <strong>{formatMoney(total, invoice.currencySymbol)}</strong>
          </p>
          <div className="total-rule" />
        </div>
      </section>

      <section className="signature-section">
        <div className="signature-block">
          <div className="signature-line" />
          <span>{invoice.administratorName}</span>
        </div>

        <strong className="thank-you">THANK YOU!</strong>
      </section>

      <footer className="invoice-footer">
        <div className="footer-rule" />

        <div className="footer-top">
          <span>Contact: {invoice.contact}</span>
          <span>Site: {invoice.website}</span>
        </div>

        <div className="footer-email">
          <span>Email: {invoice.email}</span>
        </div>
      </footer>
    </>
  )
}
