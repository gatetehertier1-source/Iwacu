import { useEffect, useRef } from 'react';
import { useLanguage } from '../context/LanguageContext';

const timelineData = [
  { year: '2017 — Origin', title: 'Made in Rwanda Policy Initiated', desc: 'The Government of Rwanda launches the national "Made in Rwanda" campaign to boost local manufacturing, reduce imports, and promote domestically produced goods.', accent: false },
  { year: '2019 — Expansion', title: 'Artisan Cooperatives Go Digital', desc: 'Over 200 artisan cooperatives establish online presence. E-commerce platforms begin connecting Kigali, Musanze, and Rubavu artisans with international buyers.', accent: true },
  { year: '2021 — Acceleration', title: 'Cross-Border Digital Payments', desc: 'Integration of secure escrow payment systems enabling trustworthy cross-border transactions. Rwandan coffee exports via digital channels increase by 340%.', accent: false },
  { year: '2023 — Orbit', title: 'IWACU Platform Launches', desc: 'IWACU marketplace goes live — an Afrofuturistic commerce platform designed to carry Rwandan products to global markets.', accent: true },
  { year: '2025 — Present', title: 'Interstellar Commerce Active', desc: '1,247 artisans actively trading. 28 delivery zones operational. The mission continues — every transaction fuels Rwanda\'s economic sovereignty.', accent: false },
];

const barData = [
  { label: 'Coffee', width: 85, value: '340%', amber: false },
  { label: 'Tea', width: 65, value: '210%', amber: false },
  { label: 'Crafts', width: 72, value: '275%', amber: true },
  { label: 'Fashion', width: 58, value: '180%', amber: false },
  { label: 'Minerals', width: 45, value: '120%', amber: true },
];

const monthlyData = [
  { label: 'Jan', width: 40, value: '412' },
  { label: 'Feb', width: 55, value: '580' },
  { label: 'Mar', width: 70, value: '740', amber: true },
  { label: 'Apr', width: 90, value: '960' },
];

