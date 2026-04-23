'use client';

import { useTranslation } from '@/components/LanguageProvider';
import Reveal from '@/components/Reveal';

const formats = [
  { key: 1, icon: 'fa-solid fa-laptop',   tone: 'blue',   img: 'https://picsum.photos/seed/englishonline/800/520' },
  { key: 2, icon: 'fa-solid fa-users',    tone: 'red',    img: 'https://picsum.photos/seed/classroom/800/520'     },
  { key: 3, icon: 'fa-solid fa-user-tie', tone: 'violet', img: 'https://picsum.photos/seed/coaching/800/520'      },
  { key: 4, icon: 'fa-solid fa-language', tone: 'amber',  img: 'https://picsum.photos/seed/interpret/800/520'     },
];

export default function Formations() {
  const { t } = useTranslation();

  return (
    <section id="formations" className="section section-formations" data-theme="light">
      <div className="section-inner">
        <div className="fmt-head">
          <Reveal direction="up"><span className="kicker">{t('formationsKicker')}</span></Reveal>
          <Reveal direction="up" delay={80}>
            <h2 className="section-title">{t('formationsTitle')}</h2>
          </Reveal>
          <Reveal direction="up" delay={160}>
            <p className="section-sub" style={{ margin: 0, textAlign: 'left' }}>{t('formationsSub')}</p>
          </Reveal>
        </div>

        <div className="fmt-rows">
          {formats.map((f, i) => (
            <Reveal
              key={f.key}
              direction={i % 2 ? 'left' : 'right'}
              delay={i * 100}
              className={`fmt-row fmt-tone-${f.tone} ${i % 2 ? 'rev' : ''}`}
            >
              <div className="fmt-visual">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={f.img} alt="" className="fmt-visual-img" />
                <div className="fmt-visual-overlay"></div>
                <div className="fmt-visual-num">0{f.key}</div>
                <i className={`${f.icon} fmt-visual-ico`}></i>
                <span className="fmt-visual-tag">{t(`fmt${f.key}Tag`)}</span>
              </div>

              <div className="fmt-copy">
                <h3>{t(`fmt${f.key}Title`)}</h3>
                <p>{t(`fmt${f.key}Desc`)}</p>
                <a className="fmt-btn" href="#contact">
                  {t('fmtCta')}
                  <i className="fa-solid fa-arrow-right"></i>
                </a>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
