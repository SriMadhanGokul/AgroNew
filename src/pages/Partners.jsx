import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, X, MapPin, Plus } from 'lucide-react';
import { PageHero, EmptyState, Drawer, DetailBlock, PillTabs, Modal, isEmail, useFormValidation } from '../components/ui/common.jsx';
import Reveal from '../components/ui/Reveal.jsx';
import { submitForm } from '../api/client.js';
import { useToast } from '../context/ToastContext.jsx';
import { partners as seedPartners, partnerTypes } from '../data/index.js';
import { itemPhoto } from '../data/itemPhotos.js';
import { pageImage } from '../data/pageImages.js';

export default function Partners() {
  const [params, setParams] = useSearchParams();
  const [partners, setPartners] = useState(seedPartners);
  const [type, setType] = useState('All');
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState(null);
  const registerOpen = params.get('register') === '1';

  const filtered = useMemo(() => {
    const term = query.trim().toLowerCase();
    return partners.filter(
      (p) =>
        (type === 'All' || p.type === type) &&
        (!term || `${p.name} ${p.location} ${p.categories} ${p.summary}`.toLowerCase().includes(term)),
    );
  }, [partners, type, query]);

  const typeItems = [{ value: 'All', label: 'All partners' }, ...partnerTypes.map((t) => ({ value: t, label: t }))];
  const typeCounts = Object.fromEntries(partnerTypes.map((t) => [t, partners.filter((p) => p.type === t).length]));
  const closeRegister = () => {
    params.delete('register');
    setParams(params, { replace: true });
  };

  return (
    <>
      <PageHero image={pageImage('partners')}
        badge="Ecosystem Partners"
        breadcrumb="Home › Partners"
        title="Ecosystem"
        accent="Partners"
        text="Nurseries, manufacturers, NGOs, corporates, Goshalas, farmer communities, colleges, researchers and business collaborators. Objective service, location and capability profiles for every partner."
        stats={[
          { value: String(partners.length), label: 'Partner profiles' },
          { value: String(partnerTypes.length), label: 'Partner types' },
          { value: '54', label: 'Linked resource categories' },
        ]}
      >
        <button type="button" onClick={() => setParams({ register: '1' })} className="btn-amber">
          <Plus className="h-4 w-4" /> Register Partner
        </button>
      </PageHero>

      <section className="glass sticky top-16 z-30 border-b border-forest/10 sm:top-20">
        <div className="container-x space-y-3 py-3.5">
          <div className="relative">
            <label htmlFor="partner-search" className="sr-only">Search partners</label>
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-forest/50" aria-hidden="true" />
            <input id="partner-search" type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search by name, location or capability…" className="input pl-10" />
            {query && (
              <button type="button" onClick={() => setQuery('')} aria-label="Clear search" className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-forest/60 hover:bg-sage">
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
          <PillTabs label="Filter by partner type" items={typeItems} value={type} counts={typeCounts} onChange={setType} />
        </div>
      </section>

      <section className="section container-x">
        <p className="mb-6 text-sm font-semibold text-forest" aria-live="polite">Showing {filtered.length} of {partners.length} partners</p>
        {filtered.length === 0 ? (
          <EmptyState title="No partners match" message="Try a different search or partner type." action={<button type="button" className="btn-ghost py-2" onClick={() => { setQuery(''); setType('All'); }}>Reset filters</button>} />
        ) : (
          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((p, i) => (
              <Reveal as="li" key={p.id} delay={(i % 3) * 80} className="tilt-card card flex flex-col overflow-hidden">
                {itemPhoto(p.id) && <img src={itemPhoto(p.id)} alt="" loading="lazy" decoding="async" className="h-44 w-full object-cover" />}
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-center justify-between gap-3">
                    <span className="rounded-full bg-sage px-3 py-1 text-[11px] font-bold text-forest">{p.type}</span>
                    <span className="text-xs font-bold text-olive">{p.id}</span>
                  </div>
                  <h3 className="mt-4 text-lg font-bold leading-snug text-forest">{p.name}</h3>
                  <p className="mt-2 flex items-start gap-1.5 text-sm text-ink/70"><MapPin className="mt-0.5 h-4 w-4 shrink-0 text-olive" aria-hidden="true" />{p.location}</p>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-ink/75">{p.summary}</p>
                  <button type="button" onClick={() => setSelected(p)} className="mt-5 w-fit text-sm font-bold text-olive hover:text-forest">View profile →</button>
                </div>
              </Reveal>
            ))}
          </ul>
        )}
      </section>

      <Drawer open={Boolean(selected)} onClose={() => setSelected(null)} eyebrow={selected ? `${selected.id} · ${selected.type}` : ''} title={selected?.name || ''}>
        {selected && (
          <>
            <DetailBlock title="Location">{selected.location}</DetailBlock>
            <DetailBlock title="Profile">{selected.summary}</DetailBlock>
            <DetailBlock title="Scope of work">{selected.scope}</DetailBlock>
            <DetailBlock title="Resource categories">
              <div className="flex flex-wrap gap-2">
                {selected.categories.split(',').map((c) => <span key={c} className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-forest ring-1 ring-forest/10">{c.trim()}</span>)}
              </div>
            </DetailBlock>
          </>
        )}
      </Drawer>

      <RegisterPartnerModal
        open={registerOpen}
        onClose={closeRegister}
        onRegistered={(entry) => setPartners((list) => [...list, entry])}
      />
    </>
  );
}

function RegisterPartnerModal({ open, onClose, onRegistered }) {
  const toast = useToast();
  const blank = { name: '', type: '', location: '', categories: '', summary: '', email: '' };
  const [form, setForm] = useState(blank);
  const [busy, setBusy] = useState(false);
  const { errors, validate, clearField, setErrors } = useFormValidation({
    name: (v) => (v.trim().length < 3 ? 'Enter the organisation or person name.' : ''),
    type: (v) => (v ? '' : 'Choose a partner type.'),
    location: (v) => (v.trim().length < 3 ? 'Enter a city and state.' : ''),
    categories: (v) => (v.trim().length < 5 ? 'List at least one resource category you supply.' : ''),
    summary: (v) => (v.trim().length < 20 ? 'Describe what you do (at least 20 characters).' : ''),
    email: (v) => (isEmail(v) ? '' : 'Enter a valid email address.'),
  });

  const change = (e) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
    clearField(e.target.name);
  };

  const submit = async (e) => {
    e.preventDefault();
    if (Object.keys(validate(form)).length) return;
    setBusy(true);
    try {
      const res = await submitForm('partner-register', form);
      const entry = {
        id: `P${String(Date.now()).slice(-4)}`,
        name: form.name.trim(),
        type: form.type,
        location: form.location.trim(),
        categories: form.categories.trim(),
        summary: form.summary.trim(),
        scope: 'Pending review by the partner team.',
      };
      onRegistered(entry);
      toast.show(`Registered. Reference ${res.reference}. Pending review.`);
      setForm(blank);
      setErrors({});
      onClose();
    } catch {
      toast.show('Registration failed. Please try again.', 'error');
    } finally {
      setBusy(false);
    }
  };

  return (
    <Modal open={open} onClose={onClose} title="Register Partner" wide>
      <p className="-mt-2 mb-5 text-sm text-ink/70">Add your organisation to the ecosystem directory. New profiles are reviewed before they go live.</p>
      <form onSubmit={submit} noValidate className="grid gap-4 sm:grid-cols-2">
        <Field label="Organisation or name" name="name" value={form.name} onChange={change} error={errors.name} />
        <div>
          <label htmlFor="ptype" className="label">Partner type</label>
          <select id="ptype" name="type" value={form.type} onChange={change} aria-invalid={Boolean(errors.type)} className="input">
            <option value="">Select…</option>
            {partnerTypes.map((t) => <option key={t} value={t}>{t}</option>)}
          </select>
          {errors.type && <p className="error-text">{errors.type}</p>}
        </div>
        <Field label="City & state" name="location" value={form.location} onChange={change} error={errors.location} />
        <Field label="Contact email" name="email" type="email" value={form.email} onChange={change} error={errors.email} />
        <div className="sm:col-span-2">
          <Field label="Resource categories you supply" name="categories" value={form.categories} onChange={change} error={errors.categories} placeholder="e.g. Heirloom & Indigenous Seeds, Living Soil & Bio-Substrates" />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="summary" className="label">What you do</label>
          <textarea id="summary" name="summary" rows={3} value={form.summary} onChange={change} aria-invalid={Boolean(errors.summary)} className="input" />
          {errors.summary && <p className="error-text">{errors.summary}</p>}
        </div>
        <div className="sm:col-span-2">
          <button type="submit" disabled={busy} className="btn-forest w-full">{busy ? 'Submitting…' : 'Submit registration'}</button>
        </div>
      </form>
    </Modal>
  );
}

function Field({ label, name, error, ...rest }) {
  return (
    <div>
      <label htmlFor={name} className="label">{label}</label>
      <input id={name} name={name} aria-invalid={Boolean(error)} aria-describedby={error ? `${name}-error` : undefined} className="input" {...rest} />
      {error && <p id={`${name}-error`} className="error-text">{error}</p>}
    </div>
  );
}
