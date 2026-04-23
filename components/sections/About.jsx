'use client';

import { useTranslation } from '@/components/LanguageProvider';
import Reveal from '@/components/Reveal';

export default function About() {
  const { t } = useTranslation();

  return (
    <section id="about" className="section section-about" data-theme="light">
      <div className="section-inner">
        <div className="about-bento">
          <Reveal direction="up" className="ab-card ab-hero">
            <span className="kicker on-dark">{t('aboutKicker')}</span>
            <h2 className="ab-title">{t('aboutTitle')}</h2>
            <p className="ab-p">{t('aboutP1')}</p>
            <a className="btn-primary" href="#formations">
              {t('aboutCta')}
              <i className="fa-solid fa-arrow-right"></i>
            </a>
            <i className="fa-solid fa-graduation-cap ab-deco"></i>
          </Reveal>

          <Reveal direction="left" delay={100} className="ab-card ab-highlight">
            <i className="fa-solid fa-quote-left ab-qicon"></i>
            <p className="ab-quote">{t('aboutHighlight')}</p>
          </Reveal>

          <Reveal direction="up" delay={150} className="ab-card ab-stat ab-stat-1">
            <strong>{t('aboutStat1Num')}</strong>
            <span>{t('aboutStat1Lbl')}</span>
            <i className="fa-solid fa-user-graduate"></i>
          </Reveal>

          <Reveal direction="up" delay={220} className="ab-card ab-stat ab-stat-2">
            <strong>{t('aboutStat2Num')}</strong>
            <span>{t('aboutStat2Lbl')}</span>
            <i className="fa-solid fa-award"></i>
          </Reveal>

          <Reveal direction="up" delay={290} className="ab-card ab-stat ab-stat-3">
            <strong>{t('aboutStat3Num')}</strong>
            <span>{t('aboutStat3Lbl')}</span>
            <i className="fa-solid fa-heart"></i>
          </Reveal>

          <Reveal direction="right" delay={180} className="ab-card ab-feat ab-feat-1">
            <div className="ab-feat-ico"><i className="fa-solid fa-bolt"></i></div>
            <h3>{t('aboutFeat1Title')}</h3>
            <p>{t('aboutFeat1Desc')}</p>
          </Reveal>

          <Reveal direction="right" delay={260} className="ab-card ab-feat ab-feat-2">
            <div className="ab-feat-ico"><i className="fa-solid fa-user-tie"></i></div>
            <h3>{t('aboutFeat2Title')}</h3>
            <p>{t('aboutFeat2Desc')}</p>
          </Reveal>

          <Reveal direction="right" delay={340} className="ab-card ab-feat ab-feat-3">
            <div className="ab-feat-ico"><i className="fa-solid fa-route"></i></div>
            <h3>{t('aboutFeat3Title')}</h3>
            <p>{t('aboutFeat3Desc')}</p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
