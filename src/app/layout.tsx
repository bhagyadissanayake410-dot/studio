import type { Metadata } from 'next';
import './globals.css';
import { MainProvider } from '@/components/providers/main-provider';
import { cn } from '@/lib/utils';

export const metadata: Metadata = {
  title: 'EconMaster SK',
  description: 'Economics learning platform for 2026 A/L students.',
  viewport: 'width=device-width, initial-scale=1',
  icons: {
    icon: 'https://raw.githubusercontent.com/skeducation/logo/main/logo.png',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="si" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;700;900&family=Space+Grotesk:wght@700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className={cn('font-body antialiased')}>
        <MainProvider>{children}</MainProvider>
      </body>
    </html>
  );
}
