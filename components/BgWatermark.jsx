'use client';

import { useTranslation } from '@/components/LanguageProvider';

export default function BgWatermark() {
  const { t } = useTranslation();
  return <div className="bg-watermark">{t('watermark')}</div>;
}
