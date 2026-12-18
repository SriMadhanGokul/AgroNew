import { Link } from 'react-router-dom';
import { ArrowRight, FlaskConical } from 'lucide-react';
import Reveal from '../ui/Reveal.jsx';
import { ECOSYSTEM_PHOTOS } from '../../data/photos.js';

const TILES = [
  { label: '108 Life Sciences', to: '/sciences' },
  { label: '54 Resource Categories', to: '/resources' },
  { label: '12 Business Wings', to: '/resell' },
  { label: 'Arvimart Marketplace', to: '/resell' },
  { label: 'Arvi Heritage Tradition', to: '/resources' },
  { label: 'Partner Network', to: '/partners' },
  { label: 'Sustainable Impact', to: '/sciences' },
];

/** "Explore our integrated ecosystem": a heading with a row of photo tiles that link into the site. */
export default function EcosystemStrip() {
  return (
    <section className="section border-y border-forest/10 bg-white">
      <div className="container-x">
        <Reveal className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-10">
          <h2 className="font-serif text-4xl font-bold leading-tight text-forest sm:text-5xl">Explore Our Integrated Ecosystem</h2>
          <p className="mt-5 max-w-sm text-base leading-relaxed text-ink/70">
            From research to marketplace, discover our comprehensive ecosystem of knowledge, resources and opportunities.
          </p>
          <Link to="/sciences" className="btn-forest mt-8 shrink-0 whitespace-nowrap px-7 py-3.5 text-base">Explore More <ArrowRight className="h-5 w-5" /></Link>
        </Reveal>

        <ul className="-mx-4 mt-12 flex snap-x gap-4 overflow-x-auto px-4 pb-2 lg:mx-0 lg:grid lg:grid-cols-7 lg:gap-5 lg:overflow-visible lg:px-0">
          {TILES.map((t, i) => (
            <Reveal as="li" key={t.label} delay={i * 60} className="w-56 shrink-0 snap-start sm:w-64 lg:w-auto">
              <Link to={t.to} className="group flex h-full flex-col overflow-hidden rounded-2xl border border-forest/10 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
                <span className="relative block h-44 overflow-hidden bg-gradient-to-br from-sage to-forest/30 lg:h-52">
                  {ECOSYSTEM_PHOTOS[i] ? (
                    <img src={ECOSYSTEM_PHOTOS[i]} alt="" loading="lazy" className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
                  ) : (
                    <span className="flex h-full w-full items-center justify-center text-forest/60"><FlaskConical className="h-10 w-10" aria-hidden="true" /></span>
                  )}
                </span>
                <span className="flex flex-1 flex-col items-center justify-between gap-3 p-3 text-center">
                  <span className="text-lg font-bold leading-snug text-forest">{t.label}</span>
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-amberGold text-forestDark shadow-sm transition group-hover:translate-x-0.5">
                    <ArrowRight className="h-5 w-5" aria-hidden="true" />
                  </span>
                </span>
              </Link>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
