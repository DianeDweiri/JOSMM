'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useLocale, useTranslations } from 'next-intl';
import { Menu, X, ChevronDown, Globe } from 'lucide-react';
import ThemeToggle from '@/components/ThemeToggle';

export default function Navbar() {
  const t = useTranslations('nav');
  const locale = useLocale();
  const otherLocale = locale === 'en' ? 'ar' : 'en';
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [aboutOpen, setAboutOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const aboutLinks = [
    { key: 'aboutSub.about', href: `/${locale}#about` },
    { key: 'aboutSub.goals', href: `/${locale}#goals` },
    { key: 'aboutSub.president', href: `/${locale}#president` },
    { key: 'aboutSub.founders', href: `/${locale}#founders` },
    { key: 'aboutSub.board', href: `/${locale}#board` },
  ];

  const navLinks = [
    { key: 'articles', href: `/${locale}/articles` },
    { key: 'news', href: `/${locale}/news` },
    { key: 'research', href: `/${locale}/research` },
    { key: 'registration', href: `/${locale}/registration` },
    { key: 'contact', href: `/${locale}/contact` },
  ];

  return (
    <nav style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
      transition: 'all 0.4s ease',
      background: '#0a0a0a',
      backdropFilter: scrolled ? 'blur(20px)' : 'none',
      borderBottom: scrolled ? '1px solid rgba(232,85,10,0.25)' : '1px solid rgba(255,255,255,0.08)',
      padding: scrolled ? '0.5rem 0' : '0.85rem 0',
    }}>
      <div style={{
        maxWidth: '1280px', margin: '0 auto', padding: '0 1rem',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.5rem',
        width: '100%', boxSizing: 'border-box',
      }}>

        {/* Logo */}
        <Link href={`/${locale}`} style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', textDecoration: 'none', flexShrink: 1, minWidth: 0, overflow: 'hidden' }}>
          <div style={{
            width: '62px', height: '62px', borderRadius: '50%', overflow: 'hidden', flexShrink: 0,
            background: 'rgba(255,255,255,0.95)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            padding: '6px',
          }}>
            <img src="/JO.svg.png"
              alt="JOSMM Logo" style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.1rem' }}>
            <span style={{ fontWeight: 800, fontSize: '0.82rem', color: '#ffffff', lineHeight: 1.2 }}>
              Jordanian Society for Meteors and Meteorites
            </span>
            <span style={{ fontWeight: 700, fontSize: '0.78rem', color: 'var(--accent-orange)', lineHeight: 1.2, fontFamily: 'var(--font-ar)' }}>
              الجمعية الأردنية للشهب والنيازك
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <div className="desktop-nav" style={{ display: 'flex', alignItems: 'center', gap: '0.1rem' }}>
          <Link href={`/${locale}`} className="nav-link">{t('home')}</Link>

          {/* About Dropdown */}
          <div style={{ position: 'relative' }}
            onMouseEnter={() => setAboutOpen(true)}
            onMouseLeave={() => setAboutOpen(false)}
          >
            <button className="nav-link" style={{ display: 'flex', alignItems: 'center', gap: '0.3rem', color: '#ffffff' }}>
              {t('about')}
              <ChevronDown size={14} style={{ transition: 'transform 0.3s', transform: aboutOpen ? 'rotate(180deg)' : 'rotate(0deg)' }} />
            </button>
            <div style={{
              position: 'absolute', top: 'calc(100% - 4px)',
              [locale === 'ar' ? 'right' : 'left']: 0,
              background: 'var(--dropdown-bg)',
              border: '1px solid rgba(232,85,10,0.18)', borderRadius: '0.85rem',
              padding: '0.75rem 0.4rem 0.4rem', minWidth: '210px',
              backdropFilter: 'blur(20px)',
              boxShadow: '0 25px 60px rgba(0,0,0,0.7)',
              zIndex: 200,
              transition: 'all 0.3s cubic-bezier(0.34,1.56,0.64,1)',
              opacity: aboutOpen ? 1 : 0,
              transform: aboutOpen ? 'translateY(0) scale(1)' : 'translateY(-8px) scale(0.97)',
              pointerEvents: aboutOpen ? 'all' : 'none',
            }}>
              {aboutLinks.map(({ key, href }) => (
                <Link key={key} href={href} style={{
                  display: 'block', padding: '0.6rem 0.9rem',
                  color: 'var(--dropdown-text)', textDecoration: 'none',
                  fontSize: '0.875rem', borderRadius: '0.5rem', transition: 'all 0.2s ease',
                }}
                  onMouseEnter={e => {
                    (e.currentTarget as HTMLElement).style.background = 'rgba(232,85,10,0.1)';
                    (e.currentTarget as HTMLElement).style.color = '#e8550a';
                    (e.currentTarget as HTMLElement).style.paddingLeft = '1.2rem';
                  }}
                  onMouseLeave={e => {
                    (e.currentTarget as HTMLElement).style.background = 'transparent';
                    (e.currentTarget as HTMLElement).style.color = 'var(--dropdown-text)';
                    (e.currentTarget as HTMLElement).style.paddingLeft = '0.9rem';
                  }}
                >
                  {t(key as any)}
                </Link>
              ))}
            </div>
          </div>

          {navLinks.map(({ key, href }) => (
            <Link key={key} href={href} className="nav-link">{t(key as any)}</Link>
          ))}

          {/* Sky Map CTA */}
          <Link href={`/${locale}/skymap`} className="btn-glow btn-primary"
            style={{ fontSize: '0.82rem', padding: '0.5rem 1.1rem', marginLeft: '0.5rem' }}>
            {t('skymap')}
          </Link>

          <span style={{ marginLeft: '0.25rem', display: 'flex' }}><ThemeToggle /></span>

          {/* Language switcher */}
          <Link href={`/${otherLocale}`} style={{
            display: 'flex', alignItems: 'center', gap: '0.3rem',
            color: '#ffffff', textDecoration: 'none',
            fontSize: '0.85rem', fontWeight: 600, padding: '0.4rem 0.75rem',
            borderRadius: '9999px', border: '1px solid rgba(255,255,255,0.3)',
            transition: 'all 0.3s ease', marginLeft: '0.25rem',
          }}
            onMouseEnter={e => {
              (e.currentTarget as HTMLElement).style.background = 'rgba(232,85,10,0.1)';
              (e.currentTarget as HTMLElement).style.borderColor = 'rgba(232,85,10,0.6)';
              (e.currentTarget as HTMLElement).style.color = '#e8550a';
            }}
            onMouseLeave={e => {
              (e.currentTarget as HTMLElement).style.background = 'transparent';
              (e.currentTarget as HTMLElement).style.borderColor = 'rgba(255,255,255,0.3)';
              (e.currentTarget as HTMLElement).style.color = '#ffffff';
            }}
          >
            <Globe size={14} />
            {otherLocale === 'ar' ? 'العربية' : 'English'}
          </Link>
        </div>

        {/* Mobile button */}
        <button onClick={() => setMenuOpen(!menuOpen)} className="mobile-menu-btn"
          style={{ background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.25)', borderRadius: '0.6rem', color: '#ffffff', cursor: 'pointer', padding: '0.5rem', flexShrink: 0, zIndex: 150, position: 'relative' }}>
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div style={{
          position: 'absolute',
          top: '100%',
          left: 0,
          right: 0,
          width: '100%',
          background: '#0a0a0a', backdropFilter: 'blur(20px)',
          borderTop: '1px solid rgba(255,255,255,0.1)',
          padding: '1rem 1.5rem 1.5rem',
          display: 'flex', flexDirection: 'column', gap: '0.1rem',
          animation: 'slide-up 0.3s ease forwards',
          zIndex: 99,
          maxHeight: '80vh',
          overflowY: 'auto',
          boxSizing: 'border-box',
        }}>
          {[
            { label: t('home'), href: `/${locale}` },
            { label: t('aboutSub.about'), href: `/${locale}#about` },
            { label: t('aboutSub.goals'), href: `/${locale}#goals` },
            { label: t('aboutSub.president'), href: `/${locale}#president` },
            { label: t('aboutSub.founders'), href: `/${locale}#founders` },
            { label: t('aboutSub.board'), href: `/${locale}#board` },
            { label: t('articles'), href: `/${locale}/articles` },
            { label: t('news'), href: `/${locale}/news` },
            { label: t('research'), href: `/${locale}/research` },
            { label: t('registration'), href: `/${locale}/registration` },
            { label: t('contact'), href: `/${locale}/contact` },
          ].map(({ label, href }) => (
            <Link key={href} href={href} onClick={() => setMenuOpen(false)} style={{
              display: 'block', padding: '0.8rem 0.5rem',
              color: 'rgba(255,255,255,0.9)', textDecoration: 'none',
              fontSize: '1rem', borderBottom: '1px solid rgba(255,255,255,0.08)',
            }}>{label}</Link>
          ))}
          <div style={{ marginTop: '1rem', display: 'flex', gap: '0.75rem' }}>
            <ThemeToggle />
            <Link href={`/${locale}/skymap`} className="btn-glow btn-primary"
              style={{ fontSize: '0.9rem', flex: 1, justifyContent: 'center' }} onClick={() => setMenuOpen(false)}>
              {t('skymap')}
            </Link>
            <Link href={`/${otherLocale}`} style={{
              display: 'flex', alignItems: 'center', gap: '0.3rem',
              color: 'var(--accent-orange)', textDecoration: 'none',
              fontSize: '0.85rem', fontWeight: 600, padding: '0.5rem 1rem',
              borderRadius: '9999px', border: '1px solid rgba(232,85,10,0.3)',
            }}>
              <Globe size={14} />
              {otherLocale === 'ar' ? 'العربية' : 'English'}
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
