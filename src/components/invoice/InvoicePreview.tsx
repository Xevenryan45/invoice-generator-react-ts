import type { InvoiceData } from '../../types/invoice'
import AccountDetails from './AccountDetails'
import InvoiceFooter from './InvoiceFooter'
import InvoiceHeader from './InvoiceHeader'
import InvoiceTable from './InvoiceTable'

type Props = {
  invoice: InvoiceData
  total: number
}

export default function InvoicePreview({ invoice, total }: Props) {
  return (
    <main className="preview-panel">
      <div className="preview-toolbar">
        <span>Live preview</span>
        <small>Matches the supplied invoice reference</small>
      </div>

      <div className="invoice-paper" id="invoice">
        <InvoiceHeader invoice={invoice} />
        <AccountDetails invoice={invoice} />
        <InvoiceTable invoice={invoice} />
        <InvoiceFooter invoice={invoice} total={total} />
      </div>
    </main>
  )
}
