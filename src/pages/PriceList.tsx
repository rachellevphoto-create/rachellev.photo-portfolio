import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';
import ScrollFadeIn from '../components/ScrollFadeIn';
import { useLang } from '../i18n/LanguageContext';
import { usePageTitle } from '../hooks/usePageTitle';

const BASE = `${import.meta.env.BASE_URL}price-list/`;

// Prices in ₪, in the same order as t.prices.packages. The middle one is the flagship.
const PRICES = ['1,550', '1,890', '4,200'];
const FLAGSHIP = 1;

export default function PriceList() {
  const { t } = useLang();
  const p = t.prices;
  usePageTitle(t.nav.prices);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
    >
      {/* Title */}
      <section className="mx-auto max-w-6xl px-6 pb-8 pt-10 text-center md:px-10">
        <div className="mx-auto h-28 w-28 overflow-hidden rounded-full border-2 border-coral p-1">
          <img
            src={`${BASE}balloon.jpg`}
            alt=""
            className="h-full w-full rounded-full object-cover"
            style={{ objectPosition: '30% 50%' }}
          />
        </div>
        <h1 className="mx-auto mt-8 max-w-2xl font-serif text-3xl font-semibold leading-snug text-teal-dark dark:text-offwhite md:text-4xl">
          {p.subtitle}
        </h1>
        <span className="mx-auto mt-5 block h-0.5 w-12 bg-coral" />
      </section>

      {/* Packages */}
      <section className="mx-auto mt-8 grid max-w-6xl items-stretch gap-8 px-6 md:grid-cols-3 md:px-10">
        {p.packages.map((pkg, i) => {
          const star = i === FLAGSHIP;
          return (
            <ScrollFadeIn key={pkg.name} delay={i * 0.08} className="h-full">
              <article
                className={`relative flex h-full flex-col rounded-sm border p-8 text-start transition-colors ${
                  star
                    ? 'border-coral bg-coral/10'
                    : 'border-gray-light bg-white dark:border-surface-dark dark:bg-surface-dark/40'
                }`}
              >
                {star && (
                  <span className="absolute -top-3 start-8 rounded-full bg-coral px-4 py-1 text-xs font-medium tracking-wider text-white">
                    {p.flagship}
                  </span>
                )}
                <h2 className="font-serif text-2xl font-medium text-teal-dark dark:text-offwhite">{pkg.name}</h2>
                <span className="mt-3 block h-0.5 w-10 bg-coral" />
                <ul className="mt-6 space-y-2.5 text-sm text-gray-warm">
                  {pkg.items.map((item) => (
                    <li key={item} className="flex items-center gap-2.5">
                      <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-coral" />
                      {item}
                    </li>
                  ))}
                </ul>
                <p className="mt-5 flex items-center gap-2 text-sm font-medium text-teal dark:text-coral-light">
                  <Heart size={14} className="shrink-0 fill-coral text-coral" />
                  {pkg.album}
                </p>
                <p className="mt-auto pt-8 font-serif text-4xl font-semibold text-teal-dark dark:text-offwhite">
                  {PRICES[i]}
                  <span className="ms-1.5 text-xl font-normal text-coral">₪</span>
                </p>
              </article>
            </ScrollFadeIn>
          );
        })}
      </section>

      {/* Journey */}
      <section className="mt-20 bg-offwhite py-16 dark:bg-bg-dark dark:bg-gradient-to-br dark:from-teal/55 dark:to-teal-dark/20">
        <ScrollFadeIn>
          <div className="mx-auto flex max-w-4xl flex-col items-center gap-8 px-6 text-center md:flex-row md:justify-between md:text-start md:px-10">
            <div>
              <h2 className="font-serif text-3xl font-medium text-teal-dark dark:text-offwhite">{p.journeyTitle}</h2>
              <p className="mt-3 max-w-lg text-base leading-relaxed text-gray-warm dark:text-gray-light/80">
                {p.journeyText}
              </p>
            </div>
            <div className="shrink-0 rounded-sm border border-coral px-8 py-5 text-center dark:bg-coral dark:shadow-lg dark:shadow-black/20">
              <p className="font-serif text-xl text-teal-dark">{p.quoteTop}</p>
              <p className="mt-1 text-base text-coral dark:text-white">{p.quoteBottom}</p>
            </div>
          </div>
        </ScrollFadeIn>
      </section>

      {/* Quote and contact button */}
      <section className="mx-auto mt-16 max-w-2xl px-6 text-center md:px-10">
        <p dir="ltr" className="font-serif text-2xl italic leading-snug text-coral">
          "Every picture is a moment,
          <br />
          soaring into the heart" R.L.
        </p>
        <Link
          to="/contact"
          className="mt-10 inline-block rounded-full bg-coral px-8 py-3 text-sm font-medium uppercase tracking-widest text-white transition-colors hover:bg-coral-light"
        >
          {t.services.cta}
        </Link>
      </section>
    </motion.div>
  );
}
