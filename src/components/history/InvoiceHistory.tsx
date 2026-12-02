import { useMemo, useRef, useState } from 'react'
import type { ChangeEvent } from 'react'
import type { InvoiceStatus, SavedInvoice } from '../../types/invoice'
import { formatMoney } from '../../utils/currency'
import { formatDate } from '../../utils/date'
import { downloadBackup } from '../../utils/backup'

type Props = {
  invoices: SavedInvoice[]
  onEdit: (id: string) => void
  onDuplicate: (id: string) => void
  onDelete: (id: string) => void
  onStatusChange: (id: string, status: InvoiceStatus) => void
  onImport: (file: File) => void
}

const statuses: InvoiceStatus[] = ['draft', 'sent', 'paid', 'overdue']

export default function InvoiceHistory({ invoices, onEdit, onDuplicate, onDelete, onStatusChange, onImport }: Props) {
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState('all')
  const fileInput = useRef<HTMLInputElement>(null)

  const filteredInvoices = useMemo(() => invoices.filter((item) => {
    const matchesSearch = `${item.invoice.invoiceNumber} ${item.invoice.customerName} ${item.invoice.businessName}`.toLowerCase().includes(search.toLowerCase())
    const matchesStatus = filter === 'all' || item.status === filter
    return matchesSearch && matchesStatus
  }), [invoices, search, filter])

  const handleImport = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (file) onImport(file)
    event.target.value = ''
  }

  return (
    <section className="history-panel">
      <div className="history-heading">
        <div>
          <p className="eyebrow">Your workspace</p>
          <h1>Saved invoices</h1>
          <p className="muted-copy">Invoices are saved locally on this device.</p>
        </div>
        <div className="history-tools">
          <button type="button" className="button button-light" onClick={() => downloadBackup(invoices)}>Export backup</button>
          <button type="button" className="button button-light" onClick={() => fileInput.current?.click()}>Import backup</button>
          <input ref={fileInput} type="file" accept="application/json,.json" hidden onChange={handleImport} />
        </div>
      </div>

      <div className="history-filters">
        <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search invoice number or customer…" aria-label="Search saved invoices" />
        <select value={filter} onChange={(event) => setFilter(event.target.value)} aria-label="Filter by status">
          <option value="all">All statuses</option>
          {statuses.map((status) => <option value={status} key={status}>{status[0].toUpperCase() + status.slice(1)}</option>)}
        </select>
        <span className="results-count">{filteredInvoices.length} invoice{filteredInvoices.length === 1 ? '' : 's'}</span>
      </div>

      {filteredInvoices.length === 0 ? (
        <div className="empty-state">
          <div className="empty-state-icon">▤</div>
          <h2>{invoices.length ? 'No matching invoices' : 'No invoices saved yet'}</h2>
          <p>{invoices.length ? 'Try another search or status filter.' : 'Create an invoice and select Save invoice. It will appear here.'}</p>
        </div>
      ) : (
        <div className="invoice-history-list">
          {filteredInvoices.map((saved) => (
            <article className="history-card" key={saved.id}>
              <div className="history-card-main">
                <div className="history-card-topline">
                  <strong>{saved.invoice.invoiceNumber}</strong>
                  <span className={`status-pill status-${saved.status}`}>{saved.status}</span>
                </div>
                <h3>{saved.invoice.customerName || 'Customer not specified'}</h3>
                <p>{saved.invoice.businessName} · Issued {formatDate(saved.invoice.issueDate)}</p>
                <strong className="history-total">{formatMoney(saved.total, saved.invoice.currencySymbol)}</strong>
              </div>
              <div className="history-card-actions">
                <label className="status-control">
                  <span>Status</span>
                  <select value={saved.status} onChange={(event) => onStatusChange(saved.id, event.target.value as InvoiceStatus)}>
                    {statuses.map((status) => <option value={status} key={status}>{status[0].toUpperCase() + status.slice(1)}</option>)}
                  </select>
                </label>
                <div className="history-buttons">
                  <button type="button" className="button button-primary button-small" onClick={() => onEdit(saved.id)}>Edit</button>
                  <button type="button" className="button button-light button-small" onClick={() => onDuplicate(saved.id)}>Duplicate</button>
                  <button type="button" className="button button-danger button-small" onClick={() => onDelete(saved.id)}>Delete</button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  )
}
