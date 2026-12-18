import sciences from './client/sciences.json';
import domains from './client/domains.json';
import resources from './client/resources.json';
import pillars from './client/pillars.json';
import partners from './client/partners.json';
import partnerTypes from './client/partnerTypes.json';
import portals from './client/portals.json';
import resell from './client/resell.json';

export { sciences, domains, resources, pillars, partners, partnerTypes, portals, resell };

/** Long description, materials and safety note for a science, built the same way the client page does. */
export function scienceDetails(s) {
  const step2 =
    s.evidenceLevel === 'Lab-Verified'
      ? 'Cross-referenced with peer-reviewed scientific literature, soil/bio-lab testing, and measurable field or clinical indicators.'
      : s.evidenceLevel === 'Traditional System'
        ? 'Archived from classical texts and living traditions, evaluated for safety, sustainability, and practical complementary application.'
        : 'Explored through open-minded observational studies, qualitative feedback, and transparent comparison with modern physics and biology.';
  const safetyNote =
    s.evidenceLevel === 'Lab-Verified'
      ? 'Evidence Status: Established / Lab-Verified. Supported by scientific research or field measurements. Always apply standard safety guidelines and consult qualified professionals for clinical needs.'
      : s.evidenceLevel === 'Traditional System'
        ? 'Evidence Status: Traditional Knowledge System. Preserved for cultural heritage, preventive wellness, and regenerative practice. Evidence varies by specific protocol; consult qualified practitioners for medical conditions.'
        : 'Evidence Status: Complementary / Exploratory. Presented for reflective wellness, relaxation, and interdisciplinary inquiry. Should not be used as a substitute for proven medical diagnosis or treatment.';
  return {
    longDesc: `${s.title} is part of Agrospace's ${s.domain} pillar (${s.paddedId} of 108). ${s.shortDesc} Rooted in a synthesis of classical knowledge lineages and contemporary inquiry, this discipline explores how natural systems, human biology, and mindful living reinforce one another across farms, homes, and communities.`,
    step1: "Documented through Agrospace's network of regional nurseries, indigenous Goshalas, traditional practitioners, and rural elders across India.",
    step2,
    step3: "Translated into open workshops, on-farm cohorts, and sustainable solutions within Agrospace's 54 Resource Categories & 12 Business Wings.",
    safetyNote,
  };
}

/** Step notes and quality note for a resource, built the same way the client page does. */
export function resourceDetails(r) {
  return {
    longDesc: `${r.title} (${r.paddedId} of 54) belongs to the ${r.pillar} pillar and is sourced through ${r.sourceOrigin}. ${r.shortDesc} It supports practical implementation of our 108 Integrated Life Sciences by providing traceable inputs, clear specifications, and alignment with zero-chemical stewardship.`,
    step1: `Aggregated from ${r.sourceOrigin} partners across Agrospace's decentralized network of nurseries, farms, Goshalas, and producers.`,
    step2: `Reviewed for origin clarity, zero-chemical handling, moisture/purity stability, and alignment with ${r.linkedSciencesText}.`,
    step3: 'Available for open-farm training sessions, class kits, bulk/institutional supply, and ecosystem channels.',
    qualityNote: `Source category: ${r.sourceOrigin}. Verify batch specs, storage conditions, and application instructions before use. Traditional, botanical, and complementary items support educational and wellness contexts rather than clinical medical care.`,
  };
}
