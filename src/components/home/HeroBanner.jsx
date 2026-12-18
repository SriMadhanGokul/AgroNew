import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import Reveal from '../ui/Reveal.jsx';
import Globe3D from './Globe3D.jsx';
import { HERO_STATS } from '../../data/site.js';

/** Globe diameter in px, scaled to the banner width (about 30% of it, capped at 400px). */
function useGlobeSize() {
  const [size, setSize] = useState(300);
  useEffect(() => {
    const update = () => setSize(Math.min(400, Math.round(window.innerWidth * 0.3)));
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, []);
  return size;
}

/** Soft decorative layers behind the globe: warm glow, slow light rays, two rings and floating accents. */
const SPARKS = [
  { top: '6%', left: '20%', size: 8, delay: '0s', color: '#FFE27A' },
  { top: '18%', left: '88%', size: 6, delay: '1.2s', color: '#ffffff' },
  { top: '70%', left: '6%', size: 7, delay: '2.4s', color: '#FFE27A' },
  { top: '84%', left: '80%', size: 9, delay: '0.8s', color: '#9fd66b' },
  { top: '42%', left: '98%', size: 5, delay: '3s', color: '#ffffff' },
];

function GlobeDecor({ size }) {
  const outer = Math.round(size * 1.55);
  return (
    <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2" style={{ width: outer, height: outer }}>
      <div className="globe-glow absolute inset-0 rounded-full" />
      <div className="globe-rays absolute inset-0 rounded-full opacity-70" />
      <div className="orbit-ring absolute inset-[8%] rounded-full border border-dashed border-white/50" />
      <div className="orbit-ring-rev absolute inset-[2%] rounded-full border border-amberGold/60 border-t-transparent border-l-transparent" />
      {SPARKS.map((s, i) => (
        <span
          key={i}
          className="float-y absolute rounded-full shadow-[0_0_10px_3px_rgba(255,236,150,0.7)]"
          style={{ top: s.top, left: s.left, width: s.size, height: s.size, background: s.color, animationDelay: s.delay }}
        />
      ))}
    </div>
  );
}

/**
 * Hero with the same wide composition on every screen. The banner photo keeps its
 * own 2000:860 ratio, so the globe sits on the centre of the infinity loop at any
 * width. On desktop the copy sits on the left of the banner. On mobile the copy
 * sits below the banner.
 */
export default function HeroBanner() {
  const globeSize = useGlobeSize();

  return (
    <section className="relative isolate">
      <div className="relative aspect-[2000/860] overflow-hidden bg-sky-100">
        <img
          src="/images/hero-banner.webp"
          alt="Lab research, a farmer tending crops, a cow and fresh vegetables inside a green infinity loop over a sunlit farm landscape"
          className="absolute inset-0 h-full w-full object-cover object-center"
          loading="eager"
          fetchPriority="high"
          decoding="async"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-white/20 to-transparent lg:bg-gradient-to-r lg:from-white/85 lg:via-white/10 lg:to-transparent" aria-hidden="true" />

        {/* Globe: centred on the loop crossing, the same spot on every screen */}
        <Reveal
          delay={120}
          className="absolute left-[73%] top-[46%] -translate-x-1/2 -translate-y-1/2"
          style={{ width: globeSize, height: globeSize }}
        >
          <GlobeDecor size={globeSize} />
          <div className="relative z-10">
            <Globe3D size={globeSize} />
          </div>
        </Reveal>
      </div>

      {/* Copy: below the banner on mobile, over the left of the banner on desktop */}
      <div className="container-x relative z-10 py-10 lg:absolute lg:inset-0 lg:flex lg:items-center lg:py-0">
        <div className="flex w-full flex-col items-center text-center lg:max-w-[38%] lg:items-start lg:text-left">
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-forest/15 bg-white/85 px-4 py-1.5 text-xs font-bold text-forest shadow-sm backdrop-blur">
              <span className="h-2 w-2 animate-pulse rounded-full bg-amberGold" />
              3R Architecture · Research → Resource → Resell
            </span>
          </Reveal>
          <Reveal delay={80}>
            <h1 className="mt-4 text-4xl font-extrabold leading-[1.06] tracking-tight text-forest sm:text-5xl lg:text-[3.2rem]">
              Integrated Life Sciences
              <span className="block font-serif font-semibold italic text-olive">Architecture</span>
            </h1>
          </Reveal>
          <Reveal delay={160}>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-ink/80 sm:text-lg lg:text-[0.95rem]">
              One directory linking <strong>108 life sciences</strong> to <strong>54 resource categories</strong> and <strong>12 resell categories</strong>, supported by partners from nurseries and Goshalas to labs, NGOs and colleges.
            </p>
          </Reveal>
          <Reveal delay={240} className="mt-6 flex flex-wrap justify-center gap-3 lg:justify-start">
            <Link to="/sciences" className="btn-forest">Explore 108 sciences <ArrowRight className="h-4 w-4" /></Link>
            <Link to="/resources" className="btn-amber">Browse 54 resources</Link>
            <Link to="/partners?register=1" className="btn-ghost">Register Partner</Link>
          </Reveal>
          <Reveal delay={320} className="mt-6 grid w-full max-w-xl grid-cols-2 gap-3 sm:grid-cols-4">
            {HERO_STATS.map((s) => (
              <div key={s.label} className="rounded-2xl border border-white/70 bg-white/85 px-4 py-3 shadow-sm backdrop-blur">
                <div className="text-xl font-extrabold text-forest sm:text-2xl">{s.value}</div>
                <div className="text-[11px] font-semibold leading-tight text-ink/70 sm:text-xs">{s.label}</div>
              </div>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
