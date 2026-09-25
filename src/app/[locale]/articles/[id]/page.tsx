'use client';

import { useEffect, useState } from 'react';
import { useLocale } from 'next-intl';
import { useParams } from 'next/navigation';
import { supabase } from '@/lib/supabase';
import Link from 'next/link';
import RenderContent from '@/components/ui/RenderContent';
import InstagramEmbed from '@/components/ui/InstagramEmbed';

interface Article {
  id: string;
  title_en: string;
  title_ar: string;
  content_en: string;
  content_ar: string;
  excerpt_en: string;
  excerpt_ar: string;
  image_url: string;
  video_url?: string;
  author: string;
  published_at: string;
}

export default function ArticleDetailPage() {
  const locale = useLocale();
  const isAr = locale === 'ar';
  const params = useParams();
  const [article, setArticle] = useState<Article | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    supabase
      .from('articles')
      .select('*')
      .eq('id', params.id)
      .single()
      .then(({ data }) => {
        setArticle(data);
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

  if (!article) {
    return (
      <main style={{ minHeight: '100vh', padding: '8rem 1.5rem 6rem', maxWidth: '800px', margin: '0 auto', textAlign: 'center' }}>
        <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>404</div>
        <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem' }}>
          {isAr ? 'لم يتم العثور على المقال' : 'Article not found'}
        </p>
        <Link href={`/${locale}/articles`} className="btn-glow btn-primary">
          {isAr ? 'العودة للمقالات' : 'Back to Articles'}
        </Link>
      </main>
    );
  }

  return (
    <main style={{ minHeight: '100vh', padding: '8rem 1.5rem 6rem', maxWidth: '800px', margin: '0 auto' }}>
      <Link href={`/${locale}/articles`} style={{
        display: 'inline-flex', alignItems: 'center', gap: '0.4rem',
        color: 'var(--accent-orange)', textDecoration: 'none',
        fontSize: '0.875rem', fontWeight: 600, marginBottom: '2rem',
      }}>
        {isAr ? '→ العودة للمقالات' : '← Back to Articles'}
      </Link>

      {article.image_url && (
        <div className="card-warm" style={{ padding: 0, overflow: 'hidden', marginBottom: '2rem', background: '#0a0d14' }}>
          <img src={article.image_url} alt="" style={{ width: '100%', height: '380px', objectFit: 'contain', display: 'block' }} />
        </div>
      )}

      <div style={{ textAlign: isAr ? 'right' : 'left' }}>
        <h1 style={{ fontSize: 'clamp(1.6rem, 4vw, 2.4rem)', fontWeight: 800, color: 'var(--text-primary)', lineHeight: 1.3, marginBottom: '1rem' }}>
          {isAr ? article.title_ar : article.title_en}
        </h1>

        <div style={{ display: 'flex', gap: '1rem', flexDirection: isAr ? 'row-reverse' : 'row', marginBottom: '2rem', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
          {article.author && <span>✍️ {article.author}</span>}
          <span>{new Date(article.published_at).toLocaleDateString(isAr ? 'ar-JO' : 'en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</span>
        </div>

        {article.video_url && <InstagramEmbed url={article.video_url} />}
        <RenderContent text={isAr ? (article.content_ar || article.excerpt_ar) : (article.content_en || article.excerpt_en)} />
      </div>
    </main>
  );
}