export default function About() {
  const { t } = useLanguage();
  const barsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const fills = entry.target.querySelectorAll<HTMLDivElement>('[data-target-width]');
            fills.forEach(fill => {
              setTimeout(() => {
                fill.style.width = fill.getAttribute('data-target-width') || '0%';
              }, 200);
            });
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.3 }
    );

    if (barsRef.current) {
      barsRef.current.querySelectorAll('.viz-card').forEach(el => observer.observe(el));
    }
    return () => observer.disconnect();
  }, []);

  return (
    <main className="pt-24 pb-16 relative z-10">
      {/* Hero */}
      <section className="relative py-16 text-center overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] rounded-full blur-3xl" style={{ background: 'rgba(0, 240, 255, 0.04)' }} />
        </div>
        <div className="relative z-10 max-w-3xl mx-auto px-4">
          <span className="font-display text-xs tracking-widest uppercase" style={{ color: 'var(--accent-secondary)' }}>{t('about_overline')}</span>
          <h1 className="font-display text-4xl sm:text-5xl font-bold mt-4 mb-4">
            {t('about_title_1')} <span style={{ color: 'var(--accent-primary)' }}>{t('about_title_2')}</span> {t('about_title_3')}
          </h1>
          <p className="text-lg" style={{ color: 'var(--muted)' }}>{t('about_desc')}</p>
        </div>
      </section>

      {/* Timeline */}
      <section className="max-w-4xl mx-auto px-4 py-12">
        <div className="relative">
          <div className="timeline-line hidden md:block" />
          <div className="absolute left-4 md:hidden top-0 bottom-0 w-0.5" style={{ background: 'linear-gradient(to bottom, transparent, var(--accent-primary), var(--accent-secondary), transparent)' }} />

          {timelineData.map((item, i) => (
            <div key={i} className="relative grid md:grid-cols-2 gap-8 md:gap-16 py-6 pl-12 md:pl-0">
              {/* Node */}
              <div
                className="absolute w-4 h-4 rounded-full left-2.5 md:left-1/2 md:-translate-x-1/2 top-8 z-10"
                style={{
                  background: 'var(--bg)',
                  border: `2px solid ${item.accent ? 'var(--accent-secondary)' : 'var(--accent-primary)'}`,
                  boxShadow: item.accent ? '0 0 12px rgba(255,179,0,0.4)' : '0 0 12px rgba(0,255,148,0.4)',
                }}
              />

              {i % 2 === 0 ? (
                <>
                  <div className="md:text-right">
                    <div className="font-display text-xs tracking-widest font-bold mb-2" style={{ color: 'var(--accent-secondary)' }}>{item.year}</div>
                    <div className="font-display text-base font-bold mb-2">{item.title}</div>
                    <p className="text-sm leading-relaxed" style={{ color: 'var(--muted)' }}>{item.desc}</p>
                  </div>
                  <div className="hidden md:block" />
                </>
              ) : (
                <>
                  <div className="hidden md:block" />
                  <div>
                    <div className="font-display text-xs tracking-widest font-bold mb-2" style={{ color: 'var(--accent-secondary)' }}>{item.year}</div>
                    <div className="font-display text-base font-bold mb-2">{item.title}</div>
                    <p className="text-sm leading-relaxed" style={{ color: 'var(--muted)' }}>{item.desc}</p>
                  </div>
                </>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Data Viz */}
      <section className="max-w-7xl mx-auto px-4 py-12" ref={barsRef}>
        <div className="text-center mb-12">
          <span className="font-display text-xs tracking-widest uppercase" style={{ color: 'var(--accent-secondary)' }}>{t('telemetry_title')}</span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold mt-3">
            {t('impact_title_1')} <span style={{ color: 'var(--accent-primary)' }}>{t('impact_title_2')}</span> {t('impact_title_3')}
          </h2>
          <p className="mt-3" style={{ color: 'var(--muted)' }}>{t('impact_desc')}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Export Growth */}
          <div className="viz-card glass-card p-6">
            <h4 className="font-display text-xs tracking-widest uppercase mb-6" style={{ color: 'var(--accent-secondary)' }}>Export Growth by Sector</h4>
            <div className="flex flex-col gap-4">
              {barData.map((b, i) => (
                <div key={i} className="flex items-center gap-3">
                  <span className="text-xs min-w-[60px] text-right" style={{ color: 'var(--muted)' }}>{b.label}</span>
                  <div className="flex-1 h-2 rounded-full overflow-hidden" style={{ background: 'rgba(0,240,255,0.06)' }}>
                    <div
                      className="h-full rounded-full transition-all duration-[1500ms]"
                      style={{
                        width: '0%',
                        background: b.amber
                          ? 'linear-gradient(90deg, var(--accent-secondary), rgba(255,179,0,0.4))'
                          : 'linear-gradient(90deg, var(--accent-primary), rgba(0,255,148,0.4))'
                      }}
                      data-target-width={`${b.width}%`}
                    />
                  </div>
                  <span className="font-display text-xs min-w-[40px]">{b.value}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Revenue Distribution */}
          <div className="viz-card glass-card p-6">
            <h4 className="font-display text-xs tracking-widest uppercase mb-6" style={{ color: 'var(--accent-secondary)' }}>Revenue Distribution</h4>
            <div className="flex items-center gap-6">
              <svg className="w-24 h-24 flex-shrink-0" viewBox="0 0 36 36">
                <circle cx="18" cy="18" r="14" fill="none" stroke="rgba(0,240,255,0.08)" strokeWidth="4" />
                <circle cx="18" cy="18" r="14" fill="none" stroke="var(--accent-primary)" strokeWidth="4" strokeDasharray="35 65" strokeDashoffset="25" strokeLinecap="round" />
                <circle cx="18" cy="18" r="14" fill="none" stroke="var(--accent-secondary)" strokeWidth="4" strokeDasharray="25 75" strokeDashoffset="90" strokeLinecap="round" />
                <circle cx="18" cy="18" r="14" fill="none" stroke="rgba(0,240,255,0.4)" strokeWidth="4" strokeDasharray="20 80" strokeDashoffset="65" strokeLinecap="round" />
              </svg>
              <div className="flex flex-col gap-2">
                {[
                  { color: 'var(--accent-primary)', label: 'Artisan Direct — 35%' },
                  { color: 'var(--accent-secondary)', label: 'Platform Fee — 25%' },
                  { color: 'rgba(0,240,255,0.4)', label: 'Logistics — 20%' },
                  { color: 'rgba(0,240,255,0.08)', label: 'Other — 20%' },
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-2 text-xs" style={{ color: 'var(--muted)' }}>
                    <span className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: item.color }} />
                    {item.label}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Monthly Transactions */}
          <div className="viz-card glass-card p-6">
            <h4 className="font-display text-xs tracking-widest uppercase mb-6" style={{ color: 'var(--accent-secondary)' }}>Monthly Transactions</h4>
            <div className="flex flex-col gap-4">
              {monthlyData.map((b, i) => (
                <div key={i} className="flex items-center gap-3">
                  <span className="text-xs min-w-[40px] text-right" style={{ color: 'var(--muted)' }}>{b.label}</span>
                  <div className="flex-1 h-2 rounded-full overflow-hidden" style={{ background: 'rgba(0,240,255,0.06)' }}>
                    <div
                      className="h-full rounded-full transition-all duration-[1500ms]"
                      style={{
                        width: '0%',
                        background: b.amber
                          ? 'linear-gradient(90deg, var(--accent-secondary), rgba(255,179,0,0.4))'
                          : 'linear-gradient(90deg, var(--accent-primary), rgba(0,255,148,0.4))'
                      }}
                      data-target-width={`${b.width}%`}
                    />
                  </div>
                  <span className="font-display text-xs min-w-[40px]">{b.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
