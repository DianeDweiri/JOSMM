'use client';

import { useLocale } from 'next-intl';
import { useState } from 'react';

export default function SkyMapPage() {
  const locale = useLocale();
  const isAr = locale === 'ar';
  const [loaded, setLoaded] = useState(false);

  return (
    <main style={{ minHeight: '100vh', paddingTop: '5rem', display: 'flex', flexDirection: 'column' }}>
      <style>{`
        @keyframes hero-fade {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .sky-loader {
          position: absolute; inset: 0;
          display: flex; flex-direction: column;
          align-items: center; justify-content: center;
          background: #0d1117; gap: 1rem;
          animation: hero-fade 0.4s ease;
        }
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
      `}</style>

      {/* Header */}
      <div style={{ padding: '2rem 1.5rem 1.5rem', maxWidth: '1100px', margin: '0 auto', width: '100%', animation: 'hero-fade 0.6s ease' }}>
        <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem', flexDirection: isAr ? 'row-reverse' : 'row' }}>
          <div style={{ textAlign: isAr ? 'right' : 'left' }}>
            <h1 className="section-title">{isAr ? 'خريطة السماء المباشرة' : 'Live Sky Map'}</h1>
            <div className="section-divider" />
            <p style={{ color: 'var(--text-muted)', marginTop: '0.75rem', fontSize: '0.95rem', lineHeight: 1.6 }}>
              {isAr
                ? 'استكشف السماء الحقيقية فوق عمّان، الأردن — الآن، في الوقت الفعلي'
                : 'Explore the real sky above Amman, Jordan — live, right now'}
            </p>
          </div>

          {/* Info badges */}
          <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap', justifyContent: isAr ? 'flex-start' : 'flex-end' }}>
            {[
              { icon: '📍', text: isAr ? 'عمّان، الأردن' : 'Amman, Jordan' },
              { icon: '🔴', text: isAr ? 'مباشر' : 'Live' },
              { icon: '🌠', text: isAr ? 'شهب ونجوم' : 'Meteors & Stars' },
            ].map((b, i) => (
              <div key={i} style={{
                display: 'flex', alignItems: 'center', gap: '0.35rem',
                padding: '0.35rem 0.85rem',
                background: 'rgba(232,85,10,0.07)',
                border: '1px solid rgba(232,85,10,0.2)',
                borderRadius: '9999px',
                fontSize: '0.78rem', color: 'var(--text-secondary)', fontWeight: 500,
              }}>
                {b.icon} {b.text}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Map container */}
      <div style={{
        flex: 1, padding: '0 1.5rem 2rem',
        maxWidth: '1100px', margin: '0 auto', width: '100%',
      }}>
        <div style={{
          position: 'relative', borderRadius: '1.25rem', overflow: 'hidden',
          border: '1px solid rgba(232,85,10,0.18)',
          boxShadow: '0 0 60px rgba(232,85,10,0.08), 0 30px 80px rgba(0,0,0,0.5)',
          height: 'calc(100vh - 280px)', minHeight: '520px',
        }}>
          {/* Loading state */}
          {!loaded && (
            <div className="sky-loader">
              <div style={{
                width: '52px', height: '52px', borderRadius: '50%',
                border: '3px solid rgba(232,85,10,0.15)',
                borderTopColor: '#e8550a',
                animation: 'spin 1s linear infinite',
              }} />
              <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                {isAr ? 'جارٍ تحميل السماء...' : 'Loading the sky...'}
              </p>
            </div>
          )}

          {/* Stellarium embed — pointed at Amman Jordan */}
          <iframe
            src="https://stellarium-web.org/"
            style={{
              width: '100%', height: '100%', border: 'none',
              opacity: loaded ? 1 : 0, transition: 'opacity 0.5s ease',
            }}
            onLoad={() => setLoaded(true)}
            allowFullScreen
            title={isAr ? 'خريطة السماء المباشرة' : 'Live Sky Map'}
          />
        </div>

        {/* Tips */}
        <div style={{
          display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '0.75rem', marginTop: '1.25rem',
        }}>
          {[
            { icon: '🖱️', en: 'Drag to look around the sky', ar: 'اسحب للتجول في السماء' },
            { icon: '🔍', en: 'Scroll to zoom in on objects', ar: 'استخدم التمرير للتكبير' },
            { icon: '⭐', en: 'Click any star to identify it', ar: 'انقر على أي نجم للتعرف عليه' },
            { icon: '📅', en: 'Change date to see past/future sky', ar: 'غيّر التاريخ لرؤية سماء الماضي أو المستقبل' },
          ].map((tip, i) => (
            <div key={i} className="card-warm" style={{
              padding: '0.85rem 1rem', display: 'flex', alignItems: 'center',
              gap: '0.6rem', flexDirection: isAr ? 'row-reverse' : 'row',
            }}>
              <span style={{ fontSize: '1.2rem', flexShrink: 0 }}>{tip.icon}</span>
              <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)', textAlign: isAr ? 'right' : 'left' }}>
                {isAr ? tip.ar : tip.en}
              </span>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
