import 'bootstrap/dist/css/bootstrap.min.css';

import type { Metadata } from 'next';
import type { ReactNode } from 'react';

import { AppShell } from '@/components';
import { APP_NAME } from '@/constants';
import '@/styles/globals.css';

export const metadata: Metadata = {
  title: APP_NAME,
  description: 'Convert currencies with a scalable Next.js and NestJS architecture.',
};

type RootLayoutProps = {
  children: ReactNode;
};

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="en">
      <body suppressHydrationWarning>
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}
