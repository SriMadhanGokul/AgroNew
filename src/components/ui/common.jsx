import { useEffect, useId, useRef, useState } from 'react';
import { X, SearchX } from 'lucide-react';
import Reveal from './Reveal.jsx';

export function SectionHeading({ eyebrow, title, subtitle, align = 'center', className = '' }) {
  const alignCls = align === 'center' ? 'mx-auto text-center' : 'text-left';
  return (
    <div className={`max-w-3xl ${alignCls} ${className}`}>
      {eyebrow && <Reveal><p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-olive">{eyebrow}</p></Reveal>}
      <Reveal delay={80}>
        <h2 className="font-serif text-3xl font-bold leading-tight text-forest sm:text-4xl">{title}</h2>
      </Reveal>
      {subtitle && <Reveal delay={160}><p className="mt-4 text-base leading-relaxed text-ink/70 sm:text-lg">{subtitle}</p></Reveal>}
    </div>
  );
}

/** Dark forest hero used at the top of every directory page (mirrors the client's hero). */
export function PageHero({ breadcrumb, badge, title, accent, text, children, stats, image }) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-forestDark via-forest to-[#25571B] text-white">
      {image && (
        <>
          <img src={image} alt="" fetchPriority="high" decoding="async" className="absolute inset-0 h-full w-full object-cover" aria-hidden="true" />
          <div className="absolute inset-0 bg-gradient-to-r from-forestDark/85 via-forestDark/40 to-transparent" aria-hidden="true" />
        </>
      )}
      <div className="pointer-events-none absolute -left-24 -top-24 h-96 w-96 rounded-full bg-olive/30 blur-3xl" aria-hidden="true" />
      <div className="pointer-events-none absolute bottom-0 right-1/4 h-96 w-96 rounded-full bg-amberGold/15 blur-3xl" aria-hidden="true" />
      <div className="container-x relative z-10 py-12 lg:py-16">
        {(badge || breadcrumb) && (
          <div className="mb-5 flex flex-wrap items-center gap-2 text-xs font-semibold">
            {badge && (
              <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-amberGold">
                <span className="h-2 w-2 animate-pulse rounded-full bg-amberGold" />
                {badge}
              </span>
            )}
            {breadcrumb && <span className="text-white/60">{breadcrumb}</span>}
          </div>
        )}
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-7">
            <Reveal>
              <h1 className="text-4xl font-extrabold leading-[1.1] tracking-tight sm:text-5xl">
                {title}
                {accent && (
                  <>
                    <br />
                    <span className="font-serif font-semibold italic text-amberGold">{accent}</span>
                  </>
                )}
              </h1>
            </Reveal>
            {text && (
              <Reveal delay={100}>
                <p className="max-w-xl text-sm leading-relaxed text-white/85 sm:text-base">{text}</p>
              </Reveal>
            )}
            {children && <Reveal delay={180} className="flex flex-wrap gap-3 pt-1">{children}</Reveal>}
          </div>
          {stats && (
            <Reveal delay={200} className="grid grid-cols-3 gap-3 lg:col-span-5">
              {stats.map((s) => (
                <div key={s.label} className="relative overflow-hidden rounded-2xl border border-white/40 bg-white/20 p-4 shadow-[0_10px_30px_-10px_rgba(0,0,0,0.35),inset_0_1px_0_rgba(255,255,255,0.45)] backdrop-blur-md">
                  <span className="pointer-events-none absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-white/25 to-transparent" aria-hidden="true" />
                  <div className="relative text-xl font-extrabold text-amberGold drop-shadow-[0_1px_3px_rgba(0,0,0,0.45)] sm:text-2xl">{s.value}</div>
                  <div className="relative mt-1 text-[11px] font-semibold leading-tight text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.5)]">{s.label}</div>
                </div>
              ))}
            </Reveal>
          )}
        </div>
      </div>
    </section>
  );
}

export function EmptyState({ title, message, action }) {
  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-forest/30 bg-white/70 px-6 py-14 text-center">
      <SearchX className="mb-3 h-10 w-10 text-olive" aria-hidden="true" />
      <h3 className="text-lg font-bold text-forest">{title}</h3>
      <p className="mt-1 max-w-md text-sm text-ink/65">{message}</p>
      {action && <div className="mt-5">{action}</div>}
    </div>
  );
}

