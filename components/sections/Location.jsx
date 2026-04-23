'use client';

import { useTranslation } from '@/components/LanguageProvider';
import Reveal from '@/components/Reveal';

export default function Location() {
  const { t } = useTranslation();

  const mapSrc =
    'https://maps.google.com/maps?q=Plateau%20Abidjan%20Cote%20d%27Ivoire&t=&z=15&ie=UTF8&iwloc=&output=embed';
  const mapsLink =
    'https://www.google.com/maps/search/?api=1&query=Plateau+Abidjan+Cote+d%27Ivoire';

  return (
    <section id="location" className="section section-location" data-theme="light">
      <div className="section-inner">
        <div className="loc-head">
          <Reveal direction="up"><span className="kicker">{t('locKicker')}</span></Reveal>
          <Reveal direction="up" delay={80}>
            <h2 className="section-title" style={{ textAlign: 'left' }}>{t('locTitle')}</h2>
          </Reveal>
          <Reveal direction="up" delay={140}>
            <p className="section-sub" style={{ textAlign: 'left', margin: 0 }}>{t('locSub')}</p>
          </Reveal>
        </div>

        <div className="loc-grid">
          <Reveal direction="right" className="loc-map">
            <iframe
              title="Carte"
              src={mapSrc}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </Reveal>

          <div className="loc-info">
            <Reveal direction="left" delay={100} className="loc-card loc-card-addr">
              <div className="loc-card-ico"><i className="fa-solid fa-location-dot"></i></div>
              <div>
                <h4>{t('locAddrTitle')}</h4>
                <strong>{t('locAddrVal')}</strong>
                <span>{t('locCity')}</span>
              </div>
            </Reveal>

            <Reveal direction="left" delay={180} className="loc-card loc-card-hours">
              <div className="loc-card-ico"><i className="fa-solid fa-clock"></i></div>
              <div style={{ flex: 1 }}>
                <h4>{t('locHoursTitle')}</h4>
                <ul className="loc-hours">
                  <li><span>{t('locHoursMon')}</span><span>{t('locHoursMonV')}</span></li>
                  <li><span>{t('locHoursSat')}</span><span>{t('locHoursSatV')}</span></li>
                  <li className="closed"><span>{t('locHoursSun')}</span><span>{t('locHoursSunV')}</span></li>
                </ul>
              </div>
            </Reveal>

            <Reveal direction="left" delay={260} className="loc-card loc-card-phone">
              <div className="loc-card-ico"><i className="fa-solid fa-phone"></i></div>
              <div>
                <h4>{t('locPhoneTitle')}</h4>
                <a href={`tel:${t('locPhoneVal').replace(/\s+/g, '')}`}>{t('locPhoneVal')}</a>
                <span className="loc-transport"><i className="fa-solid fa-bus"></i> {t('locTransport')}</span>
              </div>
            </Reveal>

            <Reveal direction="up" delay={340}>
              <a className="btn-primary loc-cta" href={mapsLink} target="_blank" rel="noopener noreferrer">
                <i className="fa-solid fa-route"></i>
                {t('locCta')}
              </a>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
