'use client';

import { useEffect, useState } from 'react';
import { useLocale } from 'next-intl';
import { supabase } from '@/lib/supabase';
import Link from 'next/link';

interface Article {
  id: string;
  title_en: string;
  title_ar: string;
  excerpt_en: string;
  excerpt_ar: string;
  image_url: string;
  video_url?: string;
  author: string;
  published_at: string;
}

export default function ArticlesPage() {
  const locale = useLocale();
  const isAr = locale === 'ar';
  const [articles, setArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    supabase
      .from('articles')
      .select('*')
      .order('published_at', { ascending: false })
      .then(({ data }) => {
        setArticles(data || []);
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
        .article-card { animation: hero-fade 0.6s ease both; }
      `}</style>

      <div style={{ marginBottom: '3.5rem', textAlign: isAr ? 'right' : 'left' }}>
        <h1 className="section-title">{isAr ? 'المقالات' : 'Articles'}</h1>
        <p style={{ color: 'var(--text-muted)', marginTop: '1rem', fontSize: '1rem' }}>
          {isAr ? 'أحدث المقالات العلمية في عالم الشهب والنيازك' : 'Latest scientific articles in the world of meteors and meteorites'}
        </p>
      </div>

      {loading ? (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1.5rem' }}>
          {[1,2,3].map(i => (
            <div key={i} className="card-warm" style={{ height: '320px', opacity: 0.4 }} />
          ))}
        </div>
      ) : articles.length === 0 ? (
        <div className="card-warm" style={{ padding: '4rem', textAlign: 'center' }}>
          <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem' }}>
            {isAr ? 'لا توجد مقالات بعد' : 'No articles yet'}
          </p>
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '1.5rem' }}>
          {articles.map((article, i) => (
            <Link key={article.id} href={`/${locale}/articles/${article.id}`} className="card-warm article-card"
              style={{ textDecoration: 'none', display: 'flex', flexDirection: 'column', animationDelay: `${i * 0.1}s` }}>
              {article.image_url ? (
                <div style={{ position: 'relative' }}>
                  <div style={{ height: '200px', overflow: 'hidden', borderRadius: '1.25rem 1.25rem 0 0', background: '#0a0d14' }}>
                    <img src={article.image_url} alt="" style={{ width: '100%', height: '100%', objectFit: 'contain', transition: 'transform 0.4s ease' }}
                      onMouseEnter={e => (e.currentTarget.style.transform = 'scale(1.05)')}
                      onMouseLeave={e => (e.currentTarget.style.transform = 'scale(1)')}
                    />
                  </div>
                  {article.video_url && (
                    <div style={{
                      position: 'absolute', top: '50%', left: '50%',
                      transform: 'translate(-50%, -50%)',
                      width: '52px', height: '52px', borderRadius: '50%',
                      background: 'rgba(0,0,0,0.55)', backdropFilter: 'blur(4px)',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      pointerEvents: 'none',
                    }}>
                      <div style={{
                        width: 0, height: 0,
                        borderTop: '9px solid transparent',
                        borderBottom: '9px solid transparent',
                        borderLeft: '14px solid white',
                        marginLeft: '3px',
                      }} />
                    </div>
                  )}
                </div>
              ) : (
                <div style={{ height: '160px', background: 'linear-gradient(135deg, rgba(232,85,10,0.08), rgba(200,57,30,0.04))', borderRadius: '1.25rem 1.25rem 0 0' }} />
              )}
              <div style={{ padding: '1.5rem', flex: 1, display: 'flex', flexDirection: 'column', textAlign: isAr ? 'right' : 'left' }}>
                <h3 style={{ color: 'var(--text-primary)', fontWeight: 700, fontSize: '1.05rem', marginBottom: '0.75rem', lineHeight: 1.4 }}>
                  {isAr ? article.title_ar : article.title_en}
                </h3>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem', lineHeight: 1.7, flex: 1 }}>
                  {isAr ? article.excerpt_ar : article.excerpt_en}
                </p>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '1.25rem', flexDirection: isAr ? 'row-reverse' : 'row' }}>
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                    {new Date(article.published_at).toLocaleDateString(isAr ? 'ar-JO' : 'en-US', { year: 'numeric', month: 'short', day: 'numeric' })}
                  </span>
                  <span style={{ fontSize: '0.8rem', color: 'var(--accent-orange)', fontWeight: 600 }}>
                    {isAr ? 'اقرأ المزيد ←' : 'Read More →'}
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </main>
  );
}
