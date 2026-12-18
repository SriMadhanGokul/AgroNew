import { useEffect, useState } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { Menu, X, Leaf, Handshake, Plus } from 'lucide-react';
import { NAV_SECTIONS, SITE } from '../../data/site.js';

function ScrollManager() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      return;
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [pathname, hash]);
  return null;
}

function Brand() {
  return (
    <Link to="/" className="group flex min-w-0 shrink items-center gap-3" aria-label="AGROSPACE home">
      <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-forest to-olive shadow-md ring-2 ring-amberGold/50 transition group-hover:scale-105 sm:h-11 sm:w-11">
        <Leaf className="h-5 w-5 text-white" aria-hidden="true" />
      </span>
      <span className="min-w-0 leading-tight">
        <span className="block text-base font-extrabold tracking-tight text-forest sm:text-lg">
          AGROSPACE<sup className="text-[10px] font-bold">®</sup>
        </span>
        <span className="block truncate text-[10px] font-semibold uppercase tracking-wide text-olive sm:text-[11px]">{SITE.tagline}</span>
      </span>
    </Link>
  );
}

function Header() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  return (
    <header className="glass sticky top-0 z-40 border-b border-forest/10">
      <div className="container-x flex h-16 items-center justify-between gap-3 sm:h-20">
        <Brand />

        <nav aria-label="Sections" className="hidden items-center gap-1 rounded-full bg-forest/5 p-1 text-xs font-bold text-forest/80 xl:flex">
          {NAV_SECTIONS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) => `whitespace-nowrap rounded-full px-3.5 py-1.5 transition ${isActive ? 'bg-white text-forest shadow-sm' : 'hover:bg-white hover:text-forest'}`}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <Link to="/partners?register=1" className="btn-ghost hidden py-2.5 text-xs sm:inline-flex">
            <Plus className="h-3.5 w-3.5" /> Register Partner
          </Link>
          <Link to="/resources?source=1" aria-label="Source / Partner" className="btn-amber py-2.5 text-xs sm:text-sm">
            <Handshake className="h-4 w-4" /> <span className="hidden min-[420px]:inline">Source / Partner</span>
          </Link>
          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-label="Open menu"
            aria-expanded={open}
            aria-controls="mobile-menu"
            className="rounded-full p-2.5 text-forest hover:bg-sage xl:hidden"
          >
            <Menu className="h-6 w-6" />
          </button>
        </div>
      </div>

      <div className={`fixed inset-0 z-[80] overflow-hidden xl:hidden ${open ? '' : 'pointer-events-none'}`} aria-hidden={!open}>
        <button type="button" aria-label="Close menu" onClick={() => setOpen(false)} className={`absolute inset-0 bg-forestDark/50 transition-opacity duration-300 ${open ? 'opacity-100' : 'opacity-0'}`} />
        <nav
          id="mobile-menu"
          aria-label="Mobile"
          className={`absolute right-0 top-0 flex h-full w-[84%] max-w-sm flex-col bg-white shadow-2xl transition-transform duration-300 ease-out ${open ? 'translate-x-0' : 'translate-x-full'}`}
        >
          <div className="flex items-center justify-between border-b border-forest/10 px-5 py-4">
            <span className="font-serif text-lg font-bold text-forest">Menu</span>
            <button type="button" onClick={() => setOpen(false)} aria-label="Close menu" className="rounded-full p-2 hover:bg-sage">
              <X className="h-5 w-5" />
            </button>
          </div>
          <ul className="flex-1 space-y-1 overflow-y-auto p-3">
            {NAV_SECTIONS.map((item) => (
              <li key={item.to}>
                <NavLink to={item.to} end={item.to === '/'} className={({ isActive }) => `block rounded-xl px-4 py-3 font-semibold ${isActive ? 'bg-sage text-forest' : 'hover:bg-sage/60'}`}>
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
          <div className="space-y-3 border-t border-forest/10 p-5">
            <Link to="/partners?register=1" className="btn-ghost w-full">Register Partner</Link>
            <Link to="/resources?source=1" className="btn-amber w-full">Source / Partner</Link>
          </div>
        </nav>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer className="bg-gradient-to-b from-forest to-forestDark text-white">
      <div className="container-x grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
        <div>
          <div className="font-serif text-2xl font-bold">AGROSPACE<sup className="text-[10px]">®</sup></div>
          <p className="mt-2 text-xs font-semibold uppercase tracking-wide text-amberGold">{SITE.tagline}</p>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/75">
            One Earth · One Life · Infinite Knowledge. A structured directory linking research, resources and ecosystem partners.
          </p>
        </div>
        <FooterCol title="Directories" links={NAV_SECTIONS.slice(1)} />
        <FooterCol
          title="Company"
          links={[
            { label: 'About us', to: '/about' },
            { label: 'Services', to: '/services' },
            { label: 'Community', to: '/community' },
            { label: 'Events', to: '/events' },
            { label: 'Knowledge Centre', to: '/knowledge' },
            { label: 'Academy', to: '/academy' },
            { label: 'Contact', to: '/contact' },
          ]}
        />
        <FooterCol
          title="Take action"
          links={[
            { label: 'Register as a partner', to: '/partners?register=1' },
            { label: 'Source a resource', to: '/resources?source=1' },
            { label: 'Join a class', to: '/sciences?join=1' },
          ]}
        />
        <div>
          <h3 className="text-sm font-bold text-amberGold">Contact</h3>
          <a href={`mailto:${SITE.email}`} className="mt-4 block text-sm text-white/80 hover:text-amberGold">{SITE.email}</a>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-x py-5 text-xs text-white/65">
          © {new Date().getFullYear()} AGROSPACE® (Agrospace Research &amp; Eco Innovation Pvt. Ltd.). All rights reserved.
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, links }) {
  return (
    <div>
      <h3 className="text-sm font-bold text-amberGold">{title}</h3>
      <ul className="mt-4 space-y-2.5 text-sm">
        {links.map((l) => (
          <li key={l.to}>
            <Link to={l.to} className="text-white/80 transition hover:translate-x-1 hover:text-amberGold inline-block">{l.label}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Layout() {
  return (
    <div className="flex min-h-screen flex-col">
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-full focus:bg-amberGold focus:px-4 focus:py-2 focus:text-forestDark">
        Skip to content
      </a>
      <ScrollManager />
      <Header />
      <main id="main" className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
