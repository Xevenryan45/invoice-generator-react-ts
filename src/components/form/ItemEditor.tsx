import type { InvoiceItem } from '../../types/invoice'

type Props = {
  item: InvoiceItem
  onChange: (
    id: string,
    key: keyof Omit<InvoiceItem, 'id'>,
    value: string | number,
  ) => void
  onRemove: (id: string) => void
}

export default function ItemEditor({ item, onChange, onRemove }: Props) {
  return (
    <div className="item-editor">
      <input
        aria-label="Item description"
        placeholder="Item description"
        value={item.description}
        onChange={(event) =>
          onChange(item.id, 'description', event.target.value)
        }
      />

      <input
        aria-label="Quantity"
        type="number"
        min="1"
        value={item.quantity}
        onChange={(event) =>
          onChange(item.id, 'quantity', Number(event.target.value))
        }
      />

      <input
        aria-label="Price"
        type="number"
        min="0"
        step="0.01"
        value={item.price}
        onChange={(event) =>
          onChange(item.id, 'price', Number(event.target.value))
        }
      />

      <button
        type="button"
        className="icon-button danger"
        onClick={() => onRemove(item.id)}
        title="Remove item"
      >
        ×
      </button>
    </div>
  )
}
