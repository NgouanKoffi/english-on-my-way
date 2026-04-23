'use client';

import { useTranslation } from '@/components/LanguageProvider';
import Reveal from '@/components/Reveal';

const levels = [
  { key: 1, ico: 'fa-solid fa-seedling' },
  { key: 2, ico: 'fa-solid fa-rocket'   },
  { key: 3, ico: 'fa-solid fa-crown'    },
];

export default function Levels() {
  const { t } = useTranslation();

  return (
    <section id="niveaux" className="section section-levels" data-theme="dark">
      <div className="section-inner">
        <div className="lvl-header">
          <Reveal direction="up">
            <span className="kicker on-dark">{t('levelsKicker')}</span>
          </Reveal>
          <Reveal direction="up" delay={80}>
            <h2 className="section-title on-dark" style={{ textAlign: 'left' }}>
              {t('levelsTitle')}
            </h2>
          </Reveal>
        </div>

        <div className="lvl-stepper">
          <div className="lvl-track" aria-hidden="true"></div>
          <div className="lvl-track-fill" aria-hidden="true"></div>

          {levels.map((lvl, i) => (
            <Reveal key={lvl.key} direction="up" delay={i * 180} className="lvl-step">
              <div className="lvl-step-num">{String(i + 1).padStart(2, '0')}</div>
              <i className={`${lvl.ico} lvl-step-ico`}></i>
              <span className="lvl-step-code">{t(`lvl${lvl.key}Code`)}</span>
              <h3>{t(`lvl${lvl.key}Name`)}</h3>
              <p>{t(`lvl${lvl.key}Desc`)}</p>
              <ul className="lvl-step-points">
                <li><i className="fa-solid fa-check"></i>{t(`lvl${lvl.key}Point1`)}</li>
                <li><i className="fa-solid fa-check"></i>{t(`lvl${lvl.key}Point2`)}</li>
                <li><i className="fa-solid fa-check"></i>{t(`lvl${lvl.key}Point3`)}</li>
              </ul>
              <a className="lvl-step-cta" href="#contact">
                {t('lvlCta')} <i className="fa-solid fa-arrow-right"></i>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
