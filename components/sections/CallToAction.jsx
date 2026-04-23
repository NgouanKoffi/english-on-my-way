'use client';

import { useTranslation } from '@/components/LanguageProvider';
import Reveal from '@/components/Reveal';

export default function CallToAction() {
  const { t } = useTranslation();

  return (
    <section id="contact" className="section section-cta" data-theme="light">
      <div className="section-inner">
        <div className="cta-bento">
          <Reveal direction="up" className="cta-card cta-main">
            <span className="kicker on-dark">{t('ctaKicker')}</span>
            <h2 className="cta-title">{t('ctaTitle')}</h2>
            <p className="cta-p">{t('ctaSub')}</p>
            <a
              className="btn-wa"
              href="https://wa.me/33600000000"
              target="_blank"
              rel="noopener noreferrer"
            >
              <i className="fa-brands fa-whatsapp"></i>
              {t('ctaWhatsapp')}
            </a>
            <span className="cta-note">{t('ctaSecond')}</span>
          </Reveal>

          <Reveal direction="left" delay={120} className="cta-card cta-big">
            <span className="cta-big-num">{t('ctaBigStat')}</span>
            <span className="cta-big-lbl">{t('ctaBigLbl')}</span>
            <i className="fa-solid fa-gift cta-big-ico"></i>
          </Reveal>

          <Reveal direction="up" delay={150} className="cta-card cta-way cta-way-wa">
            <div className="cta-way-ico"><i className="fa-brands fa-whatsapp"></i></div>
            <div>
              <h4>{t('ctaWay1Title')}</h4>
              <p>{t('ctaWay1Sub')}</p>
            </div>
            <a href="https://wa.me/33600000000" className="cta-way-link" aria-label="WhatsApp">
              <i className="fa-solid fa-arrow-up-right-from-square"></i>
            </a>
          </Reveal>

          <Reveal direction="up" delay={210} className="cta-card cta-way cta-way-phone">
            <div className="cta-way-ico"><i className="fa-solid fa-phone"></i></div>
            <div>
              <h4>{t('ctaWay2Title')}</h4>
              <p>{t('ctaWay2Sub')}</p>
            </div>
            <a href="tel:+33600000000" className="cta-way-link" aria-label="Phone">
              <i className="fa-solid fa-arrow-up-right-from-square"></i>
            </a>
          </Reveal>

          <Reveal direction="up" delay={270} className="cta-card cta-way cta-way-mail">
            <div className="cta-way-ico"><i className="fa-solid fa-envelope"></i></div>
            <div>
              <h4>{t('ctaWay3Title')}</h4>
              <p>{t('ctaWay3Sub')}</p>
            </div>
            <a href="mailto:hello@englishonmyway.com" className="cta-way-link" aria-label="Email">
              <i className="fa-solid fa-arrow-up-right-from-square"></i>
            </a>
          </Reveal>

          <Reveal direction="up" delay={330} className="cta-card cta-way cta-way-place">
            <div className="cta-way-ico"><i className="fa-solid fa-location-dot"></i></div>
            <div>
              <h4>{t('ctaWay4Title')}</h4>
              <p>{t('ctaWay4Sub')}</p>
            </div>
            <a href="#" className="cta-way-link" aria-label="Map">
              <i className="fa-solid fa-arrow-up-right-from-square"></i>
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
