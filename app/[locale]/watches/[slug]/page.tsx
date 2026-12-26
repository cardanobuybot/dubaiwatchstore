import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { HomeJsonLd } from '@/components/JsonLd';
import { watches } from '@/data/watches';

const SITE_URL = 'https://dubaiwatchstore.ae';
type Props = { params: Promise<{ locale: string; slug: string }> };

export function generateStaticParams() {
  return watches.map(({ slug }) => ({ slug }));
}

async function getDetails({ params }: Props) {
  const { locale, slug } = await params;
  const watch = watches.find((w) => w.slug === slug);
  if (!watch || (locale !== 'ar' && locale !== 'en')) notFound();
  setRequestLocale(locale);
  const t = await getTranslations({ locale });
  const prefix = `watches.${watch.id}`;
  const name = `${t(`${prefix}.brand`)} ${t(`${prefix}.model`)}`;
  const description = t(`${prefix}.description`);
  const title = locale === 'ar'
    ? `ساعة ${name} الأوتوماتيكية من دبي | ${watch.movement}`
    : `${name} Automatic Watch · ${watch.movement} | Dubai Watch Store`;
  return { watch, locale, name, title, description, prefix, t };
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const { watch, locale, name, title, description } = await getDetails(props);
  const path = `/watches/${watch.slug}`;
  const canonical = `/${locale}${path}`;
  const images = [{ url: SITE_URL + watch.image, alt: name }];
  return {
    title,
    description,
    alternates: {
      canonical,
      languages: { en: '/en' + path, ar: '/ar' + path, 'x-default': '/en' + path },
    },
    openGraph: {
      title, description, images, type: 'website', url: SITE_URL + canonical,
      locale: locale === 'ar' ? 'ar_AE' : 'en_AE', siteName: 'The Palm Collection',
    },
    twitter: { card: 'summary_large_image', title, description, images },
  };
}

export default async function WatchPage(props: Props) {
  const { watch, locale, name, description, prefix, t } = await getDetails(props);

  return (
    <main className="min-h-screen bg-ink">
      <Navbar />
      <article className="container-x pb-24 pt-28 md:pt-36">
        <a className="text-sm text-gold hover:text-white" href={`/${locale}#collection`}>
          {t('nav.collection')}
        </a>
        <div className="mt-8 grid items-center gap-10 md:grid-cols-2 md:gap-16">
          <img src={watch.image} alt={name} className="aspect-[4/5] w-full bg-ink-soft object-cover" />
          <div>
            <p className="text-xs uppercase tracking-widest text-gold">{t('collection.limitedBadge')}</p>
            <h1 dir="ltr" className="font-display mt-4 text-start text-5xl text-white md:text-6xl">{name}</h1>
            <p className="mt-3 italic text-white/60">{t(`${prefix}.tagline`)}</p>
            <p className="mt-6 leading-relaxed text-white/80">{description}</p>
            <h2 className="mt-8 border-t border-white/10 pt-6 text-xs uppercase tracking-widest text-gold">
              {t('collection.specsLabel')}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-white/70">{t(`${prefix}.specs`)}</p>
            <div className="mt-8 flex items-baseline gap-3">
              <span className="font-display text-3xl text-white">{t('collection.price')}</span>
              <span className="text-sm text-white/60">{t('collection.priceAed')}</span>
            </div>
            <p className="mt-2 text-sm text-white/70">{t('collection.shipping')}</p>
            <a className="btn-paypal mt-6 w-full" href={watch.paypal} target="_blank" rel="noopener noreferrer">
              {t('collection.buy')}
            </a>
            <div className="mt-6 flex flex-wrap gap-6 text-sm text-gold">
              <a href={`/${locale}#terms`} className="hover:text-white">
                {locale === 'ar' ? 'الشحن والضمان وشروط البيع' : 'Shipping, warranty and terms'}
              </a>
              <a href={`/${locale}#contact`} className="hover:text-white">{t('nav.contact')}</a>
            </div>
          </div>
        </div>
        <nav className="mt-12 flex flex-wrap gap-6 border-t border-white/10 pt-6 text-gold">
          {watches.filter((w) => w.id !== watch.id).map((w) => (
            <a className="hover:text-white" key={w.id} href={`/${locale}/watches/${w.slug}`}>
              {t(`watches.${w.id}.brand`)} {t(`watches.${w.id}.model`)}
            </a>
          ))}
        </nav>
      </article>
      <HomeJsonLd locale={locale} selected={watch} />
      <Footer />
    </main>
  );
}
