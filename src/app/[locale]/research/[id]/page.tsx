'use client';

import { useEffect, useState } from 'react';
import { useLocale } from 'next-intl';
import { useParams } from 'next/navigation';
import { supabase } from '@/lib/supabase';
import Link from 'next/link';

interface Research {
  id: string;
  title_en: string;
  title_ar: string;
  content_en: string;
  content_ar: string;
  excerpt_en: string;
  excerpt_ar: string;
  authors: string;
  pdf_url: string;
  image_url: string;
  published_at: string;
}

export default function ResearchDetailPage() {
  const locale = useLocale();
  const isAr = locale === 'ar';
  const params = useParams();
  const [item, setItem] = useState<Research | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    supabase
      .from('research')
      .select('*')
      .eq('id', params.id)
      .single()
      .then(({ data }) => {
        setItem(data);
        setLoading(false);
      });
  }, [params.id]);

  if (loading) {
    return (
      <main style={{ minHeight: '100vh', padding: '8rem 1.5rem 6rem', maxWidth: '800px', margin: '0 auto' }}>
        <div className="card-warm" style={{ height: '400px', opacity: 0.3 }} />
      </main>
    );
  }

  if (!item) {
    return (
      <main style={{ minHeight: '100vh', padding: '8rem 1.5rem 6rem', maxWidth: '800px', margin: '0 auto', textAlign: 'center' }}>
        <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>404</div>
        <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem' }}>
          {isAr ? 'لم يتم العثور على البحث' : 'Research not found'}
        </p>
        <Link href={`/${locale}/research`} className="btn-glow btn-primary">
          {isAr ? 'العودة للأبحاث' : 'Back to Research'}
        </Link>
      </main>
    );
  }

  return (
    <main style={{ minHeight: '100vh', padding: '8rem 1.5rem 6rem', maxWidth: '800px', margin: '0 auto' }}>
      <Link href={`/${locale}/research`} style={{
        display: 'inline-flex', alignItems: 'center', gap: '0.4rem',
        color: 'var(--accent-orange)', textDecoration: 'none',
        fontSize: '0.875rem', fontWeight: 600, marginBottom: '2rem',
      }}>
        {isAr ? '→ العودة للأبحاث' : '← Back to Research'}
      </Link>

      {item.image_url && (
        <div className="card-warm" style={{ padding: 0, overflow: 'hidden', marginBottom: '2rem' }}>
          <img src={item.image_url} alt="" style={{ width: '100%', height: '320px', objectFit: 'cover', display: 'block' }} />
        </div>
      )}

      <div style={{ textAlign: isAr ? 'right' : 'left' }}>
        <h1 style={{ fontSize: 'clamp(1.6rem, 4vw, 2.4rem)', fontWeight: 800, color: 'var(--text-primary)', lineHeight: 1.3, marginBottom: '1rem' }}>
          {isAr ? item.title_ar : item.title_en}
        </h1>

        <div style={{ display: 'flex', gap: '1rem', flexDirection: isAr ? 'row-reverse' : 'row', marginBottom: '1.5rem', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
          {item.authors && <span>✍️ {item.authors}</span>}
          <span>{new Date(item.published_at).toLocaleDateString(isAr ? 'ar-JO' : 'en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</span>
        </div>

        {item.pdf_url && (
          <a href={item.pdf_url} target="_blank" rel="noopener noreferrer" className="btn-glow btn-primary" style={{ marginBottom: '2rem', display: 'inline-flex' }}>
            📄 {isAr ? 'تحميل PDF' : 'Download PDF'}
          </a>
        )}

        <div style={{ color: 'var(--text-secondary)', lineHeight: 1.9, fontSize: '1.05rem', whiteSpace: 'pre-wrap' }}>
          {isAr ? (item.content_ar || item.excerpt_ar) : (item.content_en || item.excerpt_en)}
        </div>
      </div>
    </main>
  );
}
