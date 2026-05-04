'use client';

import React from 'react';
import { I18nProvider } from '../lib/i18n-context';
import GlobalTTSListener from './GlobalTTSListener';

export default function ClientProviders({ children }: { children: React.ReactNode }) {
  return (
    <I18nProvider>
      <GlobalTTSListener />
      {children}
    </I18nProvider>
  );
}
