'use client';

import { useTranslation } from '@/components/LanguageProvider';

export default function Badge() {
  const { t } = useTranslation();
  return (
    <div className="badge-100">
      <strong>{t('badgeNumber')}</strong>
      <span>{t('badgeLine1')}<br />{t('badgeLine2')}</span>
    </div>
  );
}
