'use client';

import { useTranslation } from '@/components/LanguageProvider';
import Reveal from '@/components/Reveal';

const avatars = {
  big: 'https://i.pravatar.cc/180?img=47',
  mini1: 'https://i.pravatar.cc/80?img=12',
  mini2: 'https://i.pravatar.cc/80?img=32',
};

export default function Testimonials() {
  const { t } = useTranslation();

  return (
    <section id="avis" className="section section-testimonials" data-theme="dark">
      <div className="section-inner">
        <div className="test-head">
          <Reveal direction="up"><span className="kicker on-dark">{t('testKicker')}</span></Reveal>
          <Reveal direction="up" delay={80}>
            <h2 className="section-title on-dark" style={{ textAlign: 'left' }}>
              {t('testTitle')}
            </h2>
          </Reveal>
        </div>

        <div className="test-split">
          <Reveal direction="right" className="test-spot">
            <div className="test-spot-stars">
              {[...Array(5)].map((_, s) => <i key={s} className="fa-solid fa-star"></i>)}
              <span className="test-spot-rating">4.8</span>
            </div>
            <i className="fa-solid fa-quote-left test-spot-q"></i>
            <p className="test-spot-quote">{t('test1Quote')}</p>
            <div className="test-spot-meta">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={avatars.big} alt={t('test1Name')} className="test-avatar-img big" />
              <div>
                <div className="test-name">{t('test1Name')}</div>
                <div className="test-role">{t('test1Role')}</div>
              </div>
            </div>
          </Reveal>

          <div className="test-side">
            <Reveal direction="left" delay={120} className="test-mini">
              <p className="test-mini-q">"{t('test2Quote').slice(0, 120)}…"</p>
              <div className="test-mini-meta">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={avatars.mini1} alt={t('test2Name')} className="test-avatar-img small" />
                <div>
                  <div className="test-name">{t('test2Name')}</div>
                  <div className="test-role">{t('test2Role')}</div>
                </div>
              </div>
            </Reveal>

            <Reveal direction="left" delay={200} className="test-mini">
              <p className="test-mini-q">"{t('test3Quote').slice(0, 120)}…"</p>
              <div className="test-mini-meta">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={avatars.mini2} alt={t('test3Name')} className="test-avatar-img small" />
                <div>
                  <div className="test-name">{t('test3Name')}</div>
                  <div className="test-role">{t('test3Role')}</div>
                </div>
              </div>
            </Reveal>

            <Reveal direction="left" delay={280} className="test-stat-card">
              <strong>500+</strong>
              <span>avis vérifiés</span>
              <i className="fa-solid fa-circle-check"></i>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
