import { COMPANY, AFFILIATE_PLATFORMS, COMMUNITY_DIVISIONS } from './brief.js';

/**
 * Content for the brief's additional pages. Each page is a list of sections:
 * type 'cards' (title + text), 'pills', 'steps' (numbered) or 'list' (bullets).
 * Only approved wording from the brief is used. No statistics or sample records are shown.
 */
export const PAGES = {
  about: {
    title: 'About AGROSPACE',
    badge: 'About us',
    text: COMPANY.profile,
    sections: [
      {
        title: 'Vision and mission',
        type: 'cards',
        items: [
          { title: 'Vision', text: COMPANY.vision },
          { title: 'Mission', text: COMPANY.mission },
        ],
      },
      {
        title: 'Our 3R business model',
        type: 'cards',
        items: [
          { title: 'Research', text: 'Knowledge and advisory hub: research, document, analyze and validate knowledge across integrated life sciences.' },
          { title: 'Resource', text: 'Sourcing and infrastructure network: identify, connect, map and organize natural and agricultural resources.' },
          { title: 'Resell', text: 'Market access and distribution: connect products and resources to consumers, businesses and institutions.' },
        ],
      },
      {
        title: 'Organizational architecture',
        type: 'cards',
        items: [
          { title: 'AGROSPACE Research & Eco Innovation Pvt. Ltd.', text: 'Central research, resource aggregation, business coordination and ecosystem platform.' },
          ...AFFILIATE_PLATFORMS.map((p) => ({ title: p.name, text: p.role })),
          { title: 'ARVI & RV CREATORS', text: 'Creative, media, event, communication and promotional services, subject to final brand and operating approval.' },
        ],
      },
      {
        title: 'Our goals',
        type: 'list',
        items: [
          'Connect multidisciplinary knowledge and expertise.',
          'Map and organize distributed natural and agricultural resources.',
          'Support farmers, nurseries, manufacturers and rural enterprises with market access.',
          'Promote responsible, traceable and quality-conscious sourcing.',
          'Encourage research, documentation, training and institutional collaboration.',
          'Support biodiversity awareness and sustainable environmental initiatives.',
          'Create opportunities for students, experts, volunteers and entrepreneurs.',
        ],
      },
      {
        title: 'Founder and leadership',
        type: 'note',
        items: ['Leadership profiles are published once AGROSPACE has approved the biography, photograph and public contact details.'],
      },
    ],
  },

  services: {
    title: 'Our services',
    badge: 'Services',
    text: 'AGROSPACE connects expertise, resources and service providers to support farmers, researchers, nurseries, institutions and communities in achieving sustainable growth.',
    sections: [
      {
        title: 'Service categories',
        type: 'pills',
        items: [
          'Research & Consultancy', 'Nursery & Plant Supply', 'Agricultural Services', 'Herbal & Ayurveda Services',
          'Garden & Landscape Design', 'Organic Inputs & Biofertilizers', 'Processing & Manufacturing', 'Eco Products & Solutions',
          'Education & Training', 'Events & Campaigns', 'Other Services',
        ],
      },
      {
        title: 'Why choose AGROSPACE',
        type: 'list',
        items: [
          'Collaborative network of service providers.',
          'Integrated knowledge and resource discovery.',
          'Quality-conscious and transparent partner information.',
          'Eco-conscious and context-sensitive approach.',
          'Coordination across multiple domains.',
          'Broader opportunities for communities and enterprises.',
        ],
      },
      {
        title: 'Scope and responsibility',
        type: 'note',
        items: [
          'For garden and plant-related services, AGROSPACE may offer research, concept coordination, plant and resource supply, training and market connections. Planting, civil works, installation, maintenance and aftercare are included only when separately agreed and assigned to a named provider under a clear scope, quotation and responsibility arrangement.',
        ],
      },
    ],
  },

  community: {
    title: 'AGROSPACE Community',
    badge: 'Connect • Collaborate • Grow together',
    text: 'A collaborative network of farmers, scientists, experts, researchers, institutions, enterprises, students and people working towards a sustainable future.',
    sections: [
      {
        title: '24 community divisions',
        type: 'pills',
        items: COMMUNITY_DIVISIONS,
      },
      {
        title: 'How membership works',
        type: 'steps',
        items: [
          'Choose your member category. You can pick more than one area of interest.',
          'Verify your mobile number and, where required, your email.',
          'Complete your profile with your organization, expertise, location and interests.',
          'Upload supporting documents only where they are needed, and accept the privacy notice.',
          'Submit for review where verification is required.',
        ],
      },
      {
        title: 'Verification status labels',
        type: 'cards',
        items: [
          { title: 'Profile submitted', text: 'Your application has been received.' },
          { title: 'Under review', text: 'AGROSPACE is checking the details you provided.' },
          { title: 'Documents checked', text: 'The documents you uploaded have been reviewed.' },
          { title: 'Verified for listed details', text: 'Only the details listed are verified, and the check date is shown. This is not a government approval, licence or scientific endorsement.' },
        ],
      },
      {
        title: 'Member registration',
        type: 'note',
        items: ['Online member registration is not yet connected to this website. Until then, contact AGROSPACE to join the community.'],
      },
    ],
  },

  events: {
    title: 'Events & activities',
    badge: 'Learn • Participate • Collaborate • Create impact',
    text: 'Discover workshops, training programmes, research seminars, exhibitions, plantation drives and awareness initiatives for a greener, healthier and more sustainable future.',
    sections: [
      {
        title: 'Event categories',
        type: 'pills',
        items: [
          'Workshops & Training', 'Awareness Campaigns', 'Plantation Drives', 'Research Seminars', 'Exhibitions & Fairs',
          'Community Programmes', 'Webinars & Online Events', 'Special Events', 'Farmer Programmes', 'Student and Youth Programmes',
        ],
      },
      {
        title: 'Event calendar',
        type: 'note',
        items: ['No events are listed yet. The event calendar and registration will appear here once AGROSPACE publishes its first approved events.'],
      },
    ],
  },

  knowledge: {
    title: 'Knowledge Centre',
    badge: 'Knowledge centre',
    text: 'Plant knowledge, research, cultivation guides and traditional knowledge documentation, reviewed before publication.',
    sections: [
      {
        title: 'Main sections',
        type: 'pills',
        items: [
          '108 Integrated Life Sciences', 'Plant Dictionary', '54 Resource Categories', 'Agriculture and cultivation guides',
          '24 Integrated Agriculture Methods', 'Medicinal and aromatic plant knowledge', 'Ayurveda and traditional knowledge documentation',
          'Biodiversity and environmental knowledge', 'Research papers and publications', 'Articles and blogs',
          'Videos and webinars', 'Case studies and project reports', 'Downloadable resources and educational material',
        ],
      },
      {
        title: 'Plant dictionary fields',
        type: 'list',
        items: [
          'Common name and scientific name, with family and local names.',
          'Plant description and identification features.',
          'Habitat and distribution, where verified.',
          'Cultivation and propagation.',
          'Soil, water and climate requirements.',
          'Uses and traditional knowledge references.',
          'Harvesting and post-harvest handling.',
          'Safety and conservation status where applicable.',
          'References, reviewer and last-updated date.',
        ],
      },
      {
        title: 'How content is published',
        type: 'steps',
        items: [
          'A contributor submits an article or resource.',
          'An editor checks relevance, source, attribution and accuracy.',
          'A subject expert reviews technical content where necessary.',
          'AGROSPACE approves and publishes the content.',
          'Content is categorized, tagged and linked to related pages.',
          'Revision history and correction requests are kept.',
        ],
      },
      {
        title: 'Important note',
        type: 'note',
        items: ['Medical claims are not presented as treatment advice without suitable evidence and expert review. Traditional-use information is labelled as such, with references and safety context.'],
      },
    ],
  },

  academy: {
    title: 'AGROSPACE Academy',
    badge: 'Learn • Research • Practice • Innovate',
    text: 'Practical courses in agriculture, nursery management, medicinal plants, biodiversity, garden planning and natural product entrepreneurship.',
    sections: [
      {
        title: 'Educational divisions',
        type: 'pills',
        items: [
          'Agriculture and Organic Farming', 'Nursery Management', 'Medicinal Plant Cultivation', 'Herbal Raw Material Identification',
          'Biodiversity and Environmental Education', 'Garden Planning', 'Food Processing', 'Natural Product Entrepreneurship',
          'Rural Business Development', 'Research and Documentation', 'Sustainable Resource Management', 'Eco-Innovation and Recycling',
        ],
      },
      {
        title: 'Certificates',
        type: 'note',
        items: ['Certificates are issued only by authorized AGROSPACE administrators and state the issuing organization and nature of the course. They do not imply statutory accreditation.'],
      },
    ],
  },

  contact: {
    title: 'Contact AGROSPACE',
    badge: 'Contact',
    text: 'Get in touch to register as a partner, source a resource, request a service or join the community.',
    sections: [
      {
        title: 'Start here',
        type: 'cards',
        items: [
          { title: 'Register as a partner', text: 'Nurseries, Goshalas, manufacturers, colleges, NGOs and researchers can join the partner network.', to: '/partners?register=1' },
          { title: 'Source a resource', text: 'Tell us which resource category you need and we will connect you with partners.', to: '/resources?source=1' },
          { title: 'Request a service', text: 'Browse the services AGROSPACE coordinates and send an enquiry.', to: '/services' },
          { title: 'Join the community', text: 'See the community divisions and how membership works.', to: '/community' },
        ],
      },
      {
        title: 'Email',
        type: 'note',
        items: ['Write to us at the address in the footer. Full office and contact details will be confirmed by AGROSPACE.'],
      },
    ],
  },
};

export const PAGE_TITLES = Object.fromEntries(
  Object.entries(PAGES).map(([slug, p]) => [`/${slug}`, `${p.title} | AGROSPACE®`]),
);
