import { Link, useNavigate } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';
import { useAuth } from '../context/AuthContext';

export default function Cart() {
  const { t } = useLanguage();
  const { items, removeItem, updateQty, clearCart, getTotal } = useCart();
  const { showToast } = useToast();
  const { user, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const subtotal = getTotal();
  const totalWeight = items.reduce((sum, i) => sum + (i.weight * i.qty), 0);
  const tax = Math.round(subtotal * 0.18);
  const shipping = totalWeight > 0 ? Math.max(3000, Math.round(totalWeight * 2500)) : 0;
  const total = subtotal + tax + shipping;
  const weightPct = Math.min((totalWeight / 50) * 100, 100);

  const handleAuthorize = () => {
    if (items.length === 0) return;

    if (!isAuthenticated || !user) {
      showToast('Please login to authorize transaction', 'amber');
      navigate('/login');
      return;
    }

    showToast(`Transaction authorized for ${user.name}. Dispatching drones...`, 'amber');
    setTimeout(() => {
      clearCart();
      showToast('Transaction complete. Cargo en route. Check your dashboard.', 'cyan');
      navigate('/dashboard');
    }, 1800);
  };

  return (
    <main className="pt-24 pb-16 relative z-10">
      {/* Hero */}
      <section className="relative py-12 text-center overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] rounded-full blur-3xl" style={{ background: 'rgba(255,179,0,0.03)' }} />
        </div>
        <div className="relative z-10 max-w-3xl mx-auto px-4">
          <span className="font-display text-xs tracking-widest uppercase" style={{ color: 'var(--accent-secondary)' }}>{t('cart_overline')}</span>
          <h1 className="font-display text-3xl sm:text-4xl font-bold mt-4">
            {t('cart_title_1')} <span style={{ color: 'var(--accent-primary)' }}>{t('cart_title_2')}</span>
          </h1>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-8 items-start">
          {/* Items */}
          <div>
            {items.length === 0 ? (
              <div className="text-center py-16" style={{ color: 'var(--muted)' }}>
                <div className="text-5xl mb-4 opacity-30">☰</div>
                <p className="mb-6">{t('cart_empty')}</p>
                <Link to="/products" className="btn-secondary font-display">{t('cart_go_products')}</Link>
              </div>
            ) : (
              <div className="rounded-xl overflow-hidden" style={{ border: '1px solid var(--border)' }}>
                {items.map((item, idx) => (
                  <div
                    key={item.id}
                    className="flex items-center gap-4 p-5"
                    style={{
                      background: 'var(--bg-surface)',
                      borderTop: idx > 0 ? '1px solid var(--border)' : 'none',
                    }}
                  >
                    <img
                      src={item.img || `https://picsum.photos/seed/default/200/200`}
                      alt={item.name}
                      className="w-20 h-20 rounded-lg object-cover flex-shrink-0"
                      style={{ border: '1px solid var(--border)' }}
                    />
                    <div className="flex-1 min-w-0">
                      <div className="font-display text-[10px] tracking-widest uppercase" style={{ color: 'var(--accent-secondary)' }}>{item.category}</div>
                      <div className="font-display text-sm font-bold">{item.name}</div>
                      <div className="text-xs" style={{ color: 'var(--muted)' }}>{item.weight.toFixed(1)} kg per unit</div>
                    </div>

                    {/* Qty Controls */}
                    <div className="flex items-center rounded-lg overflow-hidden" style={{ border: '1px solid var(--border)' }}>
                      <button
                        onClick={() => updateQty(item.id, item.qty - 1)}
                        className="w-8 h-8 flex items-center justify-center font-display text-sm transition-colors"
                        style={{ color: 'var(--accent-primary)' }}
                      >
                        −
                      </button>
                      <div className="w-9 h-8 flex items-center justify-center font-display text-xs font-bold" style={{ borderLeft: '1px solid var(--border)', borderRight: '1px solid var(--border)' }}>
                        {item.qty}
                      </div>
                      <button
                        onClick={() => updateQty(item.id, item.qty + 1)}
                        className="w-8 h-8 flex items-center justify-center font-display text-sm transition-colors"
                        style={{ color: 'var(--accent-primary)' }}
                      >
                        +
                      </button>
                    </div>

                    <div className="font-display text-sm font-bold whitespace-nowrap" style={{ color: 'var(--accent-primary)' }}>
                      RWF {(item.price * item.qty).toLocaleString()}
                    </div>

                    <button
                      onClick={() => {
                        removeItem(item.id);
                        showToast('Item removed from cargo manifest', 'amber');
                      }}
                      className="text-xl transition-colors"
                      style={{ color: 'var(--muted)' }}
                    >
                      ×
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Summary */}
          <div className="glass-card p-6 lg:sticky lg:top-24">
            <h3 className="font-display text-xs tracking-widest uppercase pb-4 mb-4" style={{ color: 'var(--accent-secondary)', borderBottom: '1px solid var(--border)' }}>
              {t('summary_title')}
            </h3>

            {/* Item rows */}
            {items.map(item => (
              <div key={item.id} className="flex justify-between py-1">
                <span className="text-sm" style={{ color: 'var(--muted)' }}>{item.name} x{item.qty}</span>
                <span className="font-display text-xs font-bold">RWF {(item.price * item.qty).toLocaleString()}</span>
              </div>
            ))}

            <div className="my-4 h-px" style={{ background: 'var(--border)' }} />

            {/* Weight */}
            <div className="mb-4">
              <div className="flex justify-between text-xs mb-1" style={{ color: 'var(--muted)' }}>
                <span>Total Weight</span>
                <span>{totalWeight.toFixed(1)} kg</span>
              </div>
              <div className="h-1.5 rounded-full overflow-hidden" style={{ background: 'rgba(0,240,255,0.06)' }}>
                <div
                  className="h-full rounded-full transition-all duration-500"
                  style={{ width: `${weightPct}%`, background: 'linear-gradient(90deg, var(--accent-primary), var(--accent-secondary))' }}
                />
              </div>
            </div>

            <div className="my-3 h-px" style={{ background: 'var(--border)' }} />

            <div className="flex justify-between py-1">
              <span className="text-sm" style={{ color: 'var(--muted)' }}>{t('subtotal')}</span>
              <span className="font-display text-xs font-bold">RWF {subtotal.toLocaleString()}</span>
            </div>
            <div className="flex justify-between py-1">
              <span className="text-sm" style={{ color: 'var(--muted)' }}>{t('tax')}</span>
              <span className="font-display text-xs font-bold">RWF {tax.toLocaleString()}</span>
            </div>
            <div className="flex justify-between py-1">
              <span className="text-sm" style={{ color: 'var(--muted)' }}>{t('shipping')}</span>
              <span className="font-display text-xs font-bold">RWF {shipping.toLocaleString()}</span>
            </div>

            <div className="my-3 h-px" style={{ background: 'var(--border)' }} />

            <div className="flex justify-between items-baseline py-2">
              <span className="font-display text-xs tracking-widest uppercase font-bold">{t('total_label')}</span>
              <span className="font-display text-2xl font-black" style={{ color: 'var(--accent-primary)' }}>RWF {total.toLocaleString()}</span>
            </div>

            <button
              onClick={handleAuthorize}
              disabled={items.length === 0}
              className="w-full mt-5 py-4 font-display text-xs tracking-widest uppercase font-black rounded-lg transition-all disabled:opacity-30 disabled:cursor-not-allowed"
              style={{
                background: 'var(--accent-secondary)',
                color: 'var(--bg)',
                boxShadow: items.length > 0 ? '0 0 24px rgba(255,179,0,0.3)' : 'none',
              }}
            >
              {t('authorize_btn')}
            </button>

            <p className="mt-4 text-[11px] text-center leading-relaxed" style={{ color: 'var(--muted)' }}>
              {t('escrow_note')}
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
