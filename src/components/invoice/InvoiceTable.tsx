import type { InvoiceData } from '../../types/invoice'
import { formatMoney } from '../../utils/currency'

type Props = { invoice: InvoiceData }

export default function InvoiceTable({ invoice }: Props) {
  return (
    <section className="invoice-table-wrap">
      <div className="invoice-table-head">
        <span>DESCRIPTION</span><span>QTY</span><span>UNIT PRICE</span><span>AMOUNT</span>
      </div>
      <div className="invoice-table-body">
        {invoice.items.map((item) => (
          <div className="invoice-table-row" key={item.id}>
            <div className="invoice-description">{item.description || '—'}</div>
            <div>{item.quantity}</div>
            <div>{formatMoney(item.price, invoice.currencySymbol)}</div>
            <div>{formatMoney(item.quantity * item.price, invoice.currencySymbol)}</div>
          </div>
        ))}
      </div>
    </section>
  )
}
