'use client';

import { useTranslation } from '@/components/LanguageProvider';
import Reveal from '@/components/Reveal';

const featured = {
  yt: 'bzwmkFiL0PM',
  img: 'https://picsum.photos/seed/englishfeature/1200/720',
};
const minis = [
  { id: 2, yt: 'DKl6DiXPA-c', img: 'https://picsum.photos/seed/englishmini1/640/400', tone: 'red'    },
  { id: 3, yt: '3sCS9ctB5B0', img: 'https://picsum.photos/seed/englishmini2/640/400', tone: 'blue'   },
  { id: 4, yt: 'ksXJ4-BzZuU', img: 'https://picsum.photos/seed/englishmini3/640/400', tone: 'violet' },
];

export default function FreeCourses() {
  const { t } = useTranslation();

  return (
    <section id="free" className="section section-free" data-theme="light">
      <div className="section-inner">
        <div className="free-header">
          <div>
            <Reveal direction="up"><span className="kicker">{t('freeKicker')}</span></Reveal>
            <Reveal direction="up" delay={80}>
              <h2 className="section-title" style={{ textAlign: 'left' }}>{t('freeTitle')}</h2>
            </Reveal>
          </div>
          <Reveal direction="left" delay={160}>
            <a className="free-header-cta" href="#contact">
              {t('freeCta')} <i className="fa-solid fa-arrow-right"></i>
            </a>
          </Reveal>
        </div>

        <Reveal direction="up" delay={120}>
          <p className="section-sub" style={{ textAlign: 'left', margin: '6px 0 40px' }}>
            {t('freeSub')}
          </p>
        </Reveal>

        <div className="free-mosaic">
          <Reveal direction="up" delay={120} className="free-featured">
            <a
              href={`https://www.youtube.com/watch?v=${featured.yt}`}
              target="_blank"
              rel="noopener noreferrer"
              className="free-featured-thumb"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={featured.img} alt="" className="free-thumb-img" />
              <div className="free-thumb-overlay"></div>
              <span className="play-btn big" aria-label="Play">
                <i className="fa-solid fa-play"></i>
              </span>
              <span className="video-dur">{t('freeV1Dur')}</span>
              <span className="free-featured-badge">
                <i className="fa-solid fa-star"></i> Top vidéo
              </span>
              <span className="free-platform">
                <i className="fa-brands fa-youtube"></i> YouTube
              </span>
            </a>
            <div className="free-featured-body">
              <h3>{t('freeV1')}</h3>
              <p>
                <i className="fa-solid fa-circle-play"></i> Leçon démo
                <span className="dot-sep">·</span>
                <i className="fa-solid fa-signal"></i> Débutant
              </p>
            </div>
          </Reveal>

          {minis.map((m, i) => (
            <Reveal key={m.id} direction="left" delay={200 + i * 60} className={`free-mini mini-${m.id}`}>
              <a
                href={`https://www.youtube.com/watch?v=${m.yt}`}
                target="_blank"
                rel="noopener noreferrer"
                className={`free-mini-thumb tone-${m.tone}`}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={m.img} alt="" className="free-thumb-img" />
                <div className="free-thumb-overlay"></div>
                <span className="play-btn" aria-label="Play"><i className="fa-solid fa-play"></i></span>
                <span className="video-dur">{t(`freeV${m.id}Dur`)}</span>
                <span className="free-platform sm">
                  {m.id === 4 ? (
                    <><i className="fa-brands fa-tiktok"></i> TikTok</>
                  ) : (
                    <><i className="fa-brands fa-youtube"></i> YouTube</>
                  )}
                </span>
              </a>
              <h3>{t(`freeV${m.id}`)}</h3>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
