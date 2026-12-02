type Props = {
  open: boolean
  isIOS: boolean
  onClose: () => void
}

export default function InstallHelp({ open, isIOS, onClose }: Props) {
  if (!open) return null

  return (
    <div className="modal-backdrop" role="presentation" onClick={onClose}>
      <section className="install-modal" role="dialog" aria-modal="true" aria-labelledby="install-title" onClick={(event) => event.stopPropagation()}>
        <button type="button" className="modal-close" onClick={onClose} aria-label="Close">×</button>
        <div className="install-modal-icon">↥</div>
        <p className="eyebrow">Install Invoice Studio</p>
        <h2 id="install-title">Add it to your home screen</h2>
        {isIOS ? (
          <ol>
            <li>Open this page in <strong>Safari</strong>.</li>
            <li>Tap the <strong>Share</strong> icon.</li>
            <li>Choose <strong>Add to Home Screen</strong>, then tap Add.</li>
          </ol>
        ) : (
          <ol>
            <li>Open this website in <strong>Chrome</strong>.</li>
            <li>Open the browser menu.</li>
            <li>Choose <strong>Install app</strong> or <strong>Add to Home screen</strong>.</li>
          </ol>
        )}
        <p className="install-note">The install option is available after the app is deployed to a secure HTTPS website.</p>
        <button type="button" className="button button-primary button-full" onClick={onClose}>Got it</button>
      </section>
    </div>
  )
}
