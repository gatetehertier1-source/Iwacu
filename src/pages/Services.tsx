import { useLanguage } from '../context/LanguageContext';

const services = [
  {
    icon: '⚡', amber: false,
    title: 'Escrow Payment Security',
    desc: 'Funds are held in a secure escrow vault until delivery confirmation is received. Both buyer and vendor are protected throughout the transaction lifecycle.',
    features: ['Multi-signature release protocol', 'Automated dispute resolution', 'RWF & USD settlement', 'Real-time transaction telemetry'],
  },
  {
    icon: '☁', amber: true,
    title: 'Vendor Hosting Platform',
    desc: 'Local artisans get a fully hosted storefront with inventory management, analytics dashboard, and integrated payment processing — no technical expertise required.',
    features: ['One-click store setup', 'Mobile-first admin panel', 'Automated tax calculation', 'Product photography assistance'],
  },
  {
    icon: '✈', amber: false,
    title: 'Drone Delivery Network',
    desc: 'Autonomous drone fleet covering 28 delivery zones across Rwanda. Real-time GPS tracking, weather-adaptive routing, and cold-chain capability.',
    features: ['Same-day delivery in Kigali', 'Cold-chain certified pods', 'Live GPS tracking', 'Carbon-neutral operations'],
  },
  {
    icon: '★', amber: true,
    title: 'Quality Verification',
    desc: 'Every product undergoes a multi-point quality inspection before entering the IWACU marketplace. Certified authenticity for all artisan goods.',
    features: ['Authenticity certificates', 'Origin chain verification', 'Quality scoring system', 'Buyer satisfaction guarantee'],
  },
  {
    icon: '⚖', amber: false,
    title: 'Analytics Dashboard',
    desc: 'Vendors access real-time sales analytics, customer demographics, and market trend data to optimize their product strategy and pricing.',
    features: ['Revenue trend visualization', 'Customer insights', 'Market demand signals', 'Export opportunity alerts'],
  },
  {
    icon: '⚒', amber: true,
    title: 'Cross-Border Compliance',
    desc: 'Automated customs documentation, export licensing, and international trade compliance for seamless cross-border transactions.',
    features: ['Auto-generated customs forms', 'Export license management', 'Tariff calculation engine', 'Trade agreement optimization'],
  },
];

export default function Services() {
  const { t } = useLanguage();

  return (
    <main className="pt-24 pb-16 relative z-10">
      {/* Hero */}
      <section className="relative py-16 text-center overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] rounded-full blur-3xl" style={{ background: 'rgba(255,179,0,0.04)' }} />
        </div>
        <div className="relative z-10 max-w-3xl mx-auto px-4">
          <span className="font-display text-xs tracking-widest uppercase" style={{ color: 'var(--accent-secondary)' }}>{t('svc_overline')}</span>
          <h1 className="font-display text-4xl sm:text-5xl font-bold mt-4 mb-4">
            {t('svc_title_1')} <span style={{ color: 'var(--accent-primary)' }}>{t('svc_title_2')}</span>
          </h1>
          <p className="text-lg" style={{ color: 'var(--muted)' }}>{t('svc_desc')}</p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((svc, i) => (
            <div key={i} className="service-card glass-card p-6">
              <div
                className="w-12 h-12 rounded-lg flex items-center justify-center text-2xl mb-5"
                style={{
                  background: svc.amber ? 'rgba(255,179,0,0.1)' : 'rgba(0,255,148,0.1)',
                  color: svc.amber ? 'var(--accent-secondary)' : 'var(--accent-primary)',
                }}
              >
                {svc.icon}
              </div>
              <h3 className="font-display text-sm font-bold mb-3">{svc.title}</h3>
              <p className="text-sm mb-5 leading-relaxed" style={{ color: 'var(--muted)' }}>{svc.desc}</p>
              <ul className="flex flex-col gap-2">
                {svc.features.map((f, j) => (
                  <li key={j} className="flex items-center gap-2 text-xs" style={{ color: 'var(--muted)' }}>
                    <span className="w-1 h-1 rounded-full flex-shrink-0" style={{ background: 'var(--accent-primary)' }} />
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Process Flow */}
        <div className="text-center mt-20 mb-8">
          <span className="font-display text-xs tracking-widest uppercase" style={{ color: 'var(--accent-secondary)' }}>{t('process_overline')}</span>
          <h2 className="font-display text-3xl font-bold mt-3">
            {t('process_title_1')} <span style={{ color: 'var(--accent-secondary)' }}>{t('process_title_2')}</span>
          </h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { num: '01', title: t('step1_title'), desc: t('step1_desc') },
            { num: '02', title: t('step2_title'), desc: t('step2_desc') },
            { num: '03', title: t('step3_title'), desc: t('step3_desc') },
            { num: '04', title: t('step4_title'), desc: t('step4_desc') },
          ].map((step, i) => (
            <div key={i} className="text-center p-6">
              <div className="font-display text-4xl font-black mb-3" style={{ color: 'var(--accent-primary)', opacity: 0.15 }}>{step.num}</div>
              <h4 className="font-display text-sm font-bold mb-2">{step.title}</h4>
              <p className="text-xs leading-relaxed" style={{ color: 'var(--muted)' }}>{step.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
