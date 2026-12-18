import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { SITE } from '../../data/site.js';
import { SafeImage, isEmail, useFormValidation } from '../ui/common.jsx';
import { YoutubeIcon as Youtube, FacebookIcon as Facebook, LinkedinIcon as Linkedin } from '../ui/BrandIcons.jsx';
import { useToast } from '../../context/ToastContext.jsx';
import { submitForm } from '../../api/client.js';

const QUICK = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Research', to: '/research' },
  { label: 'Resources', to: '/resources' },
  { label: 'Products', to: '/products' },
];
const NETWORK = [
  { label: 'Services', to: '/services' },
  { label: 'Network', to: '/network' },
  { label: 'Knowledge Centre', to: '/knowledge-centre' },
  { label: 'Events', to: '/events' },
  { label: 'Partner With Us', to: '/partner-with-us' },
];
const SUPPORT = [
  { label: 'Contact', to: '/contact' },
  { label: 'FAQ', to: '/contact#faq' },
  { label: 'Privacy Policy', to: '/contact#privacy' },
  { label: 'Terms & Conditions', to: '/contact#terms' },
  { label: 'Sitemap', to: '/contact#sitemap' },
];

function NewsletterForm() {
  const toast = useToast();
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const { errors, validate, clearField } = useFormValidation({
    email: (v) => (!v ? 'Please enter your email address.' : isEmail(v) ? '' : 'Enter a valid email address.'),
  });

  const onSubmit = async (e) => {
    e.preventDefault();
    if (Object.keys(validate({ email })).length) return;
    setLoading(true);
    try {
      await submitForm('newsletter', { email });
      toast.show('Thanks for subscribing! Watch your inbox.');
      setEmail('');
    } catch {
      toast.show('Subscription failed. Please try again.', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={onSubmit} noValidate className="mt-4">
      <label htmlFor="newsletter-email" className="sr-only">Email address</label>
      <div className="relative">
        <input
          id="newsletter-email"
          type="email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            clearField('email');
          }}
          placeholder="Enter your email address"
          aria-invalid={Boolean(errors.email)}
          aria-describedby={errors.email ? 'newsletter-error' : undefined}
          className="w-full rounded-full bg-white py-3 pl-5 pr-14 text-sm text-ink placeholder:text-muted focus:outline-none focus:ring-4 focus:ring-gold/40"
        />
        <button
          type="submit"
          disabled={loading}
          aria-label="Subscribe"
          className="absolute right-1.5 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-brand-600 text-white transition hover:bg-brand-500 disabled:opacity-60"
        >
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
      {errors.email && (
        <p id="newsletter-error" className="error-text text-red-200">
          {errors.email}
        </p>
      )}
    </form>
  );
}

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-gradient-to-b from-brand-800 to-brand-900 text-white">
      <div className="pointer-events-none absolute -left-10 bottom-0 h-40 w-40 rounded-full bg-brand-500/20 blur-3xl" aria-hidden="true" />
      <div className="pointer-events-none absolute -right-10 top-10 h-48 w-48 rounded-full bg-gold/10 blur-3xl" aria-hidden="true" />
      <div className="container-x relative grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-4">
          <Link to="/" className="flex items-center gap-3">
            <SafeImage src="/favicon.svg" alt="" className="h-12 w-12" />
            <div className="leading-tight">
              <div className="heading-serif text-3xl font-bold">
                AGROSPACE<sup className="text-[10px]">™</sup>
              </div>
              <div className="text-xs text-white/70">{SITE.tagline}</div>
            </div>
          </Link>
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-white/75">
            Building a sustainable future through science, knowledge and collaboration.
          </p>
          <div className="mt-5 flex items-center gap-3">
            <a href="https://www.youtube.com" target="_blank" rel="noreferrer" aria-label="YouTube" className="rounded-full bg-white/10 p-2.5 transition hover:bg-gold hover:text-brand-900"><Youtube className="h-4 w-4" /></a>
            <a href="https://www.facebook.com" target="_blank" rel="noreferrer" aria-label="Facebook" className="rounded-full bg-white/10 p-2.5 transition hover:bg-gold hover:text-brand-900"><Facebook className="h-4 w-4" /></a>
            <a href="https://www.linkedin.com" target="_blank" rel="noreferrer" aria-label="LinkedIn" className="rounded-full bg-white/10 p-2.5 transition hover:bg-gold hover:text-brand-900"><Linkedin className="h-4 w-4" /></a>
            <a href="https://x.com" target="_blank" rel="noreferrer" aria-label="X" className="rounded-full bg-white/10 px-3 py-2 text-sm font-bold transition hover:bg-gold hover:text-brand-900">𝕏</a>
          </div>
        </div>

        <FooterColumn title="Quick Links" links={QUICK} />
        <FooterColumn title="Our Network" links={NETWORK} />
        <FooterColumn title="Support" links={SUPPORT} />

        <div className="sm:col-span-2 lg:col-span-2">
          <h3 className="text-base font-semibold text-gold">Subscribe to Our Newsletter</h3>
          <p className="mt-2 text-sm text-white/75">Get the latest updates on agriculture, research and sustainability.</p>
          <NewsletterForm />
        </div>
      </div>

      <div className="relative border-t border-white/10">
        <div className="container-x flex flex-col gap-2 py-5 text-xs text-white/75 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} AGROSPACE. All Rights Reserved. | One Earth - One Life - Infinite Knowledge™</p>
          <p className="text-white/60">Follow us on the social channels above</p>
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({ title, links }) {
  return (
    <div>
      <h3 className="text-base font-semibold text-gold">{title}</h3>
      <ul className="mt-4 space-y-2.5 text-sm">
        {links.map((l) => (
          <li key={l.label}>
            <Link to={l.to} className="text-white/80 transition hover:translate-x-1 hover:text-gold inline-block">
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
