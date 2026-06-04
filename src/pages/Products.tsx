import { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';

const products = [
  { id: '1', name: 'Agaseke Royal Basket', category: 'basket', price: 45000, weight: 0.8, status: 'in-stock', desc: 'Handwoven peace basket from Kigali artisan cooperative.', img: 'https://picsum.photos/seed/agaseke-royal/600/400' },
  { id: '2', name: 'Virunga Dark Roast', category: 'coffee', price: 12500, weight: 0.5, status: 'in-stock', desc: 'Single-origin volcanic highland coffee, medium-dark roast.', img: 'https://picsum.photos/seed/virunga-dark/600/400' },
  { id: '3', name: 'Kigali Drift Jacket', category: 'fashion', price: 85000, weight: 1.2, status: 'low-stock', desc: 'Afrofuturistic streetwear jacket with wax print accents.', img: 'https://picsum.photos/seed/kigali-jacket/600/400' },
  { id: '4', name: 'Rwenzori Gold Tea', category: 'tea', price: 8500, weight: 0.3, status: 'in-stock', desc: 'Premium Rwandan gold tea from the highlands of Nyungwe.', img: 'https://picsum.photos/seed/rwenzori-tea/600/400' },
  { id: '5', name: 'Imigongo Canvas Art', category: 'art', price: 120000, weight: 2.0, status: 'in-stock', desc: 'Traditional Imigongo geometric art on canvas, modern interpretation.', img: 'https://picsum.photos/seed/imigongo-art/600/400' },
  { id: '6', name: 'Inyenyeri Earrings', category: 'jewelry', price: 25000, weight: 0.1, status: 'in-stock', desc: 'Handcrafted star-shaped earrings from recycled metals.', img: 'https://picsum.photos/seed/inyenyeri-ear/600/400' },
  { id: '7', name: 'Agaseke Mini Basket Set', category: 'basket', price: 32000, weight: 0.5, status: 'in-stock', desc: 'Set of 3 mini peace baskets, perfect for home decor.', img: 'https://picsum.photos/seed/mini-basket-set/600/400' },
  { id: '8', name: 'Kivu Sunrise Blend', category: 'coffee', price: 15000, weight: 0.5, status: 'in-stock', desc: 'Light roast blend with citrus notes from Lake Kivu region.', img: 'https://picsum.photos/seed/kivu-sunrise/600/400' },
  { id: '9', name: 'Umugore Wrap Dress', category: 'fashion', price: 65000, weight: 0.9, status: 'low-stock', desc: 'Elegant wrap dress with traditional Rwandan patterns.', img: 'https://picsum.photos/seed/umugore-dress/600/400' },
  { id: '10', name: 'Igisabo Pendant', category: 'jewelry', price: 38000, weight: 0.15, status: 'in-stock', desc: 'Shield pendant symbolizing protection, hand-engraved bronze.', img: 'https://picsum.photos/seed/igisabo-pendant/600/400' },
  { id: '11', name: 'Nyungwe Mist Green Tea', category: 'tea', price: 11000, weight: 0.3, status: 'in-stock', desc: 'Organic green tea from Nyungwe forest plantation.', img: 'https://picsum.photos/seed/nyungwe-green/600/400' },
  { id: '12', name: 'Ubumwe Wall Sculpture', category: 'art', price: 95000, weight: 3.0, status: 'low-stock', desc: 'Unity-themed wall sculpture, welded recycled steel.', img: 'https://picsum.photos/seed/ubumwe-sculpt/600/400' },
];

const categories = ['all', 'basket', 'coffee', 'fashion', 'tea', 'art', 'jewelry'];

export default function Products() {
  const { t } = useLanguage();
  const { addItem } = useCart();
  const { showToast } = useToast();
  const [filter, setFilter] = useState('all');

  const filtered = filter === 'all' ? products : products.filter(p => p.category === filter);

  const handleAdd = (product: typeof products[0]) => {
    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      category: product.category,
      weight: product.weight,
      img: product.img,
    });
    showToast(`${product.name} added to cargo manifest`, 'cyan');
  };

  return (
    <main className="pt-24 pb-16 relative z-10">
      {/* Hero */}
      <section className="relative py-16 text-center overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] rounded-full blur-3xl" style={{ background: 'rgba(0,240,255,0.04)' }} />
        </div>
        <div className="relative z-10 max-w-3xl mx-auto px-4">
          <span className="font-display text-xs tracking-widest uppercase" style={{ color: 'var(--accent-secondary)' }}>{t('prod_overline')}</span>
          <h1 className="font-display text-4xl sm:text-5xl font-bold mt-4 mb-4">
            {t('prod_title_1')} <span style={{ color: 'var(--accent-primary)' }}>{t('prod_title_2')}</span>
          </h1>
          <p className="text-lg" style={{ color: 'var(--muted)' }}>{t('prod_desc')}</p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 py-8">
        {/* Filters */}
        <div className="flex flex-wrap items-center gap-2 mb-8">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className="font-display text-xs tracking-widest uppercase px-5 py-2 rounded-full border transition-all"
              style={{
                borderColor: filter === cat ? 'var(--accent-primary)' : 'var(--border)',
                background: filter === cat ? 'rgba(0,255,148,0.1)' : 'transparent',
                color: filter === cat ? 'var(--accent-primary)' : 'var(--muted)',
              }}
            >
              {cat === 'all' ? t('filter_all') : cat.charAt(0).toUpperCase() + cat.slice(1)}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filtered.map(product => (
            <div key={product.id} className="product-card glass-card overflow-hidden">
              <div className="relative h-56 overflow-hidden">
                <img
                  src={product.img}
                  alt={product.name}
                  className="w-full h-full object-cover transition-all duration-300"
                  style={{ filter: 'brightness(0.75) saturate(1.3)' }}
                  loading="lazy"
                />
                <span
                  className="absolute top-3 right-3 font-display text-[10px] tracking-widest uppercase px-3 py-1 rounded-full"
                  style={{
                    background: product.status === 'in-stock' ? 'rgba(0,230,118,0.15)' : 'rgba(255,179,0,0.15)',
                    color: product.status === 'in-stock' ? '#00E676' : '#FFB300',
                    border: `1px solid ${product.status === 'in-stock' ? 'rgba(0,230,118,0.3)' : 'rgba(255,179,0,0.3)'}`,
                    backdropFilter: 'blur(8px)',
                  }}
                >
                  {product.status === 'in-stock' ? t('in_stock') : t('low_stock')}
                </span>
              </div>
              <div className="p-5">
                <div className="font-display text-[10px] tracking-widest uppercase mb-1" style={{ color: 'var(--accent-secondary)' }}>{product.category}</div>
                <div className="font-display text-sm font-bold mb-1">{product.name}</div>
                <p className="text-xs mb-4 leading-relaxed" style={{ color: 'var(--muted)' }}>{product.desc}</p>
                <div className="flex items-center justify-between">
                  <span className="font-display text-lg font-bold" style={{ color: 'var(--accent-primary)' }}>
                    RWF {product.price.toLocaleString()}
                  </span>
                  <button
                    onClick={() => handleAdd(product)}
                    className="font-display text-[10px] tracking-widest uppercase px-4 py-2 rounded transition-all"
                    style={{
                      background: 'rgba(0,255,148,0.1)',
                      border: '1px solid rgba(0,255,148,0.25)',
                      color: 'var(--accent-primary)',
                    }}
                  >
                    {t('add_cart')}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
