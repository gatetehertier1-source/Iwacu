import { useLanguage } from '../context/LanguageContext';
import { useAuth } from '../context/AuthContext';
import HudCorners from '../components/HudCorners';

const mockBuyerOrders = [
  { id: 'ORD-9382', date: 'May 28, 2025', items: 'Agaseke Basket + Virunga Coffee', total: 57500, status: 'delivered', rating: 5 },
  { id: 'ORD-9271', date: 'May 12, 2025', items: 'Imigongo Canvas', total: 120000, status: 'delivered', rating: 4 },
  { id: 'ORD-9144', date: 'April 29, 2025', items: 'Kigali Jacket + Tea Set', total: 93000, status: 'in-transit', rating: null },
];

const mockVendorSales = [
  { buyer: 'Amina Uwase', product: 'Agaseke Royal Basket', amount: 45000, date: 'May 28' },
  { buyer: 'Jean N.', product: 'Virunga Coffee (3x)', amount: 37500, date: 'May 27' },
  { buyer: 'Fatima B.', product: 'Inyenyeri Earrings', amount: 25000, date: 'May 25' },
];

const mockAdminBuyers = [
  { name: 'Amina Uwase', email: 'amina@iwacu.rw', role: 'buyer', spent: 1240000, orders: 14, rating: 4.9 },
  { name: 'Jean Claude', email: 'jean@artisan.rw', role: 'vendor', spent: 0, orders: 87, rating: 4.8 },
  { name: 'Sarah Mukamana', email: 'sarah@buyer.rw', role: 'buyer', spent: 875000, orders: 9, rating: 5.0 },
];

