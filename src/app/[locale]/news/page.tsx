'use client';

import { useEffect, useState } from 'react';
import { useLocale } from 'next-intl';
import { supabase } from '@/lib/supabase';
import Link from 'next/link';

interface NewsItem {
  id: string;
  title_en: string;
  title_ar: string;
  excerpt_en: string;
  excerpt_ar: string;
  image_url: string;
  published_at: string;
}

export default function NewsPage() {
  const locale = useLocale();
  const isAr = locale === 'ar';
  const [news, setNews] = useState<NewsItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    supabase
      .from('news')
      .select('*')
      .order('published_at', { ascending: false })
      .then(({ data }) => {
        setNews(data || []);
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
        <h1 className="section-title">{isAr ? 'الأخبار' : 'News'}</h1>
        <div className="section-divider" />
        <p style={{ color: 'var(--text-muted)', marginTop: '1rem', fontSize: '1rem' }}>
          {isAr ? 'آخر أخبار الجمعية والأحداث الفلكية' : 'Latest society news and astronomical events'}
        </p>
      </div>

      {loading ? (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {[1,2,3].map(i => (
            <div key={i} className="card-warm" style={{ height: '120px', opacity: 0.4 }} />
          ))}
        </div>
      ) : news.length === 0 ? (
        <div className="card-warm" style={{ padding: '4rem', textAlign: 'center' }}>
          <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>📡</div>
          <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem' }}>
            {isAr ? 'لا توجد أخبار بعد' : 'No news yet'}
          </p>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          {news.map((item, i) => (
            <Link key={item.id} href={`/${locale}/news/${item.id}`} className="card-warm"
              style={{ textDecoration: 'none', display: 'flex', gap: '1.5rem', padding: '1.5rem', alignItems: 'center', flexDirection: isAr ? 'row-reverse' : 'row', animation: `hero-fade 0.5s ${i * 0.08}s ease both` }}>
              {item.image_url ? (
                <img src={item.image_url} alt="" style={{ width: '110px', height: '110px', borderRadius: '0.75rem', objectFit: 'cover', flexShrink: 0 }} />
              ) : (
                <div style={{ width: '110px', height: '110px', borderRadius: '0.75rem', background: 'rgba(232,85,10,0.07)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2.5rem', flexShrink: 0 }}>📡</div>
              )}
              <div style={{ flex: 1, textAlign: isAr ? 'right' : 'left' }}>
                <div style={{ fontSize: '0.72rem', color: 'var(--accent-orange)', fontWeight: 600, marginBottom: '0.4rem', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                  {new Date(item.published_at).toLocaleDateString(isAr ? 'ar-JO' : 'en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
                </div>
                <h3 style={{ color: 'var(--text-primary)', fontWeight: 700, fontSize: '1.05rem', marginBottom: '0.5rem', lineHeight: 1.4 }}>
                  {isAr ? item.title_ar : item.title_en}
                </h3>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem', lineHeight: 1.6 }}>
                  {isAr ? item.excerpt_ar : item.excerpt_en}
                </p>
              </div>
              <span style={{ color: 'var(--accent-orange)', fontSize: '1.2rem', flexShrink: 0 }}>
                {isAr ? '←' : '→'}
              </span>
            </Link>
          ))}
        </div>
      )}
    </main>
  );
}
