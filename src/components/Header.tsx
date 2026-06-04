import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useLanguage, Language } from '../context/LanguageContext';
import { useTheme } from '../context/ThemeContext';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

const langLabels: Record<Language, string> = {
  en: 'English', rw: 'Kinyarwanda', fr: 'Français', es: 'Español'
};

export default function Header() {
  const { lang, setLang, t } = useLanguage();
  const { theme, toggleTheme } = useTheme();
  const { getCount } = useCart();
  const { user, isAuthenticated, logout, switchRole } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);
  const count = getCount();

  const navLinks = [
    { to: '/', label: t('nav_home') },
    { to: '/about', label: t('nav_about') },
    { to: '/services', label: t('nav_services') },
    { to: '/products', label: t('nav_products') },
    { to: '/dashboard', label: t('nav_dashboard') },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <header className="fixed top-0 left-0 right-0 z-50 glass-card" style={{ borderTop: 'none', borderRadius: 0, borderLeft: 'none', borderRight: 'none' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-lg bg-white flex items-center justify-center group-hover:shadow-lg transition-all">
              <svg className="w-6 h-6 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <span className="font-display font-bold text-xl tracking-wider" style={{ color: 'var(--fg)' }}>IWACU</span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map(link => (
              <Link
                key={link.to}
                to={link.to}
                className={`nav-link-custom ${isActive(link.to) ? 'active' : ''}`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            {/* Language Selector */}
            <div className="dropdown">
              <button className="dropdown-btn text-sm">
                <span>{lang.toUpperCase()}</span>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              <div className="dropdown-content">
                {(Object.keys(langLabels) as Language[]).map(l => (
                  <button key={l} onClick={() => setLang(l)}>
                    {langLabels[l]}
                  </button>
                ))}
              </div>
            </div>

            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="p-2 rounded-lg transition-colors"
              style={{ color: 'var(--fg)' }}
              aria-label="Toggle Theme"
            >
              {theme === 'light' ? (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
              ) : (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
                </svg>
              )}
            </button>

            {isAuthenticated && user ? (
              <div className="flex items-center gap-3">
                <div
                  onClick={() => navigate('/dashboard')}
                  className="flex items-center gap-2 cursor-pointer"
                >
                  <img
                    src={user.avatar || `https://picsum.photos/id/${user.id.charCodeAt(1) % 70}/32/32`}
                    alt={user.name}
                    className="w-8 h-8 rounded-full object-cover border border-white/30"
                  />
                  <div className="hidden md:block text-xs">
                    <div className="font-medium leading-none">{user.name.split(' ')[0]}</div>
                    <div className="text-[10px] opacity-60 capitalize">{user.role}</div>
                  </div>
                </div>

                <button
                  onClick={() => {
                    logout();
                    navigate('/');
                  }}
                  className="text-xs px-3 py-1.5 rounded border border-white/20 hover:bg-white/10 transition-colors"
                >
                  LOGOUT
                </button>

                {/* Role Switcher for Demo */}
                <div className="dropdown">
                  <button className="text-[10px] px-2 py-1 bg-white/5 rounded">↻</button>
                  <div className="dropdown-content text-xs">
                    <button onClick={() => switchRole('buyer')}>Switch to Buyer</button>
                    <button onClick={() => switchRole('vendor')}>Switch to Vendor</button>
                    <button onClick={() => switchRole('admin')}>Switch to Admin</button>
                  </div>
                </div>
              </div>
            ) : (
              <Link to="/login" className="nav-link-custom hidden sm:block">{t('nav_login')}</Link>
            )}

            {/* Cart */}
            <Link to="/cart" className="relative p-2 rounded-lg transition-colors" style={{ color: 'var(--fg)' }}>
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
              {count > 0 && <span className="cart-badge-dot">{count}</span>}
            </Link>

            {/* Mobile Toggle */}
            <button
              className="md:hidden p-2 rounded-lg"
              onClick={() => setMobileOpen(!mobileOpen)}
              style={{ color: 'var(--fg)' }}
              aria-label="Toggle menu"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {mobileOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="md:hidden" style={{ background: 'var(--bg)', borderTop: '1px solid var(--border)' }}>
          <div className="px-4 py-6 flex flex-col gap-4">
            {navLinks.map(link => (
              <Link
                key={link.to}
                to={link.to}
                className={`nav-link-custom text-lg ${isActive(link.to) ? 'active' : ''}`}
                onClick={() => setMobileOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <Link to="/login" className="nav-link-custom text-lg" onClick={() => setMobileOpen(false)}>
              {t('nav_login')}
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
