import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer style={{ borderTop: '1px solid var(--border)', background: 'var(--bg-elevated)' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div>
            <div className="font-display font-bold text-xl tracking-wider mb-3" style={{ color: 'var(--accent-primary)' }}>IWACU</div>
            <p className="text-sm" style={{ color: 'var(--muted)' }}>{t('footer_desc')}</p>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="font-display text-xs tracking-widest uppercase mb-4" style={{ color: 'var(--accent-secondary)' }}>{t('footer_nav')}</h4>
            <ul className="flex flex-col gap-2">
              <li><Link to="/" className="text-sm hover:underline" style={{ color: 'var(--muted)' }}>{t('nav_home')}</Link></li>
              <li><Link to="/about" className="text-sm hover:underline" style={{ color: 'var(--muted)' }}>{t('nav_about')}</Link></li>
              <li><Link to="/services" className="text-sm hover:underline" style={{ color: 'var(--muted)' }}>{t('nav_services')}</Link></li>
              <li><Link to="/products" className="text-sm hover:underline" style={{ color: 'var(--muted)' }}>{t('nav_products')}</Link></li>
            </ul>
          </div>

          {/* Account */}
          <div>
            <h4 className="font-display text-xs tracking-widest uppercase mb-4" style={{ color: 'var(--accent-secondary)' }}>{t('footer_account')}</h4>
            <ul className="flex flex-col gap-2">
              <li><Link to="/login" className="text-sm hover:underline" style={{ color: 'var(--muted)' }}>{t('nav_login')}</Link></li>
              <li><Link to="/register" className="text-sm hover:underline" style={{ color: 'var(--muted)' }}>{t('login_create')}</Link></li>
              <li><Link to="/cart" className="text-sm hover:underline" style={{ color: 'var(--muted)' }}>{t('cart_title_2')}</Link></li>
            </ul>
          </div>

          {/* System */}
          <div>
            <h4 className="font-display text-xs tracking-widest uppercase mb-4" style={{ color: 'var(--accent-secondary)' }}>{t('footer_system')}</h4>
            <ul className="flex flex-col gap-2">
              <li><Link to="/dashboard" className="text-sm hover:underline" style={{ color: 'var(--muted)' }}>{t('nav_dashboard')}</Link></li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4" style={{ borderTop: '1px solid var(--border)' }}>
          <span className="text-sm" style={{ color: 'var(--muted)' }}>{t('footer_rights')}</span>
          <span className="font-display text-xs" style={{ color: 'var(--accent-primary)' }}>SYS.ONLINE</span>
        </div>
      </div>
    </footer>
  );
}
