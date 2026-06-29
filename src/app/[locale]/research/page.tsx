'use client';

import { useEffect, useState } from 'react';
import { useLocale } from 'next-intl';
import { supabase } from '@/lib/supabase';

interface Research {
  id: string;
  title_en: string;
  title_ar: string;
  excerpt_en: string;
  excerpt_ar: string;
  authors: string;
  pdf_url: string;
  image_url: string;
  published_at: string;
}

export default function ResearchPage() {
  const locale = useLocale();
  const isAr = locale === 'ar';
  const [research, setResearch] = useState<Research[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    supabase
      .from('research')
      .select('*')
      .order('published_at', { ascending: false })
      .then(({ data }) => {
        setResearch(data || []);
        setLoading(false);
      });
  }, []);

  return (
    <main style={{ minHeight: '100vh', padding: '8rem 1.5rem 6rem', maxWidth: '1100px', margin: '0 auto' }}>
      <style>{`
        @keyframes hero-fade {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>

      <div style={{ marginBottom: '3.5rem', textAlign: isAr ? 'right' : 'left' }}>
        <h1 className="section-title">{isAr ? 'الأبحاث' : 'Research'}</h1>
        <div className="section-divider" />
        <p style={{ color: 'var(--text-muted)', marginTop: '1rem', fontSize: '1rem' }}>
          {isAr ? 'الأبحاث والدراسات العلمية المنشورة من قِبَل أعضاء الجمعية' : 'Scientific research and studies published by society members'}
        </p>
      </div>

      {loading ? (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1.5rem' }}>
          {[1,2,3].map(i => (
            <div key={i} className="card-warm" style={{ height: '260px', opacity: 0.4 }} />
          ))}
        </div>
      ) : research.length === 0 ? (
        <div className="card-warm" style={{ padding: '4rem', textAlign: 'center' }}>
          <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🔬</div>
          <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem' }}>
            {isAr ? 'لا توجد أبحاث بعد' : 'No research yet'}
          </p>
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '1.5rem' }}>
          {research.map((item, i) => (
            <div key={item.id} className="card-warm"
              style={{ display: 'flex', flexDirection: 'column', animation: `hero-fade 0.5s ${i * 0.1}s ease both` }}>
              <div style={{ height: '140px', background: 'linear-gradient(135deg, rgba(232,85,10,0.08), rgba(200,57,30,0.04))', borderRadius: '1.25rem 1.25rem 0 0', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '3rem' }}>
                {item.image_url
                  ? <img src={item.image_url} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '1.25rem 1.25rem 0 0' }} />
                  : '🔬'}
              </div>
              <div style={{ padding: '1.5rem', flex: 1, display: 'flex', flexDirection: 'column', textAlign: isAr ? 'right' : 'left' }}>
                <h3 style={{ color: 'var(--text-primary)', fontWeight: 700, fontSize: '1rem', marginBottom: '0.6rem', lineHeight: 1.4 }}>
                  {isAr ? item.title_ar : item.title_en}
                </h3>
                {item.authors && (
                  <p style={{ fontSize: '0.78rem', color: 'var(--accent-orange)', marginBottom: '0.6rem', fontWeight: 600 }}>
                    ✍️ {item.authors}
                  </p>
                )}
                <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem', lineHeight: 1.7, flex: 1 }}>
                  {isAr ? item.excerpt_ar : item.excerpt_en}
                </p>
                <div style={{ marginTop: '1.25rem', display: 'flex', gap: '0.75rem', flexDirection: isAr ? 'row-reverse' : 'row' }}>
                  {item.pdf_url && (
                    <a href={item.pdf_url} target="_blank" rel="noopener noreferrer"
                      className="btn-glow btn-primary"
                      style={{ fontSize: '0.8rem', padding: '0.5rem 1.1rem' }}>
                      📄 {isAr ? 'تحميل PDF' : 'Download PDF'}
                    </a>
                  )}
                  <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)', alignSelf: 'center' }}>
                    {new Date(item.published_at).toLocaleDateString(isAr ? 'ar-JO' : 'en-US', { year: 'numeric', month: 'short' })}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </main>
  );
}
