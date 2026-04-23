'use client';

import { useState } from 'react';
import { useTranslation } from '@/components/LanguageProvider';

export default function Footer() {
  const { t } = useTranslation();
  const [email, setEmail] = useState('');
  const year = new Date().getFullYear();
  const addr = t('footerContactAddr');

  const submit = (e) => {
    e.preventDefault();
    console.log('newsletter', email);
    setEmail('');
  };

  return (
    <footer className="site-footer" data-theme="dark">
      <div className="footer-inner">
        <div className="footer-grid">
          <div className="footer-col col-newsletter">
            <h4>{t('footerNewsletterTitle')}</h4>
            <p className="col-sub">{t('footerNewsletterSub')}</p>
            <form className="newsletter-form" onSubmit={submit}>
              <input
                type="email"
                placeholder={t('footerNewsletterPlaceholder')}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <button type="submit">
                {t('footerNewsletterBtn')} <i className="fa-solid fa-paper-plane"></i>
              </button>
            </form>
          </div>

          <div className="footer-col">
            <h4>{t('footerTermsTitle')}</h4>
            <ul className="promise-list">
              <li><i className="fa-solid fa-gift"></i> {t('footerTerms1')}</li>
              <li><i className="fa-solid fa-shield-halved"></i> {t('footerTerms2')}</li>
              <li><i className="fa-solid fa-certificate"></i> {t('footerTerms3')}</li>
            </ul>

            <div className="follow-block">
              <span className="follow-label">{t('footerFollow')}</span>
              <div className="follow-icons">
                <a href="#" aria-label="Facebook" className="fsoc"><i className="fa-brands fa-facebook-f"></i></a>
                <a href="#" aria-label="Instagram" className="fsoc"><i className="fa-brands fa-instagram"></i></a>
                <a href="#" aria-label="TikTok" className="fsoc"><i className="fa-brands fa-tiktok"></i></a>
                <a href="https://wa.me/33600000000" aria-label="WhatsApp" className="fsoc"><i className="fa-brands fa-whatsapp"></i></a>
              </div>
            </div>
          </div>

          <div className="footer-col">
            <h4>{t('footerInfoTitle')}</h4>
            <a href="#">{t('footerInfoFaq')}</a>
            <a href="#about">{t('footerInfoAbout')}</a>
            <a href="#">{t('footerInfoLegal')}</a>
            <a href="#">{t('footerInfoPrivacy')}</a>

            <div className="col-phone-email">
              <a href="tel:+33600000000"><i className="fa-solid fa-phone"></i> +33 6 00 00 00 00</a>
              <a href="mailto:hello@englishonmyway.com"><i className="fa-solid fa-envelope"></i> hello@englishonmyway.com</a>
            </div>
          </div>

          <div className="footer-col">
            <h4>{t('footerContactTitle')}</h4>
            <div className="contact-block">
              <strong>{t('footerContactCo')}</strong>
              <span className="contact-sub">{t('footerContactNum')} : {t('footerContactNumVal')}</span>
            </div>
            <div className="contact-block">
              <strong>{t('footerContactHead')}</strong>
              {Array.isArray(addr) ? addr.map((l, i) => (
                <span key={i} className="contact-sub">{l}</span>
              )) : <span className="contact-sub">{addr}</span>}
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <div className="footer-bottom-left">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/logo.jpeg" alt="" className="footer-logo-tiny" />
            <span>© {year} English on my way. {t('footerRights')}</span>
          </div>
          <div className="footer-bottom-langs">
            <span title="Français" role="img" aria-label="FR">🇫🇷</span>
            <span title="English" role="img" aria-label="EN">🇬🇧</span>
            <span title="Côte d'Ivoire" role="img" aria-label="CI">🇨🇮</span>
            <span title="USA" role="img" aria-label="US">🇺🇸</span>
          </div>
          <span className="footer-made">{t('footerMade')}</span>
        </div>
      </div>
    </footer>
  );
}
