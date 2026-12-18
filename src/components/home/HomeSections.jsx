import { Link } from 'react-router-dom';
import { ArrowRight, Globe2, Layers, Users, Store, Eye, Target } from 'lucide-react';
import Reveal from '../ui/Reveal.jsx';
import { SectionHeading } from '../ui/common.jsx';
import { domains, pillars, sciences, resources, resell, portals, partners, partnerTypes } from '../../data/index.js';
import { DOMAIN_PHOTOS, PILLAR_PHOTOS, PORTAL_PHOTOS } from '../../data/photos.js';
import { COMPANY, AFFILIATE_PLATFORMS, LIFE_PILLARS, COMMUNITY_DIVISIONS, AGRICULTURE_METHODS } from '../../data/brief.js';

/** Who we are, with the approved vision and mission. */
export function WhoWeAreSection() {
  const cards = [
    { title: 'Vision', text: COMPANY.vision, Icon: Eye },
    { title: 'Mission', text: COMPANY.mission, Icon: Target },
  ];
  return (
    <section className="section container-x">
      <SectionHeading eyebrow="Who we are" title={COMPANY.positioning} subtitle={COMPANY.profile} />
      <div className="mt-12 grid gap-6 md:grid-cols-2">
        {cards.map(({ title, text, Icon }, i) => (
          <Reveal key={title} delay={i * 100} className="tilt-card card flex flex-col p-7">
            <Icon className="h-8 w-8 text-olive" aria-hidden="true" />
            <h3 className="mt-4 font-serif text-2xl font-bold text-forest">{title}</h3>
            <p className="mt-3 text-sm leading-relaxed text-ink/70">{text}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/** Five affiliate platforms, each with its role. */
export function AffiliatesSection() {
  return (
    <section className="section container-x">
      <SectionHeading eyebrow="Affiliate platforms" title="Five platforms, one connected ecosystem" subtitle="Each platform keeps its own identity and shares AGROSPACE's navigation and profile system." />
      <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {AFFILIATE_PLATFORMS.map((p, i) => (
          <Reveal as="li" key={p.name} delay={(i % 3) * 80} className="tilt-card card flex h-full flex-col overflow-hidden">
            <span className="h-2 w-full" style={{ background: ['#1A4314', '#6B8E23', '#D4A017', '#2F6B2F', '#8A9A3B'][i % 5] }} aria-hidden="true" />
            <div className="flex flex-1 flex-col p-6">
            <span className="font-serif text-sm font-bold text-olive">{String(i + 1).padStart(2, '0')}</span>
            <h3 className="mt-1 font-serif text-xl font-bold text-forest">{p.name}</h3>
            <p className="mt-3 flex-1 text-sm leading-relaxed text-ink/70">{p.role}</p>
            </div>
          </Reveal>
        ))}
      </ul>
    </section>
  );
}

/** Pill groups for the 12 life pillars, 24 community divisions and 24 agriculture methods. */
export function FrameworksSection() {
  const groups = [
    { eyebrow: '12 life pillars', title: 'Life pillars', items: LIFE_PILLARS, cols: 'lg:grid-cols-4' },
    { eyebrow: '24 community divisions', title: 'Who joins the community', items: COMMUNITY_DIVISIONS, cols: 'lg:grid-cols-6' },
    { eyebrow: '24 agriculture methods', title: 'How we grow', items: AGRICULTURE_METHODS, cols: 'lg:grid-cols-6' },
  ];
  return (
    <section className="section border-y border-forest/10 bg-white">
      <div className="container-x space-y-12">
        {groups.map((g) => (
          <div key={g.title}>
            <SectionHeading eyebrow={g.eyebrow} title={g.title} />
            <ul className={`mt-8 grid grid-cols-2 gap-3 ${g.cols}`}>
              {g.items.map((item, i) => (
                <Reveal as="li" key={item} delay={(i % 6) * 40} className="tilt-card card flex items-center gap-2.5 px-3 py-3 sm:gap-3 sm:px-4 sm:py-3.5">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-forest font-serif text-xs font-bold text-amberGold sm:h-9 sm:w-9 sm:text-sm">{String(i + 1).padStart(2, '0')}</span>
                  <span className="text-xs font-bold leading-snug text-forest sm:text-sm">{item}</span>
                </Reveal>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}

/** Nine science domains with a photo tile and live counts from the 108 dataset. */
export function DomainsSection() {
  return (
    <section className="section container-x">
      <SectionHeading eyebrow="108 sciences" title="Nine balanced domains" subtitle="Each domain groups twelve integrated life sciences, from ecology and agriculture to consciousness studies." />
      <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {domains.map((d, i) => {
          const count = sciences.filter((s) => s.domain === d.id).length;
          return (
            <Reveal as="li" key={d.id} delay={(i % 3) * 80}>
              <Link to="/sciences" className="tilt-card card group flex h-full items-center gap-4 p-4">
                <span
                  className="relative h-16 w-16 shrink-0 overflow-hidden rounded-2xl bg-cover bg-center shadow-md ring-2 ring-white"
                  style={{ backgroundImage: `url(${DOMAIN_PHOTOS[i]})` }}
                >
                  <span className="absolute inset-0" style={{ background: `linear-gradient(135deg, ${d.color}cc, #1A4314aa)` }} />
                  <span className="absolute inset-0 flex items-center justify-center font-serif text-lg font-bold text-white">{String(i + 1).padStart(2, '0')}</span>
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block font-bold leading-snug text-forest">{d.id}</span>
                  <span className="mt-1 block text-xs font-semibold text-olive">{count} sciences</span>
                </span>
                <ArrowRight className="h-4 w-4 shrink-0 text-forest transition group-hover:translate-x-1" aria-hidden="true" />
              </Link>
            </Reveal>
          );
        })}
      </ul>
    </section>
  );
}

/** Nine resource pillars: each card uses its own photo tinted with the pillar colour. */
export function PillarsSection() {
  return (
    <section className="section border-y border-forest/10 bg-white">
      <div className="container-x">
        <SectionHeading eyebrow="54 resources" title="Nine resource pillars" subtitle="Six tangible resource categories per pillar, sourced from nurseries, Goshalas, labs and farmer communities." />
        <ul className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {pillars.map((p, i) => {
            const count = resources.filter((r) => r.pillar === p.id).length;
            return (
              <Reveal as="li" key={p.id} delay={(i % 3) * 80} className="overflow-hidden rounded-2xl">
                <Link
                  to="/resources"
                  className="group relative flex min-h-[112px] items-center justify-between gap-4 overflow-hidden bg-cover bg-center px-6 py-5 text-white transition hover:-translate-y-0.5 hover:shadow-xl"
                  style={{ backgroundImage: `url(${PILLAR_PHOTOS[i]})` }}
                >
                  <span className="absolute inset-0 transition group-hover:opacity-90" style={{ background: `linear-gradient(100deg, ${p.color}f2 0%, ${p.color}b3 55%, #1A4314aa 100%)` }} aria-hidden="true" />
                  <span className="relative">
                    <span className="block text-lg font-bold drop-shadow">{p.short}</span>
                    <span className="mt-1 block text-xs text-white/85">{p.id}</span>
                  </span>
                  <span className="relative rounded-full bg-white/25 px-3 py-1 text-xs font-bold backdrop-blur">{count} categories</span>
                </Link>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

/** The three resell portals, each with its own photo, count and link out. */
export function PortalsSection() {
  const blurb = {
    Arvimart: 'All other products: herbs, eco-friendly goods, organic food, Goshala products and bodycare.',
    Agrospacenaturehub: 'Plants, seeds and agriculture: saplings, zero-chemical inputs and gardening supplies.',
    Vanamritha: 'Garden design, conservation and wellness: terrace gardens, Miyawaki forests and reforestation.',
  };
  return (
    <section className="section container-x">
      <SectionHeading eyebrow="12 resell categories" title="Three ecosystem portals" subtitle="Every resell category routes to one of three dedicated platforms." />
      <div className="mt-12 grid gap-6 md:grid-cols-3">
        {Object.entries(portals).map(([name, info], i) => {
          const count = resell.filter((c) => c.portal === name).length;
          return (
            <Reveal key={name} delay={i * 100} className="tilt-card card flex flex-col overflow-hidden">
              <div className="relative h-44 bg-cover bg-center" style={{ backgroundImage: `url(${PORTAL_PHOTOS[name]})` }} role="img" aria-label={`${name} portal photo`}>
                <span className="absolute inset-0" style={{ background: 'linear-gradient(180deg, transparent 30%, rgba(15,41,11,0.75) 100%)' }} aria-hidden="true" />
                <Globe2 className="absolute bottom-4 left-5 h-7 w-7 text-white drop-shadow" aria-hidden="true" />
              </div>
              <div className="flex flex-1 flex-col p-7">
                <h3 className="font-serif text-2xl font-bold text-forest">{name}</h3>
                <span className="mt-2 w-fit rounded-full px-3 py-1 text-xs font-extrabold text-forestDark" style={{ background: info.color }}>{count} categories</span>
                <p className="mt-4 flex-1 text-sm leading-relaxed text-ink/70">{blurb[name]}</p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <Link to="/resell" className="text-sm font-bold text-forest hover:text-olive">View categories →</Link>
                  <a href={info.url} target="_blank" rel="noreferrer" className="text-sm font-bold text-olive hover:text-forest">Visit site ↗</a>
                </div>
              </div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}

/** Partner types with counts from the partner directory. */
export function PartnerTypesSection() {
  const icons = [Layers, Store, Users];
  return (
    <section className="section border-t border-forest/10 bg-white">
      <div className="container-x">
        <SectionHeading eyebrow="Ecosystem partners" title="Who we work with" subtitle={`${partners.length} profiles across ${partnerTypes.length} partner types.`} />
        <ul className="mt-12 flex flex-wrap justify-center gap-3">
          {partnerTypes.map((t, i) => {
            const count = partners.filter((p) => p.type === t).length;
            const Icon = icons[i % icons.length];
            return (
              <Reveal as="li" key={t} delay={(i % 4) * 60}>
                <Link to="/partners" className="inline-flex items-center gap-2 rounded-full border border-forest/15 bg-canvas px-4 py-2.5 text-sm font-bold text-forest transition hover:border-olive hover:bg-sage">
                  <Icon className="h-4 w-4 text-olive" aria-hidden="true" />
                  {t}
                  <span className="rounded-full bg-forest px-2 py-0.5 text-[11px] text-amberGold">{count}</span>
                </Link>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
