import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { PageHero, SectionHeading } from '../components/ui/common.jsx';
import Reveal from '../components/ui/Reveal.jsx';
import { PAGES } from '../data/pages.js';
import { pageImage } from '../data/pageImages.js';

/** Shared template for the brief's content pages. Reuses the directory page hero and card styles. */
export default function ContentPage({ slug }) {
  const page = PAGES[slug];
  return (
    <>
      <PageHero badge={page.badge} title={page.title} text={page.text} image={pageImage(slug)} />
      {page.sections.map((s) => (
        <section key={s.title} className="section container-x">
          <SectionHeading align="left" title={s.title} />
          <div className="mt-10">
            {s.type === 'cards' && (
              <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {s.items.map((c, i) => (
                  <Reveal as="li" key={c.title} delay={(i % 3) * 80} className="tilt-card card flex h-full flex-col p-6">
                    <h3 className="font-serif text-xl font-bold text-forest">{c.title}</h3>
                    <p className="mt-3 flex-1 text-sm leading-relaxed text-ink/70">{c.text}</p>
                    {c.to && (
                      <Link to={c.to} className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-forest hover:text-olive">
                        Go <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </Link>
                    )}
                  </Reveal>
                ))}
              </ul>
            )}
            {s.type === 'pills' && (
              <ul className="flex flex-wrap gap-3">
                {s.items.map((item) => (
                  <li key={item} className="rounded-full border border-forest/15 bg-canvas px-4 py-2 text-sm font-bold text-forest">{item}</li>
                ))}
              </ul>
            )}
            {s.type === 'steps' && (
              <ol className="grid gap-4 md:grid-cols-2">
                {s.items.map((item, i) => (
                  <li key={item} className="card flex gap-4 p-5">
                    <span className="font-serif text-2xl font-bold text-olive">{String(i + 1).padStart(2, '0')}</span>
                    <span className="text-sm leading-relaxed text-ink/75">{item}</span>
                  </li>
                ))}
              </ol>
            )}
            {s.type === 'list' && (
              <ul className="grid gap-3 md:grid-cols-2">
                {s.items.map((item) => (
                  <li key={item} className="flex gap-3 text-sm leading-relaxed text-ink/75">
                    <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-amberGold" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            )}
            {s.type === 'note' && (
              <div className="card border-l-4 border-amberGold p-6 text-sm leading-relaxed text-ink/75">
                {s.items.map((item) => <p key={item}>{item}</p>)}
              </div>
            )}
          </div>
        </section>
      ))}
    </>
  );
}
