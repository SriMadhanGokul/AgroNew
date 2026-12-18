import { useMemo, useState } from 'react';
import { ExternalLink, Search, X, ArrowRight } from 'lucide-react';
import { PageHero, EmptyState, Drawer, DetailBlock, PillTabs } from '../components/ui/common.jsx';
import Reveal from '../components/ui/Reveal.jsx';
import CardPhoto from '../components/ui/CardPhoto.jsx';
import RequestModal from '../components/forms/RequestModal.jsx';
import { resell, portals } from '../data/index.js';
import { itemPhoto } from '../data/itemPhotos.js';
import { pageImage } from '../data/pageImages.js';

export default function Resell() {
  const [portal, setPortal] = useState('All');
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState(null);
  const [partnerFor, setPartnerFor] = useState(null);

  const portalNames = Object.keys(portals);
  const filtered = useMemo(() => {
    const term = query.trim().toLowerCase();
    return resell.filter(
      (c) =>
        (portal === 'All' || c.portal === portal) &&
        (!term || `${c.title} ${c.shortDesc} ${c.tags.join(' ')}`.toLowerCase().includes(term)),
    );
  }, [portal, query]);

  const portalItems = [{ value: 'All', label: 'All 12' }, ...portalNames.map((p) => ({ value: p, label: p }))];
  const portalCounts = Object.fromEntries(portalNames.map((p) => [p, resell.filter((c) => c.portal === p).length]));

  return (
    <>
      <PageHero image={pageImage('resell')}
        badge="3 Dedicated Websites · 12 Resell Categories"
        breadcrumb="Home › Resell › 12 Categories"
        title="12 Resell Categories &"
        accent="Ecosystem Gateways"
        text={<>Every category from Agrospace's <strong>108 Life Sciences</strong> and <strong>54 Resource Categories</strong> routes directly to its dedicated platform: <strong>Arvimart</strong> (all other products), <strong>Agrospacenaturehub</strong> (plants, seeds &amp; agriculture), and <strong>Vanamritha</strong> (garden design, conservation &amp; wellness).</>}
        stats={[
          { value: '12', label: 'Resell categories' },
          { value: '3', label: 'Ecosystem portals' },
          { value: '100%', label: 'Redirect ready' },
        ]}
      >
        <a href="#directory" className="btn-white">Explore 12 categories</a>
        <a href="#portals" className="btn-amber">Go to 3 portals <ArrowRight className="h-4 w-4" /></a>
      </PageHero>

      <section id="portals" className="scroll-mt-40 border-b border-forest/10 bg-white py-12">
        <div className="container-x grid gap-5 md:grid-cols-3">
          {portalNames.map((p, i) => {
            const info = portals[p];
            return (
              <Reveal key={p} delay={i * 100} className="tilt-card card flex flex-col p-6">
                <span className="mb-4 inline-flex w-fit items-center rounded-full px-3 py-1 text-xs font-extrabold text-forestDark" style={{ background: info.color }}>
                  {portalCounts[p]} categories
                </span>
                <h3 className="font-serif text-2xl font-bold text-forest">{p}</h3>
                <p className="mt-2 flex-1 text-sm text-ink/70">{portalBlurb[p]}</p>
                <a href={info.url} target="_blank" rel="noreferrer" className="btn-forest mt-5 w-fit py-2">
                  Visit {p} <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </Reveal>
            );
          })}
        </div>
      </section>

      <section id="directory" className="glass sticky top-16 z-30 scroll-mt-20 border-b border-forest/10 sm:top-20">
        <div className="container-x space-y-3 py-3.5">
          <div className="relative">
            <label htmlFor="resell-search" className="sr-only">Search resell categories</label>
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-forest/50" aria-hidden="true" />
            <input id="resell-search" type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search categories and tags…" className="input pl-10" />
            {query && (
              <button type="button" onClick={() => setQuery('')} aria-label="Clear search" className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-forest/60 hover:bg-sage">
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
          <PillTabs label="Filter by portal" items={portalItems} value={portal} counts={portalCounts} onChange={setPortal} />
        </div>
      </section>

      <section className="section container-x">
        <p className="mb-6 text-sm font-semibold text-forest" aria-live="polite">Showing {filtered.length} of {resell.length} categories</p>
        {filtered.length === 0 ? (
          <EmptyState title="No categories match" message="Try a different keyword or portal." action={<button type="button" className="btn-ghost py-2" onClick={() => { setQuery(''); setPortal('All'); }}>Reset filters</button>} />
        ) : (
          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((c, i) => (
              <Reveal as="li" key={c.id} delay={(i % 3) * 80} className="tilt-card card flex flex-col overflow-hidden">
                <CardPhoto src={itemPhoto(`c${c.id}`)} fallback={`linear-gradient(135deg, ${c.color}, #1A4314)`}>
                  <div className="flex items-center justify-between text-xs font-bold">
                    <span className="rounded-full bg-white/20 px-2.5 py-1 backdrop-blur">{c.code}</span>
                    <span className="text-white/90">{c.portal}</span>
                  </div>
                </CardPhoto>
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="text-lg font-bold leading-snug text-forest">{c.title}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-ink/70">{c.shortDesc}</p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {c.tags.slice(0, 3).map((t) => <span key={t} className="rounded-full bg-sage px-2.5 py-1 text-[11px] font-semibold text-forest">{t}</span>)}
                  </div>
                  <div className="mt-5 flex items-center justify-between gap-3 border-t border-forest/10 pt-4">
                    <button type="button" onClick={() => setSelected(c)} className="text-sm font-bold text-olive hover:text-forest">Details →</button>
                    <button type="button" onClick={() => setPartnerFor(c.title)} className="text-sm font-bold text-forest hover:text-olive">Register / Partner</button>
                  </div>
                </div>
              </Reveal>
            ))}
          </ul>
        )}
      </section>

      <Drawer open={Boolean(selected)} onClose={() => setSelected(null)} eyebrow={selected ? `${selected.code} · ${selected.portal}` : ''} title={selected?.title || ''}>
        {selected && (
          <>
            <DetailBlock title="Overview">{selected.longDesc}</DetailBlock>
            <DetailBlock title="Included">
              <div className="flex flex-wrap gap-2">
                {selected.tags.map((t) => <span key={t} className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-forest ring-1 ring-forest/10">{t}</span>)}
              </div>
            </DetailBlock>
            <DetailBlock title="Quality standard">{selected.quality}</DetailBlock>
            <a href={portals[selected.portal].url} target="_blank" rel="noreferrer" className="btn-amber w-full">
              Visit {selected.portal} <ExternalLink className="h-4 w-4" />
            </a>
          </>
        )}
      </Drawer>

      <RequestModal
        open={Boolean(partnerFor)}
        onClose={() => setPartnerFor(null)}
        title="Register / Partner"
        endpoint="resell-partner"
        optionLabel="Resell category"
        options={resell.map((c) => c.title)}
        defaultOption={partnerFor || ''}
        submitLabel="Submit registration"
        intro="Register your products or services for one of the resell categories. Our team will contact you about listing on the portal."
      />
    </>
  );
}

const portalBlurb = {
  Arvimart: 'All other products across the ecosystem: traditional herbs, eco-friendly goods, spiritual items, organic food, Goshala products and bodycare.',
  Agrospacenaturehub: 'Plants, seeds and agriculture: saplings, zero-chemical inputs, gardening supplies and planting material.',
  Vanamritha: 'Garden design, conservation and wellness: terrace gardens, Miyawaki forests, biodiversity and reforestation.',
};
