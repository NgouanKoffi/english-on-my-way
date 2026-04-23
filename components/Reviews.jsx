'use client';

import { useTranslation } from '@/components/LanguageProvider';

export default function Reviews() {
  const { t } = useTranslation();
  return (
    <div className="reviews">
      <div className="avatars">
        <span className="av av1"><i className="fa-solid fa-user"></i></span>
        <span className="av av2"><i className="fa-solid fa-user"></i></span>
        <span className="av av3"><i className="fa-solid fa-user"></i></span>
      </div>
      <div className="rv-text">
        <div className="rv-strong">{t('reviewsCount')}</div>
        <div className="rv-sub">{t('reviewsSub')}</div>
      </div>
    </div>
  );
}
