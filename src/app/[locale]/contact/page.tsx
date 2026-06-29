'use client';

import { useLocale } from 'next-intl';
import { FaMapMarkerAlt, FaPhone, FaEnvelope, FaFacebook } from 'react-icons/fa';
import { FiUser } from 'react-icons/fi';

export default function ContactPage() {
  const locale = useLocale();
  const isAr = locale === 'ar';

  const contacts = [
    {
      icon: <FiUser size={22} />,
      labelEn: 'Contact Person',
      labelAr: 'الشخص المسؤول',
      valueEn: 'Dr. Awni Mohammad Al-Khasawneh',
      valueAr: 'الدكتور عوني محمد الخصاونة',
      href: null,
    },
    {
      icon: <FaPhone size={20} />,
      labelEn: 'Mobile',
      labelAr: 'جوال',
      valueEn: '+962 79 507 0941',
      valueAr: '962795070941+',
      href: 'tel:+962795070941',
    },
    {
      icon: <FaEnvelope size={20} />,
      labelEn: 'Email',
      labelAr: 'البريد الإلكتروني',
      valueEn: 'Kawni@yahoo.com',
      valueAr: 'Kawni@yahoo.com',
      href: 'mailto:Kawni@yahoo.com',
    },
    {
      icon: <FaFacebook size={22} />,
      labelEn: 'Facebook',
      labelAr: 'فيسبوك',
      valueEn: 'JOSMM Official Page',
      valueAr: 'الصفحة الرسمية للجمعية',
      href: 'https://web.facebook.com/profile.php?id=61585598026490',
    },
  ];

  return (
    <main style={{ minHeight: '100vh', padding: '8rem 1.5rem 6rem', maxWidth: '1000px', margin: '0 auto' }}>
      <style>{`
        @keyframes hero-fade {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .contact-card { animation: hero-fade 0.5s ease both; }
        .contact-link:hover .contact-icon-wrap {
          background: rgba(232,85,10,0.15) !important;
          border-color: rgba(232,85,10,0.45) !important;
        }
        .contact-link:hover .contact-value {
          color: var(--accent-orange) !important;
        }
      `}</style>

      {/* Header */}
      <div style={{ marginBottom: '3.5rem', textAlign: isAr ? 'right' : 'left' }}>
        <h1 className="section-title">{isAr ? 'تواصل معنا' : 'Contact Us'}</h1>
        <div className="section-divider" />
        <p style={{ color: 'var(--text-muted)', marginTop: '1rem', fontSize: '1rem', lineHeight: 1.7 }}>
          {isAr
            ? 'نحن هنا للإجابة على استفساراتكم ومساعدتكم في الانضمام إلى عائلة الجمعية'
            : 'We are here to answer your inquiries and help you join the society family'}
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: '2rem', alignItems: 'start' }}>

        {/* Contact Cards */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {contacts.map((c, i) => {
            const inner = (
              <div className="contact-link card-warm" style={{
                padding: '1.4rem 1.6rem',
                display: 'flex',
                alignItems: 'center',
                gap: '1.1rem',
                flexDirection: isAr ? 'row-reverse' : 'row',
                textDecoration: 'none',
                cursor: c.href ? 'pointer' : 'default',
                animationDelay: `${i * 0.1}s`,
              }}>
                {/* Icon */}
                <div className="contact-icon-wrap" style={{
                  width: '46px', height: '46px', borderRadius: '0.75rem',
                  background: 'rgba(232,85,10,0.07)',
                  border: '1px solid rgba(232,85,10,0.18)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  color: 'var(--accent-orange)', flexShrink: 0,
                  transition: 'all 0.25s ease',
                }}>
                  {c.icon}
                </div>

                {/* Text */}
                <div style={{ textAlign: isAr ? 'right' : 'left', flex: 1 }}>
                  <div style={{ fontSize: '0.73rem', color: 'var(--text-muted)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '0.25rem' }}>
                    {isAr ? c.labelAr : c.labelEn}
                  </div>
                  <div className="contact-value" style={{
                    color: 'var(--text-primary)', fontWeight: 600, fontSize: '0.95rem',
                    transition: 'color 0.25s ease',
                    direction: c.href?.startsWith('tel') ? 'ltr' : 'inherit',
                  }}>
                    {isAr ? c.valueAr : c.valueEn}
                  </div>
                </div>

                {/* Arrow */}
                {c.href && (
                  <div style={{ color: 'var(--text-muted)', fontSize: '0.9rem', flexShrink: 0 }}>
                    {isAr ? '←' : '→'}
                  </div>
                )}
              </div>
            );

            return c.href ? (
              <a key={i} href={c.href} target={c.href.startsWith('http') ? '_blank' : '_self'}
                rel="noopener noreferrer" style={{ textDecoration: 'none' }} className="contact-card">
                {inner}
              </a>
            ) : (
              <div key={i} className="contact-card">{inner}</div>
            );
          })}
        </div>

        {/* Map */}
        <div className="card-warm contact-card" style={{ overflow: 'hidden', padding: 0, animationDelay: '0.4s' }}>
          {/* Map header */}
          <div style={{
            padding: '1.1rem 1.6rem',
            borderBottom: '1px solid rgba(30,45,61,0.8)',
            display: 'flex', alignItems: 'center',
            gap: '0.6rem',
            flexDirection: isAr ? 'row-reverse' : 'row',
          }}>
            <div style={{
              width: '34px', height: '34px', borderRadius: '0.6rem',
              background: 'rgba(232,85,10,0.07)',
              border: '1px solid rgba(232,85,10,0.18)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              color: 'var(--accent-orange)',
            }}>
              <FaMapMarkerAlt size={16} />
            </div>
            <div style={{ textAlign: isAr ? 'right' : 'left' }}>
              <div style={{ fontSize: '0.73rem', color: 'var(--text-muted)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                {isAr ? 'الموقع' : 'Location'}
              </div>
              <div style={{ color: 'var(--text-primary)', fontWeight: 600, fontSize: '0.9rem' }}>
                {isAr ? 'الأردن، عمّان' : 'Amman, Jordan'}
              </div>
            </div>
          </div>

          {/* Embedded map */}
          <iframe
            src="https://maps.google.com/maps?ll=31.988948,35.887706&z=15&t=m&hl=en-US&gl=US&mapclient=embed&cid=17081280194016359707&output=embed"
            width="100%"
            height="340"
            style={{ border: 'none', display: 'block', filter: 'invert(0.85) hue-rotate(180deg) saturate(0.7)' }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />

          {/* Open in maps link */}
          <a
            href="https://maps.google.com/maps?ll=31.988948,35.887706&z=15&t=m&hl=en-US&gl=US&mapclient=embed&cid=17081280194016359707"
            target="_blank" rel="noopener noreferrer"
            style={{
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              gap: '0.5rem', padding: '0.9rem',
              color: 'var(--accent-orange)', fontSize: '0.85rem', fontWeight: 600,
              textDecoration: 'none',
              borderTop: '1px solid rgba(30,45,61,0.8)',
              transition: 'background 0.2s ease',
            }}
            onMouseEnter={e => (e.currentTarget.style.background = 'rgba(232,85,10,0.05)')}
            onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}
          >
            <FaMapMarkerAlt size={14} />
            {isAr ? 'فتح في خرائط جوجل' : 'Open in Google Maps'}
          </a>
        </div>
      </div>
    </main>
  );
}
