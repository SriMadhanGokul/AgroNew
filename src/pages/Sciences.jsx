import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, X, ArrowRight } from 'lucide-react';
import { PageHero, EmptyState, Drawer, DetailBlock, PillTabs } from '../components/ui/common.jsx';
import Reveal from '../components/ui/Reveal.jsx';
import CardPhoto from '../components/ui/CardPhoto.jsx';
import RequestModal from '../components/forms/RequestModal.jsx';
import { sciences, domains, scienceDetails, resources } from '../data/index.js';
import { EVIDENCE_LEVELS } from '../data/site.js';
import { itemPhoto } from '../data/itemPhotos.js';
import { pageImage } from '../data/pageImages.js';

const PAGE = 24;

export default function Sciences() {
  const [params, setParams] = useSearchParams();
  const [domain, setDomain] = useState('All');
  const [evidence, setEvidence] = useState('All');
  const [query, setQuery] = useState('');
  const [limit, setLimit] = useState(PAGE);
  const [selected, setSelected] = useState(null);
  const joinOpen = params.get('join') === '1';

  const filtered = useMemo(() => {
    const term = query.trim().toLowerCase();
    return sciences.filter(
      (s) =>
        (domain === 'All' || s.domain === domain) &&
        (evidence === 'All' || s.evidenceLevel === evidence) &&
        (!term || `${s.title} ${s.shortDesc} ${s.domain} ${s.materials} ${s.applications}`.toLowerCase().includes(term)),
    );
  }, [domain, evidence, query]);

  const visible = filtered.slice(0, limit);
  const domainItems = [{ value: 'All', label: 'All 108' }, ...domains.map((d) => ({ value: d.id, label: d.short }))];
  const domainCounts = Object.fromEntries(domains.map((d) => [d.id, sciences.filter((s) => s.domain === d.id).length]));
  const reset = () => {
    setDomain('All');
    setEvidence('All');
    setQuery('');
    setLimit(PAGE);
  };
  const closeJoin = () => {
    params.delete('join');
    setParams(params, { replace: true });
  };

  return (
    <>
      <PageHero image={pageImage('sciences')}
        badge="Research · Directory"
        breadcrumb="Home › Research › 108 Sciences"
        title="108 Integrated"
        accent="Life Sciences"
        text={<>India's living research directory uniting <strong>ancient Vedic &amp; Indian healing systems</strong>, organic agriculture, ecology, nutrition, space science, and consciousness studies, structured into <strong>9 balanced domains × 12 sciences</strong>.</>}
        stats={[
          { value: '108', label: 'Life sciences' },
          { value: '9', label: 'Domains' },
          { value: '3', label: 'Evidence levels' },
        ]}
      >
        <a href="#directory" className="btn-white">Browse 108 sciences <ArrowRight className="h-4 w-4" /></a>
      </PageHero>

      <section id="directory" className="glass sticky top-16 z-30 scroll-mt-20 border-b border-forest/10 sm:top-20">
        <div className="container-x space-y-3 py-3.5">
          <div className="flex flex-col gap-3 md:flex-row md:items-center">
            <div className="relative flex-1">
              <label htmlFor="sci-search" className="sr-only">Search sciences</label>
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-forest/50" aria-hidden="true" />
              <input id="sci-search" type="search" value={query} onChange={(e) => { setQuery(e.target.value); setLimit(PAGE); }} placeholder="Search sciences, materials, applications…" className="input pl-10" />
              {query && (
                <button type="button" onClick={() => setQuery('')} aria-label="Clear search" className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-forest/60 hover:bg-sage">
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>
            <label htmlFor="evidence" className="sr-only">Evidence level</label>
            <select id="evidence" value={evidence} onChange={(e) => { setEvidence(e.target.value); setLimit(PAGE); }} className="input w-full md:w-auto md:min-w-52">
              {EVIDENCE_LEVELS.map((e) => <option key={e} value={e}>{e === 'All' ? 'All evidence levels' : e}</option>)}
            </select>
          </div>
          <PillTabs label="Filter by domain" items={domainItems} value={domain} counts={domainCounts} onChange={(v) => { setDomain(v); setLimit(PAGE); }} />
        </div>
      </section>

      <section className="section container-x">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3 text-sm">
          <p className="font-semibold text-forest" aria-live="polite">
            Showing {visible.length} of {filtered.length} sciences
          </p>
          {(domain !== 'All' || evidence !== 'All' || query) && (
            <button type="button" onClick={reset} className="font-bold text-olive hover:underline">Reset filters</button>
          )}
        </div>

        {filtered.length === 0 ? (
          <EmptyState title="No sciences match" message="Try a different keyword or clear the filters." action={<button type="button" className="btn-ghost py-2" onClick={reset}>Reset filters</button>} />
        ) : (
          <>
            <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {visible.map((s, i) => {
                const d = domains.find((x) => x.id === s.domain);
                return (
                  <Reveal as="li" key={s.id} delay={(i % 3) * 80} className="tilt-card card flex flex-col overflow-hidden">
                    <CardPhoto src={itemPhoto(`s${s.id}`)} fallback={`linear-gradient(135deg, ${d.color}, #1A4314)`}>
                      <div className="flex items-center justify-between text-xs font-bold">
                        <span className="rounded-full bg-white/20 px-2.5 py-1 backdrop-blur">{s.paddedId}</span>
                        <span className="text-white/90">{d.short}</span>
                      </div>
                    </CardPhoto>
                    <div className="flex flex-1 flex-col p-5">
                      <span className="w-fit rounded-full bg-sage px-2.5 py-1 text-[11px] font-bold text-forest">{s.evidenceLevel}</span>
                      <h3 className="mt-3 text-lg font-bold leading-snug text-forest">{s.title}</h3>
                      <p className="mt-2 flex-1 text-sm leading-relaxed text-ink/70">{s.shortDesc}</p>
                      <div className="mt-5 flex items-center justify-between gap-3">
                        <span className="line-clamp-1 text-xs text-ink/55">{s.applications}</span>
                        <button type="button" onClick={() => setSelected(s)} className="shrink-0 text-sm font-bold text-olive hover:text-forest">Details →</button>
                      </div>
                    </div>
                  </Reveal>
                );
              })}
            </ul>
            {visible.length < filtered.length && (
              <div className="mt-10 text-center">
                <button type="button" onClick={() => setLimit((l) => l + PAGE)} className="btn-forest">
                  Load more ({filtered.length - visible.length} remaining)
                </button>
              </div>
            )}
          </>
        )}
      </section>

      <ScienceDrawer science={selected} onClose={() => setSelected(null)} />
      <RequestModal
        open={joinOpen}
        onClose={closeJoin}
        title="Join a class"
        endpoint="join-class"
        optionLabel="Science"
        options={sciences.map((s) => s.title)}
        submitLabel="Request a seat"
        intro="Tell us which science you would like to study. We will confirm the next cohort."
      />
    </>
  );
}

function ScienceDrawer({ science, onClose }) {
  if (!science) return null;
  const d = domains.find((x) => x.id === science.domain);
  const details = scienceDetails(science);
  const linked = resources.filter((r) => r.linkedSciencesText && r.linkedSciencesText.includes(science.paddedId)).slice(0, 4);
  return (
    <Drawer open onClose={onClose} eyebrow={`${science.paddedId} of 108 · ${science.domain}`} title={science.title}>
      <div className="flex flex-wrap gap-2">
        <span className="rounded-full px-3 py-1 text-xs font-bold text-white" style={{ background: d.color }}>{d.short}</span>
        <span className="rounded-full bg-sage px-3 py-1 text-xs font-bold text-forest">{science.evidenceLevel}</span>
      </div>
      <DetailBlock title="Overview">{details.longDesc}</DetailBlock>
      <DetailBlock title="Materials & methods">{science.materials}</DetailBlock>
      <DetailBlock title="Applications">{science.applications}</DetailBlock>
      <DetailBlock title="How it is documented">
        <ol className="list-decimal space-y-2 pl-5">
          <li>{details.step1}</li>
          <li>{details.step2}</li>
          <li>{details.step3}</li>
        </ol>
      </DetailBlock>
      {linked.length > 0 && (
        <DetailBlock title="Linked resource categories">
          <ul className="space-y-1.5">
            {linked.map((r) => <li key={r.id}><span className="font-semibold text-forest">{r.paddedId}</span> {r.title}</li>)}
          </ul>
        </DetailBlock>
      )}
      <div className="rounded-xl border border-amberGold/50 bg-amberGold/10 p-4 text-xs leading-relaxed text-ink/80">{details.safetyNote}</div>
    </Drawer>
  );
}
