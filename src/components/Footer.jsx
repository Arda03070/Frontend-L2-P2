import { useLang } from '../i18n.jsx'

function Footer() {
  const { t } = useLang()

  return (
    <footer className="site-footer">
      <div className="container py-4 d-flex flex-column flex-md-row justify-content-between gap-2">
        <span>ArdaCahitOzkaya</span>
        <span>{t.footer}</span>
      </div>
    </footer>
  )
}

export default Footer
