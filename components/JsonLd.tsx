import { getTranslations } from 'next-intl/server';
import { watches, type Watch } from '@/data/watches';
import { CONTACT } from '@/lib/contact';

const SITE_URL = 'https://dubaiwatchstore.ae';
const PRICE_USD = 1390;

/**
 * Structured data (schema.org) — Organization + one Product per watch.
 *
 * Emits a single <script type="application/ld+json"> containing a
 * @graph of all entities so Google can parse them in one pass and
 * cross-link Product.brand back to the Organization.
 *
 * On a watch detail page, include only that watch in the product graph.
 */
export async function HomeJsonLd({ locale, selected }: { locale: string; selected?: Watch }) {
  const t = await getTranslations({ locale, namespace: 'watches' });

  const orgId = `${SITE_URL}#organization`;

  const products = (selected ? [selected] : watches).map((w) => ({
    '@type': 'Product',
    '@id': `${SITE_URL}/${locale}/watches/${w.slug}#product`,
    url: `${SITE_URL}/${locale}/watches/${w.slug}`,
    model: t(`${w.id}.model`),
    additionalProperty: {
      '@type': 'PropertyValue',
      name: locale === 'ar' ? 'الحركة' : 'Movement',
      value: w.movement,
    },
    name: `${t(`${w.id}.brand`)} · ${t(`${w.id}.model`)}`,
    description: t(`${w.id}.description`),
    image: `${SITE_URL}${w.image}`,
    brand: { '@id': orgId },
    itemCondition: 'https://schema.org/NewCondition',
    offers: {
      '@type': 'Offer',
      priceCurrency: 'USD',
      price: PRICE_USD,
      availability: 'https://schema.org/InStock',
      itemCondition: 'https://schema.org/NewCondition',
      areaServed: { '@type': 'Place', name: 'Worldwide' },
      shippingDetails: {
        '@type': 'OfferShippingDetails',
        shippingRate: {
          '@type': 'MonetaryAmount',
          value: 0,
          currency: 'USD',
        },
        shippingDestination: {
          '@type': 'DefinedRegion',
          name: 'Worldwide',
        },
      },
      seller: { '@id': orgId },
      url: `${SITE_URL}/${locale}/watches/${w.slug}`,
    },
  }));

  const graph: unknown[] = [
    {
      '@type': 'Organization',
      '@id': orgId,
      name: 'The Palm Collection',
      url: SITE_URL,
      logo: `${SITE_URL}/apple-icon.png`,
      description:
        'The Palm Collection — three one-of-one automatic watches with a hand-designed Palm dial, made in Dubai on Japanese TMI automatic movements.',
      email: CONTACT.email,
      sameAs: [
        `https://www.instagram.com/${CONTACT.instagram}`,
      ],
      contactPoint: [
        {
          '@type': 'ContactPoint',
          contactType: 'sales',
          telephone: `+${CONTACT.phone}`,
          areaServed: 'Worldwide',
          availableLanguage: ['English', 'Arabic'],
        },
      ],
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}#website`,
      url: SITE_URL,
      name: 'The Palm Collection',
      inLanguage: locale === 'ar' ? 'ar-AE' : 'en-AE',
      publisher: { '@id': orgId },
    },
    ...products,
  ];

  if (selected) {
    const url = `${SITE_URL}/${locale}/watches/${selected.slug}`;
    graph.push({
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'The Palm Collection', item: `${SITE_URL}/${locale}` },
        { '@type': 'ListItem', position: 2, name: products[0].name, item: url },
      ],
    });
  } else {
    graph.push({
      '@type': 'ItemList',
      name: 'The Palm Collection',
      itemListElement: products.map((p, i) => ({
        '@type': 'ListItem', position: i + 1, url: p.url, item: { '@id': p['@id'] },
      })),
    });
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          '@context': 'https://schema.org',
          '@graph': graph,
        }).replace(/</g, '\\u003c'),
      }}
    />
  );
}
