import type { InvoiceData } from '../../types/invoice'

type Props = {
  invoice: InvoiceData
}

function displayDate(date: string) {
  if (!date) return ''

  const [year, month, day] = date.split('-')
  return `${day}/${month}/${year}`
}

export default function AccountDetails({ invoice }: Props) {
  return (
    <section className="account-details">
      <h3>ACCOUNT DETAILS</h3>

      <div className="account-grid">
        <div>
          <p>
            <span>Number:</span> {invoice.accountNumber}
          </p>
          <p>
            <span>Name:</span> {invoice.accountName}
          </p>
          <p>
            <span>Bank:</span> {invoice.bankName}
          </p>
        </div>

        <p className="invoice-date">
          <span>Date:</span> {displayDate(invoice.invoiceDate)}
        </p>
      </div>
    </section>
  )
}
