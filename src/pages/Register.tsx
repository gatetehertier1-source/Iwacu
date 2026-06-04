import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { useToast } from '../context/ToastContext';
import HudCorners from '../components/HudCorners';

export default function Register() {
  const { t } = useLanguage();
  const { showToast } = useToast();
  const navigate = useNavigate();
  const [form, setForm] = useState({ first: '', last: '', email: '', password: '', type: 'Buyer', terms: false });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    showToast('Account created successfully!', 'cyan');
    setTimeout(() => navigate('/login'), 1500);
  };

  return (
    <main className="pt-24 pb-16 flex items-center justify-center min-h-screen px-4 relative z-10">
      <div className="w-full max-w-md">
        <div className="glass-card p-8 relative overflow-hidden">
          <HudCorners />

          <div className="text-center mb-8">
            <span className="font-display text-xs tracking-[0.2em]" style={{ color: 'var(--accent-primary)' }}>{t('register_header')}</span>
            <h1 className="font-display text-2xl font-bold mt-2">{t('register_title')}</h1>
          </div>

          <form className="space-y-5" onSubmit={handleSubmit}>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs mb-2" style={{ color: 'var(--muted)' }}>{t('reg_first')}</label>
                <input type="text" className="input-field" placeholder="John" value={form.first} onChange={e => setForm({ ...form, first: e.target.value })} required />
              </div>
              <div>
                <label className="block text-xs mb-2" style={{ color: 'var(--muted)' }}>{t('reg_last')}</label>
                <input type="text" className="input-field" placeholder="Doe" value={form.last} onChange={e => setForm({ ...form, last: e.target.value })} required />
              </div>
            </div>

            <div>
              <label className="block text-xs mb-2" style={{ color: 'var(--muted)' }}>{t('reg_email')}</label>
              <input type="email" className="input-field" placeholder="user@iwacu.rw" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} required />
            </div>

            <div>
              <label className="block text-xs mb-2" style={{ color: 'var(--muted)' }}>{t('reg_password')}</label>
              <input type="password" className="input-field" placeholder="••••••••" value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} required />
            </div>

            <div>
              <label className="block text-xs mb-2" style={{ color: 'var(--muted)' }}>{t('reg_type')}</label>
              <select className="input-field" value={form.type} onChange={e => setForm({ ...form, type: e.target.value })}>
                <option>Buyer</option>
                <option>Artisan Vendor</option>
              </select>
            </div>

            <div className="flex items-center gap-2">
              <input type="checkbox" id="terms" className="accent-[var(--accent-primary)]" checked={form.terms} onChange={e => setForm({ ...form, terms: e.target.checked })} required />
              <label htmlFor="terms" className="text-xs" style={{ color: 'var(--muted)' }}>{t('reg_terms')}</label>
            </div>

            <button type="submit" className="btn-primary font-display w-full">{t('register_btn')}</button>
          </form>

          <div className="text-center mt-6">
            <Link to="/login" className="text-sm" style={{ color: 'var(--accent-primary)' }}>{t('reg_back')}</Link>
          </div>
        </div>
      </div>
    </main>
  );
}
