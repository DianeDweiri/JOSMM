'use client';

import { useLocale } from 'next-intl';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';

interface Post {
  id: string;
  title_en: string;
  title_ar: string;
  excerpt_en: string;
  excerpt_ar: string;
  image_url?: string;
  published_at: string;
  authors?: string;
}

function RecentSection({
  titleEn, titleAr, icon, table, href, isAr
}: {
  titleEn: string; titleAr: string; icon: string;
  table: string; href: string; isAr: boolean;
}) {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    supabase.from(table).select('*').order('published_at', { ascending: false }).limit(3)
      .then(({ data }) => { setPosts(data || []); setLoading(false); });
  }, [table]);

  if (!loading && posts.length === 0) return null;

  return (
    <section style={{ padding: '4rem 1.5rem', maxWidth: '1100px', margin: '0 auto' }}>
      <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', marginBottom: '2rem', flexDirection: isAr ? 'row-reverse' : 'row' }}>
        <div style={{ textAlign: isAr ? 'right' : 'left' }}>
          <h2 className="section-title">{isAr ? titleAr : titleEn}</h2>
          <div className="section-divider" />
        </div>
        <Link href={href} style={{
          color: 'var(--accent-orange)', textDecoration: 'none',
          fontSize: '0.875rem', fontWeight: 600,
          display: 'flex', alignItems: 'center', gap: '0.3rem',
          border: '1px solid rgba(232,85,10,0.25)',
          padding: '0.45rem 1rem', borderRadius: '9999px',
          transition: 'all 0.25s ease',
        }}
          onMouseEnter={e => {
            (e.currentTarget as HTMLElement).style.background = 'rgba(232,85,10,0.08)';
            (e.currentTarget as HTMLElement).style.borderColor = 'rgba(232,85,10,0.5)';
          }}
          onMouseLeave={e => {
            (e.currentTarget as HTMLElement).style.background = 'transparent';
            (e.currentTarget as HTMLElement).style.borderColor = 'rgba(232,85,10,0.25)';
          }}
        >
          {isAr ? '← عرض الكل' : 'View All →'}
        </Link>
      </div>

      {loading ? (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '1.25rem' }}>
          {[1,2,3].map(i => <div key={i} className="card-warm" style={{ height: '260px', opacity: 0.3 }} />)}
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1.25rem' }}>
          {posts.map((post, i) => (
            <Link key={post.id} href={`${href}/${post.id}`} className="card-warm"
              style={{ textDecoration: 'none', display: 'flex', flexDirection: 'column', animation: `hero-fade 0.5s ${i * 0.1}s ease both` }}>
              {post.image_url ? (
                <div style={{ height: '170px', overflow: 'hidden', borderRadius: '1.25rem 1.25rem 0 0' }}>
                  <img src={post.image_url} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.4s ease' }}
                    onMouseEnter={e => (e.currentTarget.style.transform = 'scale(1.05)')}
                    onMouseLeave={e => (e.currentTarget.style.transform = 'scale(1)')}
                  />
                </div>
              ) : (
                <div style={{ height: '120px', background: 'linear-gradient(135deg, rgba(232,85,10,0.07), rgba(200,57,30,0.03))', borderRadius: '1.25rem 1.25rem 0 0', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2.5rem' }}>
                  {icon}
                </div>
              )}
              <div style={{ padding: '1.25rem', flex: 1, display: 'flex', flexDirection: 'column', textAlign: isAr ? 'right' : 'left' }}>
                <h3 style={{ color: 'var(--text-primary)', fontWeight: 700, fontSize: '0.97rem', marginBottom: '0.5rem', lineHeight: 1.45 }}>
                  {isAr ? post.title_ar : post.title_en}
                </h3>
                {post.authors && (
                  <p style={{ fontSize: '0.75rem', color: 'var(--accent-orange)', marginBottom: '0.4rem', fontWeight: 600 }}>✍️ {post.authors}</p>
                )}
                <p style={{ color: 'var(--text-muted)', fontSize: '0.825rem', lineHeight: 1.65, flex: 1 }}>
                  {isAr ? post.excerpt_ar : post.excerpt_en}
                </p>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '1rem', flexDirection: isAr ? 'row-reverse' : 'row' }}>
                  <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>
                    {new Date(post.published_at).toLocaleDateString(isAr ? 'ar-JO' : 'en-US', { year: 'numeric', month: 'short', day: 'numeric' })}
                  </span>
                  <span style={{ fontSize: '0.78rem', color: 'var(--accent-orange)', fontWeight: 600 }}>
                    {isAr ? 'اقرأ المزيد ←' : 'Read More →'}
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </section>
  );
}

export default function HomePage() {
  const locale = useLocale();
  const isAr = locale === 'ar';

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <style>{`
        @keyframes hero-fade {
          from { opacity: 0; transform: translateY(40px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes shimmer {
          0% { background-position: -200% center; }
          100% { background-position: 200% center; }
        }
        .hero-title {
          background: linear-gradient(135deg, #f5f0ee 0%, #e8550a 40%, #c8391e 70%, #f5f0ee 100%);
          background-size: 200% auto;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          animation: hero-fade 0.9s 0.1s ease both, shimmer 5s 1s linear infinite;
        }
      `}</style>

      {/* ── HERO ── */}
      <section style={{
        minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center',
        padding: '8rem 1.5rem 5rem', textAlign: 'center', position: 'relative',
      }}>
        <div style={{
          position: 'absolute', top: '40%', left: '50%', transform: 'translate(-50%,-50%)',
          width: '700px', height: '500px',
          background: 'radial-gradient(ellipse, rgba(232,85,10,0.06) 0%, transparent 70%)',
          pointerEvents: 'none',
        }} />

        <div style={{ maxWidth: '860px', width: '100%', position: 'relative', zIndex: 2 }}>
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
            padding: '0.4rem 1.2rem',
            background: 'rgba(232,85,10,0.07)', border: '1px solid rgba(232,85,10,0.22)',
            borderRadius: '9999px', marginBottom: '2rem',
            animation: 'hero-fade 0.6s ease both',
          }}>
            <span style={{ fontSize: '0.75rem', color: 'var(--accent-orange)', fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase' }}>
              🇯🇴 {isAr ? 'الأردن · جمعية علمية رسمية' : 'Jordan · Official Scientific Society'}
            </span>
          </div>

          <h1 className="hero-title" style={{
            fontSize: 'clamp(2rem, 5.5vw, 4.2rem)', fontWeight: 900,
            lineHeight: 1.1, letterSpacing: '-0.03em', marginBottom: '1.5rem',
          }}>
            {isAr ? 'مرحباً بكم في الجمعية الأردنية للشهب والنيازك' : 'Welcome to the Jordanian Society for Meteors and Meteorites!'}
          </h1>

          <p style={{ fontSize: 'clamp(1rem, 2vw, 1.2rem)', color: 'var(--text-secondary)', lineHeight: 1.85, maxWidth: '720px', margin: '0 auto 1.25rem', animation: 'hero-fade 0.8s 0.3s ease both' }}>
            {isAr ? 'نحن فخورون باختيارك الانضمام إلى رحلتنا العلمية لاستكشاف أسرار الفضاء وعالم الشهب والنيازك. تهدف جمعيتنا إلى نشر المعرفة الفلكية وتعزيز البحث العلمي في هذا المجال الرائع.' : 'We are proud that you have chosen to be part of our scientific journey to explore the mysteries of space and the world of meteors and meteorites. Our society aims to spread astronomical knowledge and promote scientific research in this fascinating field.'}
          </p>

          <p style={{ fontSize: 'clamp(1rem, 2vw, 1.2rem)', color: 'var(--text-secondary)', lineHeight: 1.85, maxWidth: '720px', margin: '0 auto 1.25rem', animation: 'hero-fade 0.8s 0.45s ease both' }}>
            {isAr ? 'سواء كنت باحثاً أو مهتماً بالفضاء أو هاوياً يسعى لاكتشاف أسرار الكون، ستجد في جمعيتنا بيئة داعمة للدراسة والتعلم والابتكار.' : 'Whether you are a researcher, a space enthusiast, or an amateur eager to uncover the secrets of the universe, you will find in our society a nurturing environment for study, learning, and innovation.'}
          </p>

          <p style={{ fontSize: 'clamp(1rem, 2vw, 1.2rem)', color: 'var(--text-secondary)', lineHeight: 1.85, maxWidth: '720px', margin: '0 auto 2.5rem', animation: 'hero-fade 0.8s 0.6s ease both' }}>
            {isAr ? 'نحن هنا لدعمك وتشجيعك على استكشاف الفضاء والتعرف على الظواهر الفلكية، فلا تتردد في المشاركة في فعالياتنا وأنشطتنا القادمة!' : "We are here to support and encourage you to explore space and learn about astronomical phenomena, so don't hesitate to participate in our upcoming events and activities!"}
          </p>

          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap', animation: 'hero-fade 0.8s 0.75s ease both' }}>
            <Link href={`/${locale}/registration`} className="btn-glow btn-primary" style={{ fontSize: '1rem', padding: '0.9rem 2.2rem' }}>
              {isAr ? '✦ انضم إلينا' : '✦ Join Us'}
            </Link>
            <button onClick={() => scrollTo('about')} className="btn-glow btn-secondary" style={{ fontSize: '1rem', padding: '0.9rem 2.2rem' }}>
              {isAr ? 'اعرف أكثر ↓' : 'Learn More ↓'}
            </button>
          </div>
        </div>

        <div style={{
          position: 'absolute', bottom: '2rem', left: '50%', transform: 'translateX(-50%)',
          display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.4rem',
          opacity: 0.4, animation: 'float 3s ease-in-out infinite',
        }}>
          <div style={{ width: '1px', height: '40px', background: 'linear-gradient(180deg, transparent, var(--accent-orange))' }} />
          <div style={{ width: '5px', height: '5px', borderRadius: '50%', background: 'var(--accent-orange)' }} />
        </div>
      </section>

      {/* ── ABOUT ── */}
      <section id="about" style={{ padding: '6rem 1.5rem 3rem', maxWidth: '960px', margin: '0 auto' }}>
        <div style={{ textAlign: isAr ? 'right' : 'left', marginBottom: '2.5rem' }}>
          <h2 className="section-title">{isAr ? 'عن الجمعية' : 'About the Society'}</h2>
          <div className="section-divider" />
        </div>
        <div className="card-warm" style={{ padding: '2.5rem' }}>
          <div style={{ fontSize: '2.5rem', marginBottom: '1.25rem' }}>🏛️</div>
          <p style={{ color: 'var(--text-secondary)', lineHeight: 1.9, fontSize: '1.05rem', marginBottom: '1.25rem', textAlign: isAr ? 'right' : 'left' }}>
            {isAr ? 'الجمعية الأردنية للشهب والنيازك هي منظمة علمية غير ربحية تأسست بهدف تعزيز الوعي الفلكي ونشر المعرفة العلمية المتعلقة بالشهب والنيازك في المملكة الأردنية الهاشمية والعالم العربي.' : 'The Jordanian Society for Meteors and Meteorites is a non-profit scientific organization founded with the aim of promoting astronomical awareness and spreading scientific knowledge related to meteors and meteorites in the Hashemite Kingdom of Jordan and the Arab world.'}
          </p>
          <p style={{ color: 'var(--text-secondary)', lineHeight: 1.9, fontSize: '1.05rem', marginBottom: '1.25rem', textAlign: isAr ? 'right' : 'left' }}>
            {isAr ? 'تضم الجمعية نخبة من العلماء والباحثين والمهتمين بعلم الفلك، وتسعى إلى بناء جسور التواصل العلمي بين الأردن والمجتمع الدولي من خلال الأبحاث المشتركة والمؤتمرات العلمية.' : 'The society brings together a distinguished group of scientists, researchers, and astronomy enthusiasts, and seeks to build bridges of scientific communication between Jordan and the international community through joint research and scientific conferences.'}
          </p>
          <p style={{ color: 'var(--text-secondary)', lineHeight: 1.9, fontSize: '1.05rem', textAlign: isAr ? 'right' : 'left' }}>
            {isAr ? 'كما تهتم الجمعية بتوثيق الأحداث الفلكية وجمع العينات العلمية وتحليلها، والمساهمة في إثراء قاعدة البيانات العالمية للنيازك.' : 'The society is also concerned with documenting astronomical events, collecting and analyzing scientific samples, and contributing to enriching the global meteorite database.'}
          </p>
        </div>
      </section>

      {/* ── GOALS ── */}
      <section id="goals" style={{ padding: '3rem 1.5rem', maxWidth: '960px', margin: '0 auto' }}>
        <div style={{ textAlign: isAr ? 'right' : 'left', marginBottom: '2.5rem' }}>
          <h2 className="section-title">{isAr ? 'أهدافنا' : 'Our Goals'}</h2>
          <div className="section-divider" />
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1.25rem' }}>
          {[
            { icon: '🔭', en: 'Promote scientific research in meteors and meteorites across Jordan and the Arab world.', ar: 'تعزيز البحث العلمي في مجال الشهب والنيازك في الأردن والعالم العربي.' },
            { icon: '📚', en: 'Spread astronomical awareness and education among all age groups in society.', ar: 'نشر الوعي الفلكي والتعليم الفلكي بين جميع الفئات العمرية في المجتمع.' },
            { icon: '🌍', en: 'Build international scientific partnerships and collaborate with global meteorite organizations.', ar: 'بناء شراكات علمية دولية والتعاون مع المنظمات العالمية المعنية بالنيازك.' },
            { icon: '🧪', en: 'Document and analyze meteorite falls in Jordan and preserve them for scientific study.', ar: 'توثيق وتحليل سقوط النيازك في الأردن والحفاظ عليها للدراسة العلمية.' },
            { icon: '👩‍🚀', en: 'Inspire the next generation of Jordanian scientists and space explorers.', ar: 'إلهام الجيل القادم من العلماء الأردنيين ورواد الفضاء.' },
            { icon: '📡', en: 'Organize public events, workshops, and meteor observation nights across the kingdom.', ar: 'تنظيم الفعاليات العامة وورش العمل وليالي رصد الشهب في أنحاء المملكة.' },
          ].map((goal, i) => (
            <div key={i} className="card-warm" style={{ padding: '1.75rem', textAlign: isAr ? 'right' : 'left' }}>
              <div style={{ fontSize: '2rem', marginBottom: '1rem' }}>{goal.icon}</div>
              <p style={{ color: 'var(--text-secondary)', lineHeight: 1.8, fontSize: '0.95rem' }}>
                {isAr ? goal.ar : goal.en}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ── PRESIDENT ── */}
      <section id="president" style={{ padding: '3rem 1.5rem', maxWidth: '960px', margin: '0 auto' }}>
        <div style={{ textAlign: isAr ? 'right' : 'left', marginBottom: '2.5rem' }}>
          <h2 className="section-title">{isAr ? 'كلمة الرئيس' : "President's Message"}</h2>
          <div className="section-divider" />
        </div>
        <div className="card-warm" style={{ padding: '2.5rem' }}>
          <div style={{ display: 'flex', flexDirection: isAr ? 'row-reverse' : 'row', gap: '2.5rem', flexWrap: 'wrap', alignItems: 'flex-start' }}>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.75rem', flexShrink: 0 }}>
              <div style={{ width: '140px', height: '140px', borderRadius: '50%', border: '3px solid rgba(232,85,10,0.35)', overflow: 'hidden', boxShadow: '0 0 30px rgba(232,85,10,0.2)' }}>
                <img src="/awni-Kh.jpg" alt="Dr. Awni Al-Khasawneh" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </div>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontWeight: 700, color: 'var(--text-primary)', fontSize: '1rem' }}>
                  {isAr ? 'د. عوني محمد الخصاونة' : 'Dr. Awni Al-Khasawneh'}
                </div>
                <div style={{ fontSize: '0.8rem', color: 'var(--accent-orange)', marginTop: '0.2rem', fontWeight: 500 }}>
                  {isAr ? 'رئيس الجمعية' : 'Society President'}
                </div>
              </div>
            </div>
            <div style={{ flex: 1, minWidth: '260px', textAlign: isAr ? 'right' : 'left' }}>
              <div style={{ fontSize: '3rem', color: 'rgba(232,85,10,0.2)', lineHeight: 1, marginBottom: '0.5rem', fontFamily: 'Georgia, serif' }}>"</div>
              <p style={{ color: 'var(--text-secondary)', lineHeight: 1.9, fontSize: '1.05rem', marginBottom: '1.25rem' }}>
                {isAr ? 'يسعدني أن أرحب بكم في الجمعية الأردنية للشهب والنيازك، هذا الصرح العلمي الذي يجمع شغف الاستكشاف مع صرامة البحث العلمي. إن بلادنا الأردن، بصحرائها الرحبة وسمائها الصافية، تمتلك إرثاً فريداً في رصد الظواهر الفلكية.' : 'It is my pleasure to welcome you to the Jordanian Society for Meteors and Meteorites — a scientific institution that combines the passion for exploration with the rigor of scientific research. Our country, Jordan, with its vast deserts and clear skies, possesses a unique heritage in observing astronomical phenomena.'}
              </p>
              <p style={{ color: 'var(--text-secondary)', lineHeight: 1.9, fontSize: '1.05rem', marginBottom: '1.25rem' }}>
                {isAr ? 'نسعى من خلال هذه الجمعية إلى أن نكون صوتاً علمياً أردنياً مسموعاً على الصعيد الدولي، وأن نُسهم في تطوير منظومة البحث العلمي الفلكي في المنطقة العربية بأسرها.' : 'Through this society, we strive to be a recognized Jordanian scientific voice on the international stage, and to contribute to the development of the astronomical research system across the entire Arab region.'}
              </p>
              <p style={{ color: 'var(--text-secondary)', lineHeight: 1.9, fontSize: '1.05rem' }}>
                {isAr ? 'أدعوكم جميعاً للمشاركة الفاعلة في أنشطتنا وفعالياتنا، فالعلم لا يزدهر إلا بالتعاون والحماس المشترك.' : 'I invite you all to actively participate in our activities and events, for science only flourishes through collaboration and shared enthusiasm.'}
              </p>
              <div style={{ fontSize: '3rem', color: 'rgba(232,85,10,0.2)', lineHeight: 1, marginTop: '0.5rem', fontFamily: 'Georgia, serif', textAlign: isAr ? 'left' : 'right' }}>"</div>
            </div>
          </div>
        </div>
      </section>

      {/* ── FOUNDERS ── */}
      <section id="founders" style={{ padding: '3rem 1.5rem 5rem', maxWidth: '960px', margin: '0 auto' }}>
        <div style={{ textAlign: isAr ? 'right' : 'left', marginBottom: '2.5rem' }}>
          <h2 className="section-title">{isAr ? 'المؤسسون' : 'Founders'}</h2>
          <div className="section-divider" />
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: '1.25rem' }}>
          {[
            { ar: 'الدكتور عوني محمد الخصاونة', en: 'Dr. Awni Mohammad Al-Khasawneh', title_ar: 'رئيس الجمعية', title_en: 'Society President' },
            { ar: 'الدكتور أحمد عبد الحليم الملاعبة', en: 'Dr. Ahmad Abd Al-Haleem Al-Malaabeh', title_ar: 'عضو مؤسس', title_en: 'Founding Member' },
            { ar: 'الدكتور سطام الشقور', en: 'Dr. Sattam Al-Shaqour', title_ar: 'عضو مؤسس', title_en: 'Founding Member' },
            { ar: 'الدكتور محمد الغرايبة', en: 'Dr. Mohammad Al-Gharaibeh', title_ar: 'عضو مؤسس', title_en: 'Founding Member' },
            { ar: 'الدكتور خالد الزواهرة', en: 'Dr. Khaled Al-Zawahira', title_ar: 'عضو مؤسس', title_en: 'Founding Member' },
            { ar: 'المهندسة تغريد القدحات', en: 'Eng. Taghrid Al-Qudahat', title_ar: 'عضو مؤسس', title_en: 'Founding Member' },
            { ar: 'الأستاذة والمدربة الفلكية دلال اللالا', en: 'Astronomical Trainer Dalal Al-Lala', title_ar: 'مدربة فلكية', title_en: 'Astronomical Trainer' },
            { ar: 'الأستاذة مجد محمد عبيدات', en: 'Ms. Majd Mohammad Obeidat', title_ar: 'عضو مؤسس', title_en: 'Founding Member' },
            { ar: 'المهندس صهيب جمعة العبادي', en: 'Eng. Sohaib Juma Al-Abadi', title_ar: 'عضو مؤسس', title_en: 'Founding Member' },
            { ar: 'الدكتور معتصم السليحات', en: 'Dr. Moatasem Al-Sulehat', title_ar: 'عضو مؤسس', title_en: 'Founding Member' },
            { ar: 'الدكتورة ديالا مجاهد طنينة', en: 'Dr. Diala Mujahid Taneeneh', title_ar: 'عضو مؤسس', title_en: 'Founding Member' },
            { ar: 'الدكتورة ايمان محادين', en: 'Dr. Iman Mahadeen', title_ar: 'عضو مؤسس', title_en: 'Founding Member' },
          ].map((founder, i) => (
            <div key={i} className="card-warm" style={{ padding: '1.5rem', textAlign: 'center' }}>
              <div style={{
                width: '56px', height: '56px', borderRadius: '50%',
                border: '2px solid rgba(232,85,10,0.25)',
                background: 'linear-gradient(135deg, rgba(232,85,10,0.1), rgba(200,57,30,0.05))',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                margin: '0 auto 1rem',
                color: 'var(--accent-orange)',
              }}>
                <svg xmlns="http://www.w3.org/2000/svg" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="8" r="4"/>
                  <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7"/>
                </svg>
              </div>
              <div style={{ fontWeight: 700, color: 'var(--text-primary)', fontSize: '0.88rem', marginBottom: '0.35rem', lineHeight: 1.4 }}>
                {isAr ? founder.ar : founder.en}
              </div>
              <div style={{ fontSize: '0.75rem', color: 'var(--accent-orange)', fontWeight: 500 }}>
                {isAr ? founder.title_ar : founder.title_en}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── RECENT FEED ── */}
      <div style={{ borderTop: '1px solid rgba(30,45,61,0.6)' }}>
        <RecentSection titleEn="Latest News" titleAr="آخر الأخبار" icon="📡" table="news" href={`/${locale}/news`} isAr={isAr} />
        <RecentSection titleEn="Latest Articles" titleAr="أحدث المقالات" icon="📰" table="articles" href={`/${locale}/articles`} isAr={isAr} />
        <RecentSection titleEn="Latest Research" titleAr="أحدث الأبحاث" icon="🔬" table="research" href={`/${locale}/research`} isAr={isAr} />
      </div>
    </>
  );
}
