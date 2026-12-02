import InvoiceForm from './components/form/InvoiceForm'
import InvoicePreview from './components/invoice/InvoicePreview'
import { useInvoice } from './hooks/useInvoice'

export default function App() {
  const {
    invoice,
    total,
    updateField,
    updateItem,
    addItem,
    removeItem,
    resetInvoice,
  } = useInvoice()

  const handlePrint = () => {
    window.print()
  }

  return (
    <div className="app-shell">
      <InvoiceForm
        invoice={invoice}
        onFieldChange={updateField}
        onItemChange={updateItem}
        onAddItem={addItem}
        onRemoveItem={removeItem}
        onReset={resetInvoice}
        onPrint={handlePrint}
      />

      <InvoicePreview invoice={invoice} total={total} />
    </div>
  )
}
