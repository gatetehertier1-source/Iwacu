import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import HudCorners from '../components/HudCorners';

export default function Home() {
  const { t } = useLanguage();

  return (
    <main className="pt-24 pb-16 relative z-10">
      <section className="relative min-h-[80vh] flex items-center justify-center overflow-hidden">
        {/* Ambient Glow */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full blur-3xl" style={{ background: 'rgba(0, 255, 148, 0.08)' }} />
          <div className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full blur-3xl" style={{ background: 'rgba(255, 214, 0, 0.08)' }} />
        </div>

        <div className="max-w-7xl mx-auto px-4 grid lg:grid-cols-2 gap-12 items-center">
          <div className="text-center lg:text-left">
            <span
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card text-sm mb-6"
              style={{ color: 'var(--accent-primary)' }}
            >
              <span className="w-2 h-2 rounded-full animate-pulse" style={{ background: 'var(--accent-primary)' }} />
              <span>{t('hero_status')}</span>
            </span>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-7xl font-bold leading-tight mb-6">
              <span>{t('hero_title_1')}</span>
              <span className="block mt-2" style={{ color: 'var(--accent-primary)' }}>{t('hero_title_2')}</span>
            </h1>

            <p className="text-lg sm:text-xl mb-8 max-w-xl" style={{ color: 'var(--muted)' }}>
              {t('hero_desc')}
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Link to="/products" className="btn-primary font-display">{t('hero_cta_1')}</Link>
              <Link to="/about" className="btn-secondary font-display">{t('hero_cta_2')}</Link>
            </div>
          </div>

          {/* Hero Image */}
          <div className="relative">
            <div className="glass-card p-4 relative overflow-hidden">
              <HudCorners />
              <div className="flex justify-between mb-4 px-2">
                <span className="font-display text-xs" style={{ color: 'var(--accent-primary)' }}>TELEMETRY</span>
                <span className="text-xs" style={{ color: 'var(--muted)' }}>LIVE</span>
              </div>
              <div className="aspect-square max-w-md mx-auto rounded-lg overflow-hidden" style={{ background: 'rgba(0,0,0,0.2)' }}>
                <img
                  src="/images/rwanda-hero.jpg"
                  alt="Rwanda Trade Command - Afrofuturistic visualization"
                  className="w-full h-full object-cover"
                  style={{ filter: 'brightness(0.85) saturate(1.3)' }}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="max-w-7xl mx-auto px-4 py-20">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { value: '1,247', label: 'Active Artisans' },
            { value: '28', label: 'Delivery Zones' },
            { value: '340%', label: 'Export Growth' },
            { value: '99.9%', label: 'Uptime' },
          ].map((stat, i) => (
            <div key={i} className="glass-card p-6 text-center">
              <div className="font-display text-2xl sm:text-3xl font-bold mb-2" style={{ color: i % 2 === 0 ? 'var(--accent-primary)' : 'var(--accent-secondary)' }}>
                {stat.value}
              </div>
              <div className="text-sm" style={{ color: 'var(--muted)' }}>{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="max-w-7xl mx-auto px-4 py-12">
        <div className="text-center mb-12">
          <span className="font-display text-xs tracking-widest uppercase" style={{ color: 'var(--accent-secondary)' }}>Featured Cargo</span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold mt-3">
            Top <span style={{ color: 'var(--accent-primary)' }}>Artifacts</span>
          </h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            { name: 'Agaseke Royal Basket', price: 'RWF 45,000', cat: 'BASKET', img: 'https://picsum.photos/seed/agaseke-royal/600/400' },
            { name: 'Virunga Dark Roast', price: 'RWF 12,500', cat: 'COFFEE', img: 'https://picsum.photos/seed/virunga-dark/600/400' },
            { name: 'Imigongo Canvas Art', price: 'RWF 120,000', cat: 'ART', img: 'https://picsum.photos/seed/imigongo-art/600/400' },
          ].map((product, i) => (
            <div key={i} className="product-card glass-card overflow-hidden">
              <div className="relative h-56 overflow-hidden">
                <img src={product.img} alt={product.name} className="w-full h-full object-cover transition-all duration-300" style={{ filter: 'brightness(0.75) saturate(1.3)' }} />
              </div>
              <div className="p-5">
                <div className="font-display text-xs tracking-widest mb-1" style={{ color: 'var(--accent-secondary)' }}>{product.cat}</div>
                <div className="font-display text-sm font-bold mb-2">{product.name}</div>
                <div className="font-display text-lg font-bold" style={{ color: 'var(--accent-primary)' }}>{product.price}</div>
              </div>
            </div>
          ))}
        </div>
        <div className="text-center mt-8">
          <Link to="/products" className="btn-secondary font-display">{t('hero_cta_1')}</Link>
        </div>
      </section>
    </main>
  );
}
