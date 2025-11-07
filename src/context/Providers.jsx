'use client';

import { ThemeProvider } from 'next-themes';
import { SessionProvider } from 'next-auth/react';
import { LanguageProvider } from './language-context';
import { AppStoreProvider } from './store-provider';

export function Providers({ children }) {
  return (
    <SessionProvider>
      <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false} storageKey="seniorconnect-theme">
        <LanguageProvider>
          <AppStoreProvider>{children}</AppStoreProvider>
        </LanguageProvider>
      </ThemeProvider>
    </SessionProvider>
  );
}

