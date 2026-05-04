'use client';

import React from 'react';
import { useTranslation } from '@/lib/i18n-context';

export default function HomePage() {
  const { t } = useTranslation();
  
  return (
    <div>
      <h1>{t.home.hero.title}</h1>
      <p>{t.home.hero.quote}</p>
      <h2>{t.home.values.section_title}</h2>
      
      <div>
        <h3>{t.home.values.solidarity.title}</h3>
        <p>{t.home.values.solidarity.description}</p>
      </div>
      
      <div>
        <h3>{t.home.values.humanity.title}</h3>
        <p>{t.home.values.humanity.description}</p>
      </div>
      
      <div>
        <h3>{t.home.values.dignity.title}</h3>
        <p>{t.home.values.dignity.description}</p>
      </div>
    </div>
  );
}
