import type { Metadata } from 'next';
import '@/styles/globals.css';

import Header from '@/components/layout/Header';
import Footer from '@/components/footer';
import BackToTop from '@/components/BackToTop';

import {
  Noto_Sans_TC,
  Noto_Serif_TC,
} from 'next/font/google';

import {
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

const notoSans = Noto_Sans_TC({
  weight: ['400', '500', '700'],
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
});

const notoSerif = Noto_Serif_TC({
  weight: ['400', '600', '700'],
  subsets: ['latin'],
  variable: '--font-serif',
  display: 'swap',
});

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
        className={`${notoSans.variable} ${notoSerif.variable} bg-white text-gray-900 antialiased font-sans`}
      >
        <Header />

        <main className="container mx-auto px-4 sm:px-6 pt-[140px]">
          {children}
        </main>

        <BackToTop />

        <Footer />
      </body>
    </html>
  );
}