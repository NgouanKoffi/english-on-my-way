'use client';

import { useTranslation } from '@/components/LanguageProvider';
import Reviews from '@/components/Reviews';

export default function HeroLeft() {
  const { t } = useTranslation();
  const lead = t('leadText');

  return (
    <div className="hero-left">
      <div className="zigzag" aria-hidden="true"></div>

      <h1>
        <span className="h-line">{t('h1Line1')}</span>
        <span className="h-line">
          {t('h1Pour')} <span className="hl-word">{t('h1Votre')}</span>
          <i className="fa-regular fa-heart hearts h1"></i>
          <i className="fa-regular fa-heart hearts h2"></i>
        </span>
        <span className="h-line lime">{t('h1Line3')}</span>
      </h1>

      <p className="lead">
        {Array.isArray(lead)
          ? lead.map((line, i) => (
              <span key={i}>{line}{i < lead.length - 1 && <br />}</span>
            ))
          : lead}
      </p>

      <a className="cta-level" href="#">
        <span>{t('ctaLevel')}</span>
        <span className="cta-arrow"><i className="fa-solid fa-arrow-up"></i></span>
      </a>

      <Reviews />
    </div>
  );
}
