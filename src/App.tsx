import { useState } from 'react'
import AppHeader from './components/layout/AppHeader'
import InstallHelp from './components/layout/InstallHelp'
import InvoiceForm from './components/form/InvoiceForm'
import InvoiceHistory from './components/history/InvoiceHistory'
import InvoicePreview from './components/invoice/InvoicePreview'
import { useInvoiceManager } from './hooks/useInvoiceManager'
import { usePwaInstall } from './hooks/usePwaInstall'
import { downloadInvoicePdf } from './utils/exportPdf'
import { readBackup } from './utils/backup'

export default function App() {
  const manager = useInvoiceManager()
  const pwa = usePwaInstall()
  const [activeView, setActiveView] = useState<'create' | 'history'>('create')
  const [mobileMode, setMobileMode] = useState<'edit' | 'preview'>('edit')
  const [pdfBusy, setPdfBusy] = useState(false)
  const [notice, setNotice] = useState('')

  const showNotice = (message: string) => {
    setNotice(message)
    window.setTimeout(() => setNotice(''), 3200)
  }

  const handleNewInvoice = () => {
    manager.createNewInvoice()
    setActiveView('create')
    setMobileMode('edit')
  }

  const handleEditInvoice = (id: string) => {
    manager.loadInvoice(id)
    setActiveView('create')
    setMobileMode('edit')
  }

  const handleDownloadPdf = async () => {
    setPdfBusy(true)
    setMobileMode('preview')
    try {
      await new Promise<void>((resolve) => requestAnimationFrame(() => requestAnimationFrame(() => resolve())))
      const element = document.getElementById('invoice-document')
      if (!element) throw new Error('The invoice preview is not ready yet.')
      const safeName = manager.invoice.invoiceNumber.replace(/[^a-z0-9-_]/gi, '-')
      await downloadInvoicePdf(element, `${safeName}.pdf`)
      showNotice('Your invoice PDF has been downloaded.')
    } catch (error) {
      showNotice(error instanceof Error ? error.message : 'Could not create the PDF. Try again.')
    } finally {
      setPdfBusy(false)
      setMobileMode('edit')
    }
  }

  const handleLogoUpload = (file: File) => {
    if (!['image/png', 'image/jpeg', 'image/webp'].includes(file.type)) {
      showNotice('Choose a PNG, JPG or WEBP image for your logo.')
      return
    }
    if (file.size > 4 * 1024 * 1024) {
      showNotice('Your logo must be smaller than 4MB.')
      return
    }

    const reader = new FileReader()
    reader.onload = () => {
      if (typeof reader.result !== 'string') return
      const image = new Image()
      image.onload = () => {
        const canvas = document.createElement('canvas')
        const maxSize = 256
        const ratio = Math.min(maxSize / image.width, maxSize / image.height, 1)
        canvas.width = Math.max(1, Math.round(image.width * ratio))
        canvas.height = Math.max(1, Math.round(image.height * ratio))
        const context = canvas.getContext('2d')
        if (!context) {
          showNotice('Could not process that logo. Try another image.')
          return
        }
        context.fillStyle = '#ffffff'
        context.fillRect(0, 0, canvas.width, canvas.height)
        context.drawImage(image, 0, 0, canvas.width, canvas.height)
        manager.updateField('logoDataUrl', canvas.toDataURL('image/jpeg', 0.72))
        showNotice('Business logo updated.')
      }
      image.onerror = () => showNotice('Could not read that image. Try another file.')
      image.src = reader.result
    }
    reader.onerror = () => showNotice('Could not read that image. Try another file.')
    reader.readAsDataURL(file)
  }

  const handleImportBackup = async (file: File) => {
    try {
      const invoices = await readBackup(file)
      manager.importInvoices(invoices)
      showNotice(`${invoices.length} invoice${invoices.length === 1 ? '' : 's'} imported.`)
    } catch (error) {
      showNotice(error instanceof Error ? error.message : 'Could not import this backup.')
    }
  }

  const handleDeleteInvoice = (id: string) => {
    if (window.confirm('Delete this saved invoice? This cannot be undone.')) {
      manager.deleteInvoice(id)
      showNotice('Invoice deleted.')
    }
  }

  const handleSave = () => {
    manager.saveInvoice()
    showNotice('Invoice saved on this device.')
  }

  const isMobilePreview = activeView === 'create' && mobileMode === 'preview'

  return (
    <div className="app-shell">
      <AppHeader
        activeView={activeView}
        mobileMode={mobileMode}
        onViewChange={(view) => { setActiveView(view); setMobileMode('edit') }}
        onMobileModeChange={setMobileMode}
        onNewInvoice={handleNewInvoice}
        onInstall={pwa.installApp}
        showInstall={pwa.canInstall || pwa.isIOS}
        isInstalled={pwa.isInstalled}
      />

      {activeView === 'create' ? (
        <div className={`workspace ${isMobilePreview ? 'show-mobile-preview' : ''}`}>
          <div className="editor-wrap">
            <InvoiceForm
              invoice={manager.invoice}
              total={manager.total}
              onFieldChange={manager.updateField}
              onItemChange={manager.updateItem}
              onAddItem={manager.addItem}
              onRemoveItem={manager.removeItem}
              onSave={handleSave}
              onNew={handleNewInvoice}
              onDownloadPdf={handleDownloadPdf}
              onLogoUpload={handleLogoUpload}
              pdfBusy={pdfBusy}
              isSaved={Boolean(manager.editingSavedId)}
            />
          </div>
          <div className="preview-wrap">
            <InvoicePreview invoice={manager.invoice} total={manager.total} />
          </div>
        </div>
      ) : (
        <InvoiceHistory
          invoices={manager.savedInvoices}
          onEdit={handleEditInvoice}
          onDuplicate={(id) => { manager.duplicateInvoice(id); setActiveView('create'); setMobileMode('edit') }}
          onDelete={handleDeleteInvoice}
          onStatusChange={manager.updateStatus}
          onImport={handleImportBackup}
        />
      )}

      {notice && <div className="toast" role="status">{notice}</div>}
      <InstallHelp open={pwa.showHelp} isIOS={pwa.isIOS} onClose={() => pwa.setShowHelp(false)} />
    </div>
  )
}
