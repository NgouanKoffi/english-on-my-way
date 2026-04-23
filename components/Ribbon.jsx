'use client';

import { Fragment } from 'react';
import { useTranslation } from '@/components/LanguageProvider';

export default function Ribbon({ variant, textKey, ticker }) {
  const { t } = useTranslation();

  if (ticker) {
    return (
      <div className={`ribbon ribbon-${variant}`}>
        <div className="ticker">
          {Array.from({ length: 7 }).map((_, i) => (
            <Fragment key={i}>
              <span>{t('tickerAdults')}</span>
              <span className="sep">✦</span>
            </Fragment>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className={`ribbon ribbon-${variant}`}>
      <span>{t(textKey)}</span>
    </div>
  );
}
