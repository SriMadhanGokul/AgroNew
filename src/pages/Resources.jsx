import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, X, LayoutGrid, Table2, Leaf } from 'lucide-react';
import { PageHero, EmptyState, Drawer, DetailBlock, PillTabs } from '../components/ui/common.jsx';
import Reveal from '../components/ui/Reveal.jsx';
import CardPhoto from '../components/ui/CardPhoto.jsx';
import RequestModal from '../components/forms/RequestModal.jsx';
import { resources, pillars, partners, resourceDetails, sciences } from '../data/index.js';
import { itemPhoto } from '../data/itemPhotos.js';
import { pageImage } from '../data/pageImages.js';

const PAGE = 18;

export default function Resources() {
  const [params, setParams] = useSearchParams();
  const [pillar, setPillar] = useState('All');
  const [source, setSource] = useState('All');
  const [query, setQuery] = useState('');
  const [view, setView] = useState('cards');
  const [limit, setLimit] = useState(PAGE);
  const [selected, setSelected] = useState(null);
  const sourceOpen = params.get('source') === '1';

  const sources = useMemo(() => [...new Set(resources.map((r) => r.sourceOrigin))], []);

  const filtered = useMemo(() => {
    const term = query.trim().toLowerCase();
    return resources.filter(
      (r) =>
        (pillar === 'All' || r.pillar === pillar) &&
        (source === 'All' || r.sourceOrigin === source) &&
        (!term || `${r.title} ${r.shortDesc} ${r.formats} ${r.pillar}`.toLowerCase().includes(term)),
    );
  }, [pillar, source, query]);

  const visible = view === 'table' ? filtered : filtered.slice(0, limit);
  const pillarItems = [{ value: 'All', label: 'All 54' }, ...pillars.map((p) => ({ value: p.id, label: p.short }))];
  const pillarCounts = Object.fromEntries(pillars.map((p) => [p.id, resources.filter((r) => r.pillar === p.id).length]));
  const reset = () => {
    setPillar('All');
    setSource('All');
    setQuery('');
    setLimit(PAGE);
  };
  const closeSource = () => {
    params.delete('source');
    setParams(params, { replace: true });
  };
  const colorOf = (pillarId) => pillars.find((p) => p.id === pillarId)?.color || '#1A4314';

  return (
    <>
      <PageHero image={pageImage('resources')}
        badge="Resource · Directory"
        breadcrumb="Home › Resources › 54 Categories"
        title="54 Resource Categories"
        accent="& Ecosystem Partners"
        text={<>A structured editorial directory linking our <strong>108 Integrated Life Sciences</strong> to <strong>54 tangible resource categories</strong> across <strong>9 pillars</strong>, backed by nurseries, manufacturers, NGOs, corporates, Goshalas, farmer communities, academic institutions and researchers.</>}
        stats={[
          { value: '54', label: 'Resource categories' },
          { value: '9', label: 'Pillars' },
          { value: String(partners.length), label: 'Partner profiles' },
        ]}
      >
        <a href="#directory" className="btn-white">Browse 54 categories</a>
      </PageHero>

      <section id="directory" className="glass sticky top-16 z-30 scroll-mt-20 border-b border-forest/10 sm:top-20">
        <div className="container-x space-y-3 py-3.5">
          <div className="flex flex-col gap-3 md:flex-row md:items-center">
            <div className="relative flex-1">
              <label htmlFor="res-search" className="sr-only">Search resources</label>
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-forest/50" aria-hidden="true" />
              <input id="res-search" type="search" value={query} onChange={(e) => { setQuery(e.target.value); setLimit(PAGE); }} placeholder="Search resources, formats, pillars…" className="input pl-10" />
              {query && (
                <button type="button" onClick={() => setQuery('')} aria-label="Clear search" className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-forest/60 hover:bg-sage">
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>
            <label htmlFor="source" className="sr-only">Source</label>
            <select id="source" value={source} onChange={(e) => { setSource(e.target.value); setLimit(PAGE); }} className="input md:w-auto md:min-w-56">
              <option value="All">All sources</option>
              {sources.map((s) => <option key={s} value={s}>{s}</option>)}
            </select>
            <div className="inline-flex shrink-0 rounded-full border border-forest/15 bg-white p-1" role="group" aria-label="View mode">
              <button type="button" aria-pressed={view === 'cards'} onClick={() => setView('cards')} className={`flex items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-bold ${view === 'cards' ? 'bg-forest text-white' : 'text-forest'}`}>
                <LayoutGrid className="h-3.5 w-3.5" /> Cards
              </button>
              <button type="button" aria-pressed={view === 'table'} onClick={() => setView('table')} className={`flex items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-bold ${view === 'table' ? 'bg-forest text-white' : 'text-forest'}`}>
                <Table2 className="h-3.5 w-3.5" /> Table
              </button>
            </div>
          </div>
          <PillTabs label="Filter by pillar" items={pillarItems} value={pillar} counts={pillarCounts} onChange={(v) => { setPillar(v); setLimit(PAGE); }} />
        </div>
      </section>

      <section className="section container-x">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3 text-sm">
          <p className="font-semibold text-forest" aria-live="polite">Showing {visible.length} of {filtered.length} categories</p>
          {(pillar !== 'All' || source !== 'All' || query) && (
            <button type="button" onClick={reset} className="font-bold text-olive hover:underline">Reset filters</button>
          )}
        </div>

        {filtered.length === 0 ? (
          <EmptyState title="No categories match" message="Try a different keyword or clear the filters." action={<button type="button" className="btn-ghost py-2" onClick={reset}>Reset filters</button>} />
        ) : view === 'table' ? (
          <div className="card overflow-x-auto">
            <table className="min-w-full text-left text-sm">
              <thead className="bg-forest text-white">
                <tr>
                  <th className="px-4 py-3 font-bold"><span className="sr-only">Photo</span></th>
                  <th className="px-4 py-3 font-bold">ID</th>
                  <th className="px-4 py-3 font-bold">Category</th>
                  <th className="px-4 py-3 font-bold">Pillar</th>
                  <th className="px-4 py-3 font-bold">Source</th>
                  <th className="px-4 py-3 font-bold"><span className="sr-only">Details</span></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-forest/10">
                {visible.map((r) => (
                  <tr key={r.id} className="hover:bg-sage/50">
                    <td className="px-4 py-3">
                      {itemPhoto(`r${r.id}`, 300) && <img src={itemPhoto(`r${r.id}`, 300)} alt="" loading="lazy" decoding="async" className="h-12 w-16 rounded-lg object-cover" />}
                    </td>
                    <td className="px-4 py-3 font-semibold text-forest">{r.paddedId}</td>
                    <td className="px-4 py-3 font-semibold">{r.title}</td>
                    <td className="px-4 py-3 text-ink/75">{r.pillarShort}</td>
                    <td className="px-4 py-3 text-ink/75">{r.sourceOrigin}</td>
                    <td className="px-4 py-3 text-right">
                      <button type="button" onClick={() => setSelected(r)} className="font-bold text-olive hover:text-forest">View</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <>
            <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {visible.map((r, i) => (
                <Reveal as="li" key={r.id} delay={(i % 3) * 80} className="tilt-card card flex flex-col overflow-hidden">
                  <CardPhoto src={itemPhoto(`r${r.id}`)} fallback={`linear-gradient(135deg, ${colorOf(r.pillar)}, #1A4314)`}>
                    <div className="flex items-center justify-between text-xs font-bold">
                      <span className="rounded-full bg-white/20 px-2.5 py-1 backdrop-blur">{r.paddedId}</span>
                      <span className="text-white/90">{r.pillarShort}</span>
                    </div>
                  </CardPhoto>
                  <div className="flex flex-1 flex-col p-5">
                    <h3 className="text-lg font-bold leading-snug text-forest">{r.title}</h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-ink/70">{r.shortDesc}</p>
                    <p className="mt-4 flex items-center gap-1.5 text-xs font-semibold text-olive"><Leaf className="h-3.5 w-3.5" aria-hidden="true" /> {r.sourceOrigin}</p>
                    <div className="mt-4 flex items-center justify-between gap-3 border-t border-forest/10 pt-4">
                      <span className="line-clamp-1 text-xs text-ink/55">{r.formats}</span>
                      <button type="button" onClick={() => setSelected(r)} className="shrink-0 text-sm font-bold text-olive hover:text-forest">Details →</button>
                    </div>
                  </div>
                </Reveal>
              ))}
            </ul>
            {visible.length < filtered.length && (
              <div className="mt-10 text-center">
                <button type="button" onClick={() => setLimit((l) => l + PAGE)} className="btn-forest">Load more ({filtered.length - visible.length} remaining)</button>
              </div>
            )}
          </>
        )}
      </section>

      <ResourceDrawer resource={selected} onClose={() => setSelected(null)} />
      <RequestModal
        open={sourceOpen}
        onClose={closeSource}
        title="Source / Partner"
        endpoint="source-request"
        optionLabel="Resource category"
        options={resources.map((r) => r.title)}
        submitLabel="Send sourcing request"
        intro="Tell us what you need to source or which category you can supply. We will match you with the right partners."
      />
    </>
  );
}

function ResourceDrawer({ resource, onClose }) {
  if (!resource) return null;
  const d = resourceDetails(resource);
  const linked = sciences.filter((s) => resource.linkedSciencesText.includes(s.paddedId));
  const suppliers = partners.filter((p) => p.categories.includes(resource.title));
  return (
    <Drawer open onClose={onClose} eyebrow={`${resource.paddedId} of 54 · ${resource.pillar}`} title={resource.title}>
      <DetailBlock title="Overview">{d.longDesc}</DetailBlock>
      <DetailBlock title="Formats available">{resource.formats}</DetailBlock>
      <DetailBlock title="Linked integrated life sciences">
        <ul className="space-y-1.5">
          {linked.length ? linked.map((s) => <li key={s.id}><span className="font-semibold text-forest">{s.paddedId}</span> {s.title}</li>) : <li>{resource.linkedSciencesText}</li>}
        </ul>
      </DetailBlock>
      <DetailBlock title="How it is sourced">
        <ol className="list-decimal space-y-2 pl-5">
          <li>{d.step1}</li>
          <li>{d.step2}</li>
          <li>{d.step3}</li>
        </ol>
      </DetailBlock>
      <DetailBlock title="Partner suppliers">
        {suppliers.length ? (
          <ul className="space-y-2">
            {suppliers.map((p) => <li key={p.id} className="rounded-lg bg-white p-3"><span className="font-semibold text-forest">{p.name}</span><br /><span className="text-xs text-ink/65">{p.type} · {p.location}</span></li>)}
          </ul>
        ) : (
          <p>Supplier profiles for this category are being onboarded. Use “Source / Partner” to request supply.</p>
        )}
      </DetailBlock>
      <div className="rounded-xl border border-amberGold/50 bg-amberGold/10 p-4 text-xs leading-relaxed text-ink/80">{d.qualityNote}</div>
    </Drawer>
  );
}
