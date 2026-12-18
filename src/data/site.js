// Site-wide navigation and copy. Directory content lives in src/data/client/*.json,
// extracted from the client's three AGROSPACE pages.

export const NAV_SECTIONS = [
  { label: 'Home', to: '/' },
  { label: '108 Sciences', to: '/sciences' },
  { label: '54 Resources', to: '/resources' },
  { label: '12 Resell', to: '/resell' },
  { label: 'Ecosystem Partners', to: '/partners' },
];

export const SITE = {
  name: 'AGROSPACE®',
  tagline: 'Integrated Life Sciences Architecture',
  email: 'hello@agrospace.in',
};

export const EVIDENCE_LEVELS = ['All', 'Lab-Verified', 'Traditional System', 'Complementary'];

export const THREE_R = [
  {
    key: 'research',
    title: 'Research',
    value: '108',
    text: 'Integrated life sciences across nine balanced domains, from ancient Vedic and Indian healing systems to ecology and space science.',
    to: '/sciences',
    cta: 'Explore 108 sciences',
  },
  {
    key: 'resource',
    title: 'Resource',
    value: '54',
    text: 'Tangible resource categories across nine pillars, backed by nurseries, Goshalas, labs, NGOs and farmer communities.',
    to: '/resources',
    cta: 'Browse 54 categories',
  },
  {
    key: 'resell',
    title: 'Resell',
    value: '12',
    text: 'Resell categories routed to three dedicated platforms: Arvimart, Agrospacenaturehub and Vanamritha.',
    to: '/resell',
    cta: 'Go to 12 categories',
  },
];

export const HERO_STATS = [
  { value: '108', label: 'Life sciences' },
  { value: '54', label: 'Resource categories' },
  { value: '12', label: 'Resell categories' },
  { value: '9', label: 'Partner types' },
];
