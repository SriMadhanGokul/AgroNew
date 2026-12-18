import { itemPhoto } from './itemPhotos.js';

/** Hero photos for the content and directory pages. Each id was checked to be free and not used elsewhere on the site. */
const IDS = {
  about: '1595433306946-233f47e4af3a',
  services: '1454165804606-c3d57bc86b40',
  community: '1582213782179-e0d53f98f2ca',
  events: '1568992687947-868a62a9f521',
  knowledge: '1608280392091-724833b66c2b',
  academy: '1509062522246-3755977927d7',
  contact: '1686771416282-3888ddaf249b',
  sciences: '1614308459036-779d0dfe51ff',
  resources: '1551772413-6c1b7dc18548',
  resell: '1674027392857-9aed6e8ecab9',
  partners: '1524486361537-8ad15938e1a3',
};

/** Hero photo URL for a page slug. */
export function pageImage(slug, width = 1600) {
  return `https://images.unsplash.com/photo-${IDS[slug]}?q=80&w=${width}&auto=format&fit=crop`;
}
