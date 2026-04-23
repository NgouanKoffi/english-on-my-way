'use client';

import { useTranslation } from '@/components/LanguageProvider';
import Reveal from '@/components/Reveal';

export default function Owner() {
  const { t } = useTranslation();

  return (
    <section id="founder" className="section section-owner" data-theme="light">
      <div className="section-inner">
        <div className="owner-grid">
          <Reveal direction="left" className="owner-photo-wrap">
            <div className="owner-photo-frame">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/images/proprietaire.jpg" alt={t('ownerName')} className="owner-photo" />
              <div className="owner-photo-badge">
                <i className="fa-solid fa-check"></i>
                <span>{t('ownerCred1')}</span>
              </div>
              <div className="owner-photo-ribbon">
                <i className="fa-solid fa-book-open"></i>
                {t('ownerCred2')}
              </div>
            </div>
            <div className="owner-shape owner-shape-1"></div>
            <div className="owner-shape owner-shape-2"></div>
          </Reveal>

          <div className="owner-copy">
            <Reveal direction="up"><span className="kicker">{t('ownerKicker')}</span></Reveal>
            <Reveal direction="up" delay={80}>
              <h2 className="section-title" style={{ textAlign: 'left' }}>{t('ownerTitle')}</h2>
            </Reveal>
            <Reveal direction="up" delay={140}>
              <div className="owner-id">
                <strong>{t('ownerName')}</strong>
                <span>{t('ownerRole')}</span>
              </div>
            </Reveal>
            <Reveal direction="up" delay={200}>
              <p className="owner-bio">{t('ownerBio')}</p>
            </Reveal>

            <Reveal direction="up" delay={260} className="owner-quote">
              <i className="fa-solid fa-quote-left"></i>
              <p>{t('ownerQuote')}</p>
            </Reveal>

            <Reveal direction="up" delay={340} className="owner-creds">
              <div className="owner-cred">
                <i className="fa-solid fa-certificate"></i>
                <span>{t('ownerCred1')}</span>
              </div>
              <div className="owner-cred">
                <i className="fa-solid fa-chalkboard-user"></i>
                <span>{t('ownerCred2')}</span>
              </div>
              <div className="owner-cred">
                <i className="fa-solid fa-language"></i>
                <span>{t('ownerCred3')}</span>
              </div>
            </Reveal>

            <Reveal direction="up" delay={420}>
              <a className="btn-primary" href="#contact">
                {t('ownerCta')} <i className="fa-solid fa-arrow-right"></i>
              </a>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
