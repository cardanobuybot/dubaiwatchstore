import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { NextIntlClientProvider } from 'next-intl';
import { getMessages, setRequestLocale } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { routing } from '@/i18n/routing';
import '../globals.css';

const SITE_URL = 'https://dubaiwatchstore.ae';

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;

  const isAr = locale === 'ar';
  const title = isAr
    ? 'مجموعة The Palm | ثلاث ساعات أوتوماتيكية فريدة من دبي'
    : 'The Palm Collection | Three One-of-One Automatic Watches from Dubai';
  const description = isAr
    ? 'اكتشف ساعات The Palm الأوتوماتيكية الثلاث من دبي. قطعة واحدة من كل طراز بميناء يحمل رسم النخلة. قارن بين الحركات والتشطيبات مع شحن مجاني حول العالم.'
    : 'Compare The Palm Black, Steel and Gold automatic watches from Dubai. Each features a Palm dial, a different movement and free tracked worldwide shipping.';

  return {
    title,
    description,
    robots: { index: true, follow: true, 'max-image-preview': 'large' },
    metadataBase: new URL(SITE_URL),
    // Canonical и hreflang для каждой локали — Google больше не считает
    // en/ar «копиями без выбранного каноникала».
    alternates: {
      canonical: `/${locale}`,
      languages: {
        en: '/en',
        ar: '/ar',
        'x-default': '/en',
      },
    },
    openGraph: {
      title,
      description,
      url: `${SITE_URL}/${locale}`,
      siteName: 'The Palm Collection',
      type: 'website',
      locale: isAr ? 'ar_AE' : 'en_AE',
      images: [
        {
          url: '/og.png?v=2',
          width: 1200,
          height: 630,
          alt: 'The Palm Collection — three one-of-one automatic watches with a Palm dial',
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: ['/og.png?v=2'],
    },
    verification: {
      google: 'VLFCe_9aYn3PBBDTp8otVOhLO8St893nyIV6yOfaNts',
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!routing.locales.includes(locale as 'en' | 'ar')) {
    notFound();
  }

  setRequestLocale(locale);
  const messages = await getMessages();
  const dir = locale === 'ar' ? 'rtl' : 'ltr';

  return (
    <html lang={locale} dir={dir}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@300;400;500&family=Inter:wght@300;400;500;600&family=Amiri:wght@400;700&display=swap"
        />
      </head>
      <body className="bg-ink text-white antialiased">
        <NextIntlClientProvider messages={messages}>
          {children}
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