/** Centered dialog. Closes on Escape and backdrop click, restores focus on close. */
export function Modal({ open, onClose, title, children, wide = false }) {
  const dialogRef = useRef(null);
  const titleId = useId();
  const closeRef = useRef(onClose);
  useEffect(() => {
    closeRef.current = onClose;
  }, [onClose]);

  useEffect(() => {
    if (!open) return undefined;
    const previouslyFocused = document.activeElement;
    const onKey = (e) => {
      if (e.key === 'Escape') closeRef.current();
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    dialogRef.current?.focus();
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
      previouslyFocused?.focus?.();
    };
  }, [open]);

  if (!open) return null;
  return (
    <div className="fixed inset-0 z-[90] flex items-end justify-center sm:items-center sm:p-4">
      <button type="button" aria-label="Close dialog" onClick={onClose} className="anim-fade-in absolute inset-0 bg-forestDark/60 backdrop-blur-sm" />
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        tabIndex={-1}
        className={`anim-pop-in relative max-h-[92vh] w-full overflow-y-auto rounded-t-3xl bg-white p-6 shadow-2xl outline-none sm:rounded-3xl sm:p-8 ${wide ? 'sm:max-w-2xl' : 'sm:max-w-lg'}`}
      >
        <div className="mb-5 flex items-start justify-between gap-4">
          <h2 id={titleId} className="font-serif text-2xl font-bold text-forest">{title}</h2>
          <button type="button" onClick={onClose} aria-label="Close" className="rounded-full p-2 text-forest/70 hover:bg-sage hover:text-forest">
            <X className="h-5 w-5" />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}

/** Right-side detail panel. Same keyboard and focus behaviour as Modal. */
export function Drawer({ open, onClose, title, eyebrow, children }) {
  const panelRef = useRef(null);
  const titleId = useId();
  const closeRef = useRef(onClose);
  useEffect(() => {
    closeRef.current = onClose;
  }, [onClose]);

  useEffect(() => {
    if (!open) return undefined;
    const previouslyFocused = document.activeElement;
    const onKey = (e) => {
      if (e.key === 'Escape') closeRef.current();
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    panelRef.current?.focus();
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
      previouslyFocused?.focus?.();
    };
  }, [open]);

  if (!open) return null;
  return (
    <div className="fixed inset-0 z-[85]">
      <button type="button" aria-label="Close details" onClick={onClose} className="anim-fade-in absolute inset-0 bg-forestDark/50" />
      <aside
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        tabIndex={-1}
        className="anim-slide-in-right absolute right-0 top-0 flex h-full w-full max-w-xl flex-col overflow-hidden bg-canvas shadow-2xl outline-none"
      >
        <header className="flex items-start justify-between gap-4 border-b border-forest/10 bg-white px-6 py-5">
          <div className="min-w-0">
            {eyebrow && <p className="text-[11px] font-bold uppercase tracking-wider text-olive">{eyebrow}</p>}
            <h2 id={titleId} className="mt-1 font-serif text-2xl font-bold leading-snug text-forest">{title}</h2>
          </div>
          <button type="button" onClick={onClose} aria-label="Close" className="shrink-0 rounded-full p-2 text-forest/70 hover:bg-sage">
            <X className="h-5 w-5" />
          </button>
        </header>
        <div className="flex-1 space-y-6 overflow-y-auto p-6">{children}</div>
      </aside>
    </div>
  );
}

export function DetailBlock({ title, children }) {
  return (
    <section>
      <h3 className="mb-2 text-xs font-bold uppercase tracking-wider text-olive">{title}</h3>
      <div className="text-sm leading-relaxed text-ink/85">{children}</div>
    </section>
  );
}

/** Small pill-tab row, horizontally scrollable on phones. */
export function PillTabs({ label, items, value, onChange, counts }) {
  return (
    <div role="group" aria-label={label} className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:px-0">
      {items.map((it) => {
        const active = value === it.value;
        return (
          <button
            key={it.value}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(it.value)}
            className={`shrink-0 rounded-full border px-4 py-2 text-xs font-bold transition sm:text-sm ${active ? 'border-forest bg-forest text-white shadow' : 'border-forest/15 bg-white text-forest hover:border-olive'}`}
          >
            {it.label}
            {counts && <span className={`ml-1.5 ${active ? 'text-amberGold' : 'text-olive'}`}>{counts[it.value] ?? ''}</span>}
          </button>
        );
      })}
    </div>
  );
}

/** Returns [errors, validate, clearField] for simple field-level validation. rules: { field: (value, values) => message | '' } */
export function useFormValidation(rules) {
  const [errors, setErrors] = useState({});
  const validate = (values, only) => {
    const next = {};
    Object.entries(rules).forEach(([field, rule]) => {
      if (only && !only.includes(field)) return;
      const message = rule(values[field], values);
      if (message) next[field] = message;
    });
    setErrors(next);
    return next;
  };
  const clearField = (field) =>
    setErrors((e) => {
      if (!e[field]) return e;
      const copy = { ...e };
      delete copy[field];
      return copy;
    });
  return { errors, validate, clearField, setErrors };
}

export const isEmail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v || '');
export const isPhone = (v) => /^[+]?[0-9\s-]{10,15}$/.test(v || '');

export function Spinner({ label = 'Loading' }) {
  return (
    <div role="status" className="flex items-center justify-center gap-3 py-16 text-forest">
      <span className="h-5 w-5 animate-spin rounded-full border-2 border-forest/20 border-t-forest" aria-hidden="true" />
      <span className="text-sm font-semibold">{label}…</span>
    </div>
  );
}
