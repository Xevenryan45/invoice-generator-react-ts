import logo from '../../assets/logo.png'
import type { InvoiceData } from '../../types/invoice'

type Props = {
  invoice: InvoiceData
}

export default function InvoiceHeader({ invoice }: Props) {
  return (
    <>
      <header className="invoice-header">
        <div className="brand-lockup">
          <img src={logo} alt="" className="brand-logo" />
          <div>
            <strong>{invoice.businessName}</strong>
            <span>{invoice.brandSubtitle}</span>
          </div>
        </div>

        <h2>INVOICE</h2>
      </header>

      <div className="invoice-rule" />
    </>
  )
}
