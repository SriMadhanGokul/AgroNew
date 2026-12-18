import { Link } from 'react-router-dom';
import { ArrowRight, FlaskConical, Sprout, ShoppingCart, Users } from 'lucide-react';
import Reveal from '../components/ui/Reveal.jsx';
import HeroBanner from '../components/home/HeroBanner.jsx';
import { SectionHeading } from '../components/ui/common.jsx';
import { THREE_R } from '../data/site.js';
import { DomainsSection, PillarsSection, PortalsSection, PartnerTypesSection, WhoWeAreSection, AffiliatesSection, FrameworksSection } from '../components/home/HomeSections.jsx';
import { sciences, resources, resell, partners, partnerTypes } from '../data/index.js';
import { THREE_R_PHOTOS, PARTNER_BAND_PHOTO } from '../data/photos.js';
import { itemPhoto } from '../data/itemPhotos.js';
import EcosystemStrip from '../components/home/EcosystemStrip.jsx';

const ICON = { research: FlaskConical, resource: Sprout, resell: ShoppingCart };

function ThreeR() {
  return (
    <section className="section container-x">
      <SectionHeading eyebrow="The 3R model" title="Research, resource and resell in one cycle" subtitle="Each science connects to the resource categories that support it, and each resource connects to the platform where it is sold." />
      <div className="mt-12 grid gap-6 md:grid-cols-3">
        {THREE_R.map((r, i) => {
          const Icon = ICON[r.key];
          return (
            <Reveal key={r.key} delay={i * 120} className="tilt-card card flex flex-col overflow-hidden">
              <div className="relative h-44 bg-cover bg-center" style={{ backgroundImage: `url(${THREE_R_PHOTOS[r.key]})` }} role="img" aria-label={`${r.title} photo`}>
                <span className="absolute inset-0" style={{ background: 'linear-gradient(180deg, transparent 30%, rgba(15,41,11,0.75) 100%)' }} aria-hidden="true" />
                <Icon className="absolute bottom-4 left-5 h-7 w-7 text-white drop-shadow" aria-hidden="true" />
                <span className="absolute right-5 top-4 font-serif text-4xl font-bold text-white drop-shadow">{r.value}</span>
              </div>
              <div className="flex flex-1 flex-col p-7">
                <h3 className="font-serif text-2xl font-bold text-forest">{r.title}</h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-ink/70">{r.text}</p>
                <Link to={r.to} className="mt-6 inline-flex w-fit items-center gap-2 text-sm font-bold text-forest hover:text-olive">
                  {r.cta} <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}

function Highlights() {
  const featuredSciences = sciences.filter((s) => s.evidenceLevel === 'Lab-Verified').slice(0, 3);
  const featuredResources = resources.slice(0, 3);
  return (
    <section className="section border-y border-forest/10 bg-white">
      <div className="container-x grid gap-12 lg:grid-cols-2">
        <div>
          <SectionHeading align="left" eyebrow="Research" title="Lab-verified sciences" />
          <ul className="mt-8 space-y-4">
            {featuredSciences.map((s, i) => (
              <Reveal as="li" key={s.id} delay={i * 100} className="card flex gap-4 p-5">
                <img src={itemPhoto(`s${s.id}`, 300)} alt="" loading="lazy" className="h-20 w-24 shrink-0 rounded-xl object-cover" />
                <span className="font-serif text-2xl font-bold text-olive">{s.paddedId}</span>
                <div>
                  <p className="font-bold text-forest">{s.title}</p>
                  <p className="mt-1 text-sm text-ink/70">{s.shortDesc}</p>
                </div>
              </Reveal>
            ))}
          </ul>
          <Link to="/sciences" className="mt-6 inline-flex items-center gap-2 font-bold text-forest hover:text-olive">View all 108 sciences <ArrowRight className="h-4 w-4" /></Link>
        </div>
        <div>
          <SectionHeading align="left" eyebrow="Resources" title="Resource categories" />
          <ul className="mt-8 space-y-4">
            {featuredResources.map((r, i) => (
              <Reveal as="li" key={r.id} delay={i * 100} className="card flex gap-4 p-5">
                <img src={itemPhoto(`r${r.id}`, 300)} alt="" loading="lazy" className="h-20 w-24 shrink-0 rounded-xl object-cover" />
                <span className="font-serif text-2xl font-bold text-olive">{r.paddedId}</span>
                <div>
                  <p className="font-bold text-forest">{r.title}</p>
                  <p className="mt-1 text-sm text-ink/70">{r.shortDesc}</p>
                </div>
              </Reveal>
            ))}
          </ul>
          <Link to="/resources" className="mt-6 inline-flex items-center gap-2 font-bold text-forest hover:text-olive">View all 54 categories <ArrowRight className="h-4 w-4" /></Link>
        </div>
      </div>
    </section>
  );
}

function PartnerBand() {
  return (
    <section className="container-x section">
      <Reveal className="relative overflow-hidden rounded-3xl p-8 text-white sm:p-12">
        <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url(${PARTNER_BAND_PHOTO})` }} aria-hidden="true" />
        <div className="absolute inset-0 bg-gradient-to-r from-forestDark/95 via-forest/85 to-olive/70" aria-hidden="true" />
        <div className="relative grid items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Users className="h-10 w-10 text-amberGold" aria-hidden="true" />
            <h2 className="mt-4 font-serif text-3xl font-bold sm:text-4xl">Ecosystem partners</h2>
            <p className="mt-3 max-w-xl text-white/85">
              {partnerTypes.length} partner types, from nurseries and Goshalas to colleges and researchers. Register your organisation or source a resource category from our network.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row lg:col-span-5 lg:flex-col xl:flex-row">
            <Link to="/partners?register=1" className="btn-white">Register Partner</Link>
            <Link to="/resources?source=1" className="btn-amber">Source / Partner</Link>
            <Link to="/partners" className="btn-ghost border-white/30 bg-transparent text-white hover:bg-white/10">View partners</Link>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <HeroBanner />
      <WhoWeAreSection />
      <ThreeR />
      <EcosystemStrip />
      <DomainsSection />
      <PillarsSection />
      <FrameworksSection />
      <Highlights />
      <PortalsSection />
      <AffiliatesSection />
      <PartnerTypesSection />
      <PartnerBand />
      <p className="container-x pb-4 text-center text-xs text-ink/50">{resell.length} resell categories route to {Object.keys(new Set(resell.map((c) => c.portal))).length} ecosystem portals.</p>
    </>
  );
}
