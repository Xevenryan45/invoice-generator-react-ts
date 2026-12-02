import type { ChangeEvent } from 'react'
import type { InvoiceData, InvoiceItem, InvoiceTheme } from '../../types/invoice'
import Field from '../ui/Field'
import ItemEditor from './ItemEditor'
import { formatMoney } from '../../utils/currency'

type Props = {
  invoice: InvoiceData
  total: number
  onFieldChange: <K extends keyof InvoiceData>(key: K, value: InvoiceData[K]) => void
  onItemChange: (id: string, key: keyof Omit<InvoiceItem, 'id'>, value: string | number) => void
  onAddItem: () => void
  onRemoveItem: (id: string) => void
  onSave: () => void
  onNew: () => void
  onDownloadPdf: () => void
  onLogoUpload: (file: File) => void
  pdfBusy: boolean
  isSaved: boolean
}

const themes: { value: InvoiceTheme; label: string }[] = [
  { value: 'slate', label: 'Classic grey' },
  { value: 'navy', label: 'Midnight blue' },
  { value: 'emerald', label: 'Emerald' },
  { value: 'rose', label: 'Rose' },
]

export default function InvoiceForm({
  invoice,
  total,
  onFieldChange,
  onItemChange,
  onAddItem,
  onRemoveItem,
  onSave,
  onNew,
  onDownloadPdf,
  onLogoUpload,
  pdfBusy,
  isSaved,
}: Props) {
  const handleLogo = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (file) onLogoUpload(file)
    event.target.value = ''
  }

  return (
    <aside className="editor-panel">
      <div className="editor-heading">
        <div>
          <p className="eyebrow">Invoice workspace</p>
          <h1>{isSaved ? 'Edit invoice' : 'Create invoice'}</h1>
          <p className="muted-copy">Your draft saves automatically on this device.</p>
        </div>
        <button type="button" className="button button-light button-small" onClick={onNew}>New</button>
      </div>

      <section className="form-section">
        <div className="section-heading">
          <div><span className="section-index">01</span><h2>Business details</h2></div>
        </div>
        <div className="logo-upload-row">
          <div className="logo-preview">
            {invoice.logoDataUrl ? <img src={invoice.logoDataUrl} alt="Business logo" /> : <span>LOGO</span>}
          </div>
          <div className="logo-upload-actions">
            <label className="button button-light button-small upload-label">
              Upload logo
              <input type="file" accept="image/png,image/jpeg,image/webp" onChange={handleLogo} />
            </label>
            <small>PNG, JPG or WEBP · max 4MB</small>
            {invoice.logoDataUrl && <button type="button" className="text-button subtle" onClick={() => onFieldChange('logoDataUrl', null)}>Remove logo</button>}
          </div>
        </div>
        <div className="form-grid two">
          <Field label="Business name" value={invoice.businessName} onChange={(e) => onFieldChange('businessName', e.target.value)} />
          <Field label="Brand subtitle" value={invoice.brandSubtitle} onChange={(e) => onFieldChange('brandSubtitle', e.target.value)} />
          <Field label="Contact number" value={invoice.contact} onChange={(e) => onFieldChange('contact', e.target.value)} />
          <Field label="Business email" type="email" value={invoice.email} onChange={(e) => onFieldChange('email', e.target.value)} />
          <Field label="Website" value={invoice.website} onChange={(e) => onFieldChange('website', e.target.value)} />
          <Field label="Administrator name" value={invoice.administratorName} onChange={(e) => onFieldChange('administratorName', e.target.value)} />
        </div>
      </section>

      <section className="form-section">
        <div className="section-heading"><div><span className="section-index">02</span><h2>Invoice details</h2></div></div>
        <div className="form-grid two">
          <Field label="Invoice number" value={invoice.invoiceNumber} readOnly hint="Generated automatically" />
          <Field label="Currency symbol" value={invoice.currencySymbol} maxLength={4} onChange={(e) => onFieldChange('currencySymbol', e.target.value)} />
          <Field label="Issue date" type="date" value={invoice.issueDate} onChange={(e) => onFieldChange('issueDate', e.target.value)} />
          <Field label="Due date" type="date" value={invoice.dueDate} onChange={(e) => onFieldChange('dueDate', e.target.value)} />
        </div>
      </section>

      <section className="form-section">
        <div className="section-heading"><div><span className="section-index">03</span><h2>Customer details</h2></div></div>
        <div className="form-grid two">
          <Field label="Customer / company" value={invoice.customerName} onChange={(e) => onFieldChange('customerName', e.target.value)} />
          <Field label="Customer email" type="email" value={invoice.customerEmail} onChange={(e) => onFieldChange('customerEmail', e.target.value)} />
          <label className="field field-full">
            <span>Customer address</span>
            <textarea rows={2} value={invoice.customerAddress} onChange={(e) => onFieldChange('customerAddress', e.target.value)} placeholder="Street, city, state" />
          </label>
        </div>
      </section>

      <section className="form-section">
        <div className="section-heading section-heading-between">
          <div><span className="section-index">04</span><h2>Invoice items</h2></div>
          <button type="button" className="text-button" onClick={onAddItem}>+ Add item</button>
        </div>
        <div className="item-editor-head"><span>Item / description</span><span>Qty</span><span>Unit price</span><span /></div>
        <div className="item-editor-list">
          {invoice.items.map((item) => <ItemEditor key={item.id} item={item} onChange={onItemChange} onRemove={onRemoveItem} />)}
        </div>
        <div className="editor-total"><span>Invoice total</span><strong>{formatMoney(total, invoice.currencySymbol)}</strong></div>
      </section>

      <section className="form-section">
        <div className="section-heading"><div><span className="section-index">05</span><h2>Payment details</h2></div></div>
        <div className="form-grid two">
          <Field label="Account number" value={invoice.accountNumber} onChange={(e) => onFieldChange('accountNumber', e.target.value)} />
          <Field label="Bank name" value={invoice.bankName} onChange={(e) => onFieldChange('bankName', e.target.value)} />
          <Field label="Account name" value={invoice.accountName} onChange={(e) => onFieldChange('accountName', e.target.value)} />
        </div>
      </section>

      <section className="form-section">
        <div className="section-heading"><div><span className="section-index">06</span><h2>Notes & appearance</h2></div></div>
        <div className="form-grid two">
          <label className="field field-full"><span>Payment note</span><textarea rows={2} value={invoice.paymentNote} onChange={(e) => onFieldChange('paymentNote', e.target.value)} /></label>
          <label className="field field-full"><span>Additional note</span><textarea rows={2} value={invoice.secondNote} onChange={(e) => onFieldChange('secondNote', e.target.value)} /></label>
          <label className="field field-full">
            <span>Invoice theme</span>
            <select value={invoice.theme} onChange={(e) => onFieldChange('theme', e.target.value as InvoiceTheme)}>
              {themes.map((theme) => <option value={theme.value} key={theme.value}>{theme.label}</option>)}
            </select>
          </label>
        </div>
      </section>

      <div className="editor-actions">
        <button type="button" className="button button-primary" onClick={onSave}>Save invoice</button>
        <button type="button" className="button button-dark" onClick={onDownloadPdf} disabled={pdfBusy}>{pdfBusy ? 'Preparing PDF…' : 'Download PDF'}</button>
      </div>
    </aside>
  )
}
