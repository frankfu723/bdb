import type { Metadata } from 'next';
import '@/styles/globals.css';

import Header from '@/components/layout/Header';
import Footer from '@/components/footer';
import BackToTop from '@/components/BackToTop';

import '@fontsource-variable/noto-sans-tc/wght.css';
import '@fontsource-variable/noto-serif-tc/wght.css';

import {
  IS_CHINA,
  SITE_LOCALE,
  SITE_URL,
  SITE_INDEXABLE,
  SITE_OG_LOCALE,
  SITE_DESCRIPTION,
  SITE_FAVICON,
  SITE_APPLE_ICON,
  COMPANY_NAME,
} from '@/config/site';

// ==================================================
// FONTS
// ==================================================





// ==================================================
// GLOBAL SEO METADATA
// ==================================================

export const metadata: Metadata = {
  ...(SITE_URL
    ? {
        metadataBase: new URL(SITE_URL),
      }
    : {}),

  title: COMPANY_NAME,

  description: SITE_DESCRIPTION,

  applicationName: COMPANY_NAME,

  manifest: '/manifest.webmanifest',

  robots: {
    index: SITE_INDEXABLE,
    follow: SITE_INDEXABLE,
  },

  icons: {
    icon: SITE_FAVICON,
    shortcut: SITE_FAVICON,
    apple: SITE_APPLE_ICON,
  },

  openGraph: {
    type: 'website',
    locale: SITE_OG_LOCALE,
    siteName: COMPANY_NAME,
    title: COMPANY_NAME,
    description: SITE_DESCRIPTION,
  },
};

// ==================================================
// ROOT LAYOUT
// ==================================================

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang={SITE_LOCALE}>
      <body
        className={`bg-white text-gray-900 antialiased font-sans`}
      >
        <Header />

        <main
          className={
            IS_CHINA
              ? 'container mx-auto px-4 sm:px-6 pt-[140px]'
              : 'container mx-auto min-w-0 px-4 sm:px-6'
          }
        >
          {children}
        </main>

        <BackToTop />

        <Footer />
      </body>
    </html>
  );
}