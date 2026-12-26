import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/routing';
import type { Watch } from '@/data/watches';

export function WatchCard({ watch }: { watch: Watch }) {
  const t = useTranslations();
  const brand = t(`watches.${watch.id}.brand`);
  const model = t(`watches.${watch.id}.model`);
  const tagline = t(`watches.${watch.id}.tagline`);
  const description = t(`watches.${watch.id}.description`);
  const specs = t(`watches.${watch.id}.specs`);
  const badge = t('collection.limitedBadge');

  return (
    <article id={watch.id} className="group flex flex-col border border-white/5 bg-ink-soft transition hover:border-gold/40">
      <div className="relative aspect-[4/5] overflow-hidden bg-ink-muted">
        <img
          src={watch.image}
          alt={`${brand} · ${model} — Palm dial automatic watch`}
          className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
          loading="lazy"
        />
        <span className="absolute top-4 start-4 border border-gold/60 bg-ink/70 px-3 py-1 text-[10px] uppercase tracking-[0.25em] text-gold backdrop-blur">
          {badge}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <p className="text-xs uppercase tracking-[0.25em] text-gold">{brand}</p>
        <h3 className="font-display mt-2 text-2xl text-white">
          <Link href={`/watches/${watch.slug}`} className="hover:text-gold">{model}</Link>
        </h3>
        <p className="mt-2 text-sm italic text-white/60">{tagline}</p>

        <p className="mt-6 flex-1 text-sm leading-relaxed text-white/60">
          {description}
        </p>

        <p className="mt-6 border-t border-white/5 pt-6 text-[11px] leading-relaxed tracking-wide text-white/50">
          {specs}
        </p>

        <div className="mt-8 border-t border-white/5 pt-6">
          <div className="flex items-baseline gap-3">
            <span className="font-display text-2xl text-white">
              {t('collection.price')}
            </span>
            <span className="text-xs text-white/50">
              {t('collection.priceAed')}
            </span>
          </div>
          <p className="mt-1 text-[11px] uppercase tracking-[0.2em] text-gold/80">
            {t('collection.shipping')}
          </p>
          <a
            href={watch.paypal}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-paypal mt-5 w-full"
          >
            {t('collection.buy')}
          </a>
        </div>
      </div>
    </article>
  );
}
