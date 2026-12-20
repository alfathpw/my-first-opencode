import { profile } from '../data/content'

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-left">
          <span className="footer-brand">{profile.name}</span>
          <p>&copy; {new Date().getFullYear()} — Visual Communication Design Portfolio</p>
        </div>
        <div className="footer-right">
          <p className="meta-line">Designed with intention</p>
          <p className="footer-note">Make it feel something.</p>
        </div>
      </div>
    </footer>
  )
}
