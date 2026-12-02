import type { InvoiceData } from '../../types/invoice'
import { formatMoney } from '../../utils/currency'

type Props = {
  invoice: InvoiceData
}

export default function InvoiceTable({ invoice }: Props) {
  return (
    <section className="invoice-table-wrap">
      <div className="invoice-table-head">
        <span>ITEM</span>
        <span>QTY</span>
        <span>PRICE</span>
        <span>TOTAL</span>
      </div>

      <div className="invoice-table">
        {invoice.items.map((item) => (
          <div className="invoice-row" key={item.id}>
            <div>{item.description}</div>
            <div>{item.quantity || ''}</div>
            <div>{item.price ? formatMoney(item.price, invoice.currencySymbol) : ''}</div>
            <div>
              {item.price && item.quantity
                ? formatMoney(
                    item.quantity * item.price,
                    invoice.currencySymbol,
                  )
                : ''}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
