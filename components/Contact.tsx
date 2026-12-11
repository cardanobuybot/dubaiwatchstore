import { useTranslations } from 'next-intl';
import { watches } from '@/data/watches';

export function Contact() {
  const t = useTranslations('contact');
  const tw = useTranslations('watches');

  return (
    <section id="contact" className="border-t border-white/5 py-24 md:py-32">
      <div className="container-x">
        <div className="mx-auto max-w-3xl text-center">
          <p className="mb-4 text-xs uppercase tracking-[0.3em] text-gold">
            06 — Contact
          </p>
          <h2 className="font-display text-4xl text-white md:text-6xl">
            {t('title')}
          </h2>
          <p className="mt-6 text-white/60">{t('subtitle')}</p>

          <div className="mt-12 flex flex-col items-center justify-center gap-4 sm:flex-row">
            {watches.map((w) => (
              <a
                key={w.id}
                href={w.paypal}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-paypal w-full sm:w-auto"
              >
                {t('buy', { model: tw(`${w.id}.model`) })}
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
