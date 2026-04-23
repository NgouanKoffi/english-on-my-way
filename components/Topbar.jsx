'use client';

import { useEffect, useRef, useState } from 'react';
import { useTranslation } from '@/components/LanguageProvider';

export default function Topbar() {
  const { t, locale, setLocale } = useTranslation();
  const [open, setOpen] = useState(false);
  const navRef = useRef(null);
  const burgerRef = useRef(null);

  useEffect(() => {
    const onDocClick = (e) => {
      if (!navRef.current || !burgerRef.current) return;
      if (!navRef.current.contains(e.target) && !burgerRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener('click', onDocClick);
    return () => document.removeEventListener('click', onDocClick);
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute('data-topbar', 'hero');
  }, []);

  return (
    <header className="topbar">
      <a href="#" className="logo">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/logo.jpeg" alt="English on my way" className="logo-img" />
        <span className="logo-text">
          <span className="logo-name">English on my way</span>
          <span className="logo-sub">{t('logoSub')}</span>
        </span>
      </a>

      <div className={`nav-backdrop ${open ? 'open' : ''}`} onClick={() => setOpen(false)}></div>

      <nav className={`nav ${open ? 'open' : ''}`} ref={navRef}>
        <button
          type="button"
          className="nav-close"
          onClick={() => setOpen(false)}
          aria-label="Close menu"
        >
          <i className="fa-solid fa-xmark"></i>
        </button>

        <a className="nav-pill active" href="#about" onClick={() => setOpen(false)}>{t('navAbout')}</a>
        <a href="#formations" onClick={() => setOpen(false)}>{t('navCourses')}</a>
        <a href="#niveaux" onClick={() => setOpen(false)}>{t('navLevels')}</a>
        <a href="#free" onClick={() => setOpen(false)}>{t('navFree')}</a>
        <a href="#avis" onClick={() => setOpen(false)}>{t('navReviews')}</a>
        <a href="#contact" onClick={() => setOpen(false)}>{t('navContact')}</a>

        <div className="nav-socials">
          <a className="fsoc" href="#" aria-label="Facebook"><i className="fa-brands fa-facebook-f"></i></a>
          <a className="fsoc" href="#" aria-label="Instagram"><i className="fa-brands fa-instagram"></i></a>
          <a className="fsoc" href="#" aria-label="TikTok"><i className="fa-brands fa-tiktok"></i></a>
          <a className="fsoc" href="https://wa.me/33600000000" aria-label="WhatsApp"><i className="fa-brands fa-whatsapp"></i></a>
        </div>
      </nav>

      <div className="top-right">
        <div className="socials">
          <a className="soc" href="#" aria-label="Facebook"><i className="fa-brands fa-facebook-f"></i></a>
          <a className="soc" href="#" aria-label="Instagram"><i className="fa-brands fa-instagram"></i></a>
          <a className="soc" href="#" aria-label="TikTok"><i className="fa-brands fa-tiktok"></i></a>
        </div>

        <div className="lang-switch" role="group" aria-label="Language">
          <button
            type="button"
            className={`lang-btn ${locale === 'fr' ? 'active' : ''}`}
            onClick={() => setLocale('fr')}
          >
            FR
          </button>
          <button
            type="button"
            className={`lang-btn ${locale === 'en' ? 'active' : ''}`}
            onClick={() => setLocale('en')}
          >
            EN
          </button>
        </div>


        <button
          ref={burgerRef}
          className="burger"
          aria-label="Menu"
          onClick={(e) => { e.stopPropagation(); setOpen((o) => !o); }}
        >
          <i className="fa-solid fa-bars"></i>
        </button>
      </div>
    </header>
  );
}
