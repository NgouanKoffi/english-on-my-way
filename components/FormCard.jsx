'use client';

import { useState } from 'react';
import { useTranslation } from '@/components/LanguageProvider';

export default function FormCard() {
  const { t } = useTranslation();
  const [form, setForm] = useState({ name: '', phone: '' });
  const lead = t('formLead');

  const onSubmit = (e) => {
    e.preventDefault();
    console.log('form submit', form);
  };

  return (
    <form className="form-card" onSubmit={onSubmit}>
      <h3>
        {t('formTitle1')}<br />
        <span className="lime">{t('formTitle2')}</span>
      </h3>
      <p>
        {Array.isArray(lead)
          ? lead.map((line, i) => (
              <span key={i}>{line}{i < lead.length - 1 && <br />}</span>
            ))
          : lead}
      </p>
      <input
        type="text"
        placeholder={t('formPrenom')}
        value={form.name}
        onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
      />
      <input
        type="tel"
        placeholder={t('formPhone')}
        value={form.phone}
        onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))}
      />
      <button type="submit" className="form-submit">
        {t('formSubmit')}
        <span className="cta-arrow sm"><i className="fa-solid fa-arrow-up"></i></span>
      </button>
    </form>
  );
}