export default function Dashboard() {
  const { t } = useLanguage();
  const { user, switchRole } = useAuth();

  const role = user?.role || 'buyer';

  const renderBuyerDashboard = () => (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <div className="glass-card p-6">
          <div className="text-xs tracking-widest mb-1" style={{ color: 'var(--accent-secondary)' }}>TOTAL SPENT</div>
          <div className="font-display text-4xl font-black" style={{ color: 'var(--accent-primary)' }}>RWF 1.24M</div>
          <div className="text-xs mt-4 flex items-center gap-2">
            <span className="text-green-400">↑18%</span>
            <span style={{ color: 'var(--muted)' }}>from last month</span>
          </div>
        </div>
        <div className="glass-card p-6">
          <div className="text-xs tracking-widest mb-1" style={{ color: 'var(--accent-secondary)' }}>ORDERS PLACED</div>
          <div className="font-display text-4xl font-black" style={{ color: 'var(--accent-primary)' }}>23</div>
          <div className="text-xs mt-4 flex items-center gap-2">
            <span className="text-green-400">4 this month</span>
          </div>
        </div>
        <div className="glass-card p-6">
          <div className="text-xs tracking-widest mb-1" style={{ color: 'var(--accent-secondary)' }}>AVERAGE RATING</div>
          <div className="font-display text-4xl font-black" style={{ color: 'var(--accent-primary)' }}>4.9 ★</div>
          <div className="text-xs mt-4 text-green-400">Excellent buyer reputation</div>
        </div>
      </div>

      <div>
        <div className="flex justify-between items-center mb-4">
          <h3 className="font-display text-lg">Recent Purchases</h3>
        </div>
        <div className="space-y-3">
          {mockBuyerOrders.map((order, i) => (
            <div key={i} className="glass-card p-5 flex items-center justify-between">
              <div>
                <div className="font-medium">{order.items}</div>
                <div className="text-xs" style={{ color: 'var(--muted)' }}>{order.date} • {order.id}</div>
              </div>
              <div className="text-right">
                <div className="font-display font-bold" style={{ color: 'var(--accent-primary)' }}>RWF {order.total.toLocaleString()}</div>
                {order.rating && <div className="text-xs text-amber-400">Rated {order.rating} ★</div>}
                <div className="text-[10px] mt-1 uppercase tracking-widest" style={{ color: order.status === 'delivered' ? '#00E676' : '#FFB300' }}>
                  {order.status}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const renderVendorDashboard = () => (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <div className="glass-card p-6">
          <div className="text-xs tracking-widest mb-1" style={{ color: 'var(--accent-secondary)' }}>PRODUCTS SOLD</div>
          <div className="font-display text-4xl font-black" style={{ color: 'var(--accent-primary)' }}>187</div>
          <div className="text-xs mt-4 text-green-400">↑41 this month</div>
        </div>
        <div className="glass-card p-6">
          <div className="text-xs tracking-widest mb-1" style={{ color: 'var(--accent-secondary)' }}>REVENUE</div>
          <div className="font-display text-4xl font-black" style={{ color: 'var(--accent-primary)' }}>RWF 3.8M</div>
          <div className="text-xs mt-4 text-green-400">This month</div>
        </div>
        <div className="glass-card p-6">
          <div className="text-xs tracking-widest mb-1" style={{ color: 'var(--accent-secondary)' }}>BUYERS REACHED</div>
          <div className="font-display text-4xl font-black" style={{ color: 'var(--accent-primary)' }}>64</div>
          <div className="text-xs mt-4 text-amber-400">4 new this week</div>
        </div>
      </div>

      <div>
        <h3 className="font-display text-lg mb-4">Recent Sales</h3>
        <div className="glass-card overflow-hidden">
          <table className="w-full">
            <thead>
              <tr style={{ borderBottom: '1px solid var(--border)' }}>
                <th className="text-left p-4 text-xs font-display tracking-widest" style={{ color: 'var(--muted)' }}>BUYER</th>
                <th className="text-left p-4 text-xs font-display tracking-widest" style={{ color: 'var(--muted)' }}>PRODUCT</th>
                <th className="text-right p-4 text-xs font-display tracking-widest" style={{ color: 'var(--muted)' }}>AMOUNT</th>
                <th className="text-right p-4 text-xs font-display tracking-widest" style={{ color: 'var(--muted)' }}>DATE</th>
              </tr>
            </thead>
            <tbody>
              {mockVendorSales.map((sale, i) => (
                <tr key={i} style={{ borderBottom: '1px solid var(--border)' }}>
                  <td className="p-4">{sale.buyer}</td>
                  <td className="p-4 text-sm" style={{ color: 'var(--muted)' }}>{sale.product}</td>
                  <td className="p-4 text-right font-display" style={{ color: 'var(--accent-primary)' }}>RWF {sale.amount.toLocaleString()}</td>
                  <td className="p-4 text-right text-xs" style={{ color: 'var(--muted)' }}>{sale.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );

  const renderAdminDashboard = () => (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-5">
        <div className="glass-card p-6 text-center">
          <div className="text-4xl mb-2">👥</div>
          <div className="font-display text-4xl font-black text-white">1,247</div>
          <div className="text-xs mt-1" style={{ color: 'var(--muted)' }}>Registered Users</div>
        </div>
        <div className="glass-card p-6 text-center">
          <div className="text-4xl mb-2">📦</div>
          <div className="font-display text-4xl font-black text-white">4,892</div>
          <div className="text-xs mt-1" style={{ color: 'var(--muted)' }}>Transactions</div>
        </div>
        <div className="glass-card p-6 text-center">
          <div className="text-4xl mb-2">🚀</div>
          <div className="font-display text-4xl font-black text-white">28</div>
          <div className="text-xs mt-1" style={{ color: 'var(--muted)' }}>Delivery Zones</div>
        </div>
        <div className="glass-card p-6 text-center">
          <div className="text-4xl mb-2">⭐</div>
          <div className="font-display text-4xl font-black text-white">4.87</div>
          <div className="text-xs mt-1" style={{ color: 'var(--muted)' }}>Platform Rating</div>
        </div>
      </div>

      <div>
        <h3 className="font-display text-lg mb-4">Registered Buyers &amp; Vendors</h3>
        <div className="glass-card overflow-hidden">
          <table className="w-full">
            <thead>
              <tr style={{ borderBottom: '1px solid var(--border)' }}>
                <th className="text-left p-4 text-xs font-display tracking-widest" style={{ color: 'var(--muted)' }}>NAME</th>
                <th className="text-left p-4 text-xs font-display tracking-widest" style={{ color: 'var(--muted)' }}>EMAIL</th>
                <th className="text-center p-4 text-xs font-display tracking-widest" style={{ color: 'var(--muted)' }}>ROLE</th>
                <th className="text-right p-4 text-xs font-display tracking-widest" style={{ color: 'var(--muted)' }}>SPENT / SOLD</th>
                <th className="text-right p-4 text-xs font-display tracking-widest" style={{ color: 'var(--muted)' }}>RATING</th>
              </tr>
            </thead>
            <tbody>
              {mockAdminBuyers.map((buyer, i) => (
                <tr key={i} style={{ borderBottom: '1px solid var(--border)' }}>
                  <td className="p-4 font-medium">{buyer.name}</td>
                  <td className="p-4 text-xs" style={{ color: 'var(--muted)' }}>{buyer.email}</td>
                  <td className="p-4 text-center">
                    <span className="inline-block px-3 py-0.5 text-[10px] rounded-full font-display" style={{
                      background: buyer.role === 'buyer' ? 'rgba(0,240,255,0.1)' : 'rgba(255,214,0,0.1)',
                      color: buyer.role === 'buyer' ? '#00F0FF' : '#FFD600'
                    }}>
                      {buyer.role.toUpperCase()}
                    </span>
                  </td>
                  <td className="p-4 text-right font-display text-sm">
                    RWF {(buyer.spent || 0).toLocaleString()}
                  </td>
                  <td className="p-4 text-right">
                    <span className="text-amber-400">★ {buyer.rating}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );

  return (
    <main className="pt-20 pb-16 relative z-10">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between items-end mb-8">
          <div>
            <div className="font-display text-xs tracking-widest uppercase mb-1" style={{ color: 'var(--accent-secondary)' }}>
              {role.toUpperCase()} CONTROL CENTER
            </div>
            <h1 className="font-display text-4xl font-bold">{t('dash_title')}</h1>
            <p className="text-sm mt-1" style={{ color: 'var(--muted)' }}>
              Welcome back, <span className="font-medium text-white">{user?.name}</span>
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div className="text-xs px-3 py-1 rounded border border-white/20 flex items-center gap-2">
              <span>ROLE:</span>
              <span className="font-display uppercase font-bold" style={{ color: role === 'admin' ? 'var(--accent-secondary)' : 'var(--accent-primary)' }}>
                {role}
              </span>
            </div>
            <button
              onClick={() => switchRole(role === 'buyer' ? 'vendor' : role === 'vendor' ? 'admin' : 'buyer')}
              className="text-xs px-4 py-2 border border-white/30 hover:bg-white/5 rounded transition-colors"
            >
              SWITCH ROLE
            </button>
          </div>
        </div>

        <div className="glass-card p-8">
          <HudCorners />

          {role === 'buyer' && renderBuyerDashboard()}
          {role === 'vendor' && renderVendorDashboard()}
          {role === 'admin' && renderAdminDashboard()}

          {role === 'buyer' && (
            <div className="mt-10 pt-8 border-t border-white/10">
              <div className="text-center">
                <div className="text-xs tracking-widest mb-3" style={{ color: 'var(--accent-secondary)' }}>YOUR NEXT DELIVERY</div>
                <div className="inline-flex items-center gap-4 bg-black/40 rounded-2xl px-8 py-4">
                  <div className="text-4xl">🛸</div>
                  <div className="text-left">
                    <div className="font-display text-sm">Agaseke Basket arriving in</div>
                    <div className="text-2xl font-display font-black text-lime-400">2 DAYS</div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
