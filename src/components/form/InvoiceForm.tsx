import type { InvoiceData, InvoiceItem } from '../../types/invoice'
import Field from '../ui/Field'
import ItemEditor from './ItemEditor'

type Props = {
  invoice: InvoiceData
  onFieldChange: <K extends keyof InvoiceData>(
    key: K,
    value: InvoiceData[K],
  ) => void
  onItemChange: (
    id: string,
    key: keyof Omit<InvoiceItem, 'id'>,
    value: string | number,
  ) => void
  onAddItem: () => void
  onRemoveItem: (id: string) => void
  onReset: () => void
  onPrint: () => void
}

export default function InvoiceForm({
  invoice,
  onFieldChange,
  onItemChange,
  onAddItem,
  onRemoveItem,
  onReset,
  onPrint,
}: Props) {
  return (
    <aside className="editor-panel">
      <div className="editor-heading">
        <div>
          <p className="eyebrow">Invoice Generator</p>
          <h1>Create invoice</h1>
        </div>
        <button type="button" className="secondary-button" onClick={onReset}>
          Reset
        </button>
      </div>

      <section className="form-section">
        <h2>Brand</h2>

        <div className="form-grid two">
          <Field
            label="Business name"
            value={invoice.businessName}
            onChange={(event) =>
              onFieldChange('businessName', event.target.value)
            }
          />

          <Field
            label="Brand subtitle"
            value={invoice.brandSubtitle}
            onChange={(event) =>
              onFieldChange('brandSubtitle', event.target.value)
            }
          />
        </div>
      </section>

      <section className="form-section">
        <h2>Account details</h2>

        <div className="form-grid two">
          <Field
            label="Account number"
            value={invoice.accountNumber}
            onChange={(event) =>
              onFieldChange('accountNumber', event.target.value)
            }
          />

          <Field
            label="Date"
            type="date"
            value={invoice.invoiceDate}
            onChange={(event) =>
              onFieldChange('invoiceDate', event.target.value)
            }
          />

          <Field
            label="Account name"
            value={invoice.accountName}
            onChange={(event) =>
              onFieldChange('accountName', event.target.value)
            }
          />

          <Field
            label="Bank"
            value={invoice.bankName}
            onChange={(event) =>
              onFieldChange('bankName', event.target.value)
            }
          />
        </div>
      </section>

      <section className="form-section">
        <div className="section-title-row">
          <h2>Items</h2>
          <button type="button" className="text-button" onClick={onAddItem}>
            + Add item
          </button>
        </div>

        <div className="item-editor-head">
          <span>Item</span>
          <span>Qty</span>
          <span>Price</span>
          <span />
        </div>

        <div className="item-editor-list">
          {invoice.items.map((item) => (
            <ItemEditor
              key={item.id}
              item={item}
              onChange={onItemChange}
              onRemove={onRemoveItem}
            />
          ))}
        </div>
      </section>

      <section className="form-section">
        <h2>Notes & footer</h2>

        <div className="form-grid two">
          <Field
            label="Payment note"
            value={invoice.paymentNote}
            onChange={(event) =>
              onFieldChange('paymentNote', event.target.value)
            }
          />

          <Field
            label="Second note"
            value={invoice.secondNote}
            onChange={(event) =>
              onFieldChange('secondNote', event.target.value)
            }
          />

          <Field
            label="Administrator label"
            value={invoice.administratorName}
            onChange={(event) =>
              onFieldChange('administratorName', event.target.value)
            }
          />

          <Field
            label="Currency symbol"
            value={invoice.currencySymbol}
            maxLength={4}
            onChange={(event) =>
              onFieldChange('currencySymbol', event.target.value)
            }
          />

          <Field
            label="Contact"
            value={invoice.contact}
            onChange={(event) => onFieldChange('contact', event.target.value)}
          />

          <Field
            label="Website"
            value={invoice.website}
            onChange={(event) => onFieldChange('website', event.target.value)}
          />

          <Field
            label="Email"
            type="email"
            value={invoice.email}
            onChange={(event) => onFieldChange('email', event.target.value)}
          />
        </div>
      </section>

      <div className="editor-actions">
        <button type="button" className="primary-button" onClick={onPrint}>
          Print / Save PDF
        </button>
      </div>
    </aside>
  )
}
