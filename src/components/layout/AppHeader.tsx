import logo from '../../assets/logo.png'

type Props = {
  activeView: 'create' | 'history'
  mobileMode: 'edit' | 'preview'
  onViewChange: (view: 'create' | 'history') => void
  onMobileModeChange: (mode: 'edit' | 'preview') => void
  onNewInvoice: () => void
  onInstall: () => void
  showInstall: boolean
  isInstalled: boolean
}

export default function AppHeader({
  activeView,
  mobileMode,
  onViewChange,
  onMobileModeChange,
  onNewInvoice,
  onInstall,
  showInstall,
  isInstalled,
}: Props) {
  return (
    <header className="app-header">
      <div className="app-brand">
        <img src={logo} alt="" />
        <div><strong>Invoice Studio</strong><span>Simple invoicing, made easier</span></div>
      </div>
      <nav className="main-nav" aria-label="Main navigation">
        <button type="button" className={activeView === 'create' ? 'nav-link active' : 'nav-link'} onClick={() => onViewChange('create')}>Create invoice</button>
        <button type="button" className={activeView === 'history' ? 'nav-link active' : 'nav-link'} onClick={() => onViewChange('history')}>Saved invoices</button>
      </nav>
      <div className="header-actions">
        {activeView === 'create' && <button type="button" className="button button-light button-small mobile-preview-toggle" onClick={() => onMobileModeChange(mobileMode === 'edit' ? 'preview' : 'edit')}>{mobileMode === 'edit' ? 'Preview' : 'Edit invoice'}</button>}
        {activeView === 'history' && <button type="button" className="button button-primary button-small" onClick={onNewInvoice}>+ New invoice</button>}
        {!isInstalled && showInstall && <button type="button" className="button button-install button-small" onClick={onInstall}>{showInstall ? 'Install app' : 'Add to phone'}</button>}
      </div>
    </header>
  )
}
