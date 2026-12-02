import fallbackLogo from '../../assets/logo.png'
import type { InvoiceData } from '../../types/invoice'

type Props = { invoice: InvoiceData }

export default function InvoiceHeader({ invoice }: Props) {
  return (
    <header className="invoice-header">
      <div className="invoice-brand">
        <img src={invoice.logoDataUrl || fallbackLogo} alt="" className="invoice-logo" />
        <div className="invoice-brand-copy">
          <strong>{invoice.businessName || 'Your business name'}</strong>
          {invoice.brandSubtitle && <span>{invoice.brandSubtitle}</span>}
        </div>
      </div>
      <div className="invoice-heading-copy">
        <span className="invoice-kicker">DOCUMENT</span>
        <h2>INVOICE</h2>
        <p>{invoice.invoiceNumber}</p>
      </div>
    </header>
  )
}
