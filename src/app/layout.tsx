import type { Metadata, Viewport } from 'next';
import { Manrope, Cormorant_Garamond } from 'next/font/google';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import JsonLd from '@/components/JsonLd';
import { SITE } from '@/lib/site';
import './globals.css';

const sans = Manrope({ subsets: ['latin'], variable: '--font-sans', display: 'swap' });
const display = Cormorant_Garamond({ subsets: ['latin'], weight: ['400', '500', '600'], style: ['normal', 'italic'], variable: '--font-display', display: 'swap' });

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: 'Sangfroid | Brand identity, websites and practical technology', template: '%s | Sangfroid' },
  description: SITE.description,
  applicationName: SITE.name,
  alternates: { canonical: '/' },
  openGraph: { siteName: SITE.name, type: 'website', locale: 'en', url: '/', title: 'Sangfroid | You Grow. We Handle.', description: SITE.description },
  twitter: { card: 'summary_large_image', title: 'Sangfroid | You Grow. We Handle.', description: SITE.description },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = { themeColor: '#35104F', width: 'device-width', initialScale: 1 };

const graph = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': SITE.url + '/#org',
      name: SITE.name,
      url: SITE.url,
      slogan: SITE.tagline,
      description: SITE.description,
      knowsAbout: ['Brand identity design', 'Website design and development', 'Business automation'],
    },
    { '@type': 'WebSite', '@id': SITE.url + '/#website', url: SITE.url, name: SITE.name, description: SITE.description, publisher: { '@id': SITE.url + '/#org' }, inLanguage: 'en' },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang='en' className={`${sans.variable} ${display.variable}`}>
      <body>
        <a href='#main' className='sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded focus:bg-plum focus:px-4 focus:py-2 focus:text-cream'>Skip to content</a>
        <JsonLd data={graph} />
        <Header />
        <main id='main'>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
