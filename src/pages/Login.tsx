import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { useToast } from '../context/ToastContext';

export default function Login() {
  const { t } = useLanguage();
  const { showToast } = useToast();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    showToast('Authentication successful. Access granted.', 'cyan');
    setTimeout(() => navigate('/'), 1500);
  };

  return (
    <main className="pt-24 pb-16 relative z-10 min-h-screen flex items-center justify-center">
      {/* Ambient */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-52 h-52 rounded-full blur-3xl float-orb" style={{ background: 'radial-gradient(circle, rgba(0,240,255,0.06), transparent)' }} />
        <div className="absolute bottom-1/4 right-1/4 w-40 h-40 rounded-full blur-3xl float-orb" style={{ background: 'radial-gradient(circle, rgba(255,179,0,0.04), transparent)', animationDelay: '-3s' }} />
      </div>

      <div className="w-full max-w-md px-4 relative z-10">
        <div className="glass-card p-8 relative">
          {/* Top gradient line */}
          <div className="absolute top-0 left-0 right-0 h-0.5 rounded-t-xl" style={{ background: 'linear-gradient(90deg, transparent, var(--accent-primary), var(--accent-secondary), transparent)' }} />

          <div className="text-center mb-8">
            <div className="font-display text-2xl font-black tracking-widest mb-1" style={{ color: 'var(--accent-primary)', textShadow: '0 0 20px rgba(0,255,148,0.3)' }}>IWACU</div>
            <div className="font-display text-[10px] tracking-[0.25em] uppercase" style={{ color: 'var(--accent-secondary)' }}>Authentication Nexus</div>
          </div>

          <h2 className="font-display text-base font-bold text-center mb-1">{t('login_title')}</h2>
          <p className="text-center text-sm mb-8" style={{ color: 'var(--muted)' }}>{t('login_subtitle')}</p>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-xs mb-2 font-medium" style={{ color: 'var(--muted)' }}>{t('login_email')}</label>
              <input
                type="email"
                className="input-field"
                placeholder="crew@iwacu.rw"
                value={email}
                onChange={e => setEmail(e.target.value)}
                required
              />
            </div>
            <div>
              <label className="block text-xs mb-2 font-medium" style={{ color: 'var(--muted)' }}>{t('login_password')}</label>
              <input
                type="password"
                className="input-field"
                placeholder="Enter access code"
                value={password}
                onChange={e => setPassword(e.target.value)}
                required
              />
            </div>
            <div className="flex justify-between items-center text-sm">
              <label className="flex items-center gap-2 cursor-pointer" style={{ color: 'var(--muted)' }}>
                <input type="checkbox" className="accent-[var(--accent-primary)]" />
                {t('login_remember')}
              </label>
              <button type="button" className="text-sm" style={{ color: 'var(--accent-primary)' }}>{t('login_forgot')}</button>
            </div>
            <button type="submit" className="btn-cyan font-display w-full">{t('login_submit')}</button>
          </form>

          <div className="text-center mt-6 text-sm" style={{ color: 'var(--muted)' }}>
            {t('login_switch')}{' '}
            <Link to="/register" className="font-semibold" style={{ color: 'var(--accent-secondary)' }}>{t('login_create')}</Link>
          </div>
        </div>
      </div>
    </main>
  );
}
