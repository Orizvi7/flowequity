// Scene manifest for belairpalace.vercel.app.
// Every figure here must match Offering Circular No. SCG-EB5-2026-01, the Executive
// Summary and the Acquisition Due Diligence Brief. Do not add resort key counts,
// golf-designer names or program totals unless a signed agreement or an updated
// offering document supports them.

export type SceneLayout = 'cinema-fullscreen' | 'split-editorial' | 'masterplan-compare';

export interface SceneSpec {
  label: string;
  value: string;
}

export interface SceneConfig {
  id: string;
  sceneCode: string;
  title: string;
  subtitle: string;
  pillar: 'The Land' | 'The Enclave' | 'The Path' | 'Founding Round';
  layout: SceneLayout;
  media: {
    videoUrl: string;
    posterUrl: string;
    rawSiteImage?: string;
    masterRenderImage?: string;
  };
  sensoryTrigger?: {
    profileId: string;
    triggerAtSecond: number;
  };
  narrative: string;
  specs: SceneSpec[];
  /** Shown under the scene; keep it. */
  disclosure: string;
}

export const SENDEROS_SCENES: SceneConfig[] = [
  {
    id: 'senderos-land',
    sceneCode: 'SCENE 01',
    title: '1 Senderos Canyon — 263.89 Acres',
    subtitle: 'Bel Air’s largest remaining private landholding',
    pillar: 'The Land',
    layout: 'masterplan-compare',
    media: {
      videoUrl: '/media/scenes/01-site.mp4',
      posterUrl: '/media/scenes/01-site-poster.webp',
      rawSiteImage: '/media/scenes/01-raw-canyon-topography.webp',
      masterRenderImage: '/media/scenes/01-enclave-concept-plan.webp',
    },
    sensoryTrigger: { profileId: 'coastal-sage-cedar', triggerAtSecond: 2 },
    narrative:
      'Three contiguous raw parcels in the Santa Monica Mountains, bounded by Mulholland Drive, Moraga Drive, Bel Air Crest and Linda Flora Drive. The land is zoned LARE40 and un-entitled; more than 90% of it is too steep or protected to build.',
    specs: [
      { label: 'Site', value: '263.89 gross acres · 3 APNs' },
      { label: 'Zoning', value: 'LARE40 · un-entitled' },
      { label: 'Asking Price', value: '$39,000,000 (not under contract)' },
      { label: 'Buildable', value: '~20–34 net acres' },
    ],
    disclosure: 'Illustrative terrain, not a survey. The sponsor does not own or hold an option on the property.',
  },
  {
    id: 'senderos-enclave',
    sceneCode: 'SCENE 02',
    title: 'The Estate Enclave',
    subtitle: '17 proposed estate lots on the canyon floor and lower benches',
    pillar: 'The Enclave',
    layout: 'split-editorial',
    media: {
      videoUrl: '/media/scenes/02-enclave.mp4',
      posterUrl: '/media/scenes/02-enclave-poster.webp',
    },
    sensoryTrigger: { profileId: 'evening-bergamot-amber', triggerAtSecond: 4 },
    narrative:
      'A proposed Vesting Tentative Tract Map would create 17 estate lots while keeping 85–90% of the canyon as permanent private open space. Five 2.00-acre founding parcels (S-1 to S-5) are reserved for the founding round.',
    specs: [
      { label: 'Proposed Lots', value: '17 (conceptual site-yield study)' },
      { label: 'Open Space', value: '85–90% preserved' },
      { label: 'Founding Parcels', value: 'S-1 to S-5 · 2.00 acres each' },
      { label: 'Approvals Needed', value: 'Tract map · CEQA EIR' },
    ],
    disclosure: 'Illustrative layout, not an approved plan. Lots exist only after City approval.',
  },
  {
    id: 'senderos-path',
    sceneCode: 'SCENE 03',
    title: 'The Path to Finished Pads',
    subtitle: 'Formation, entitlement, infrastructure, sales',
    pillar: 'The Path',
    layout: 'cinema-fullscreen',
    media: {
      videoUrl: '/media/scenes/03-path.mp4',
      posterUrl: '/media/scenes/03-path-poster.webp',
    },
    sensoryTrigger: { profileId: 'fresh-cut-grass-pine', triggerAtSecond: 1 },
    narrative:
      'Entity formation and filings in the first 30 days; the founding round funds the option deposit and first engineering. Land closing, the EIR, the tract map and horizontal infrastructure follow over 48 months, with pad sales from month 36.',
    specs: [
      { label: 'Days 1–30', value: 'Form and file' },
      { label: 'Days 25–65', value: 'Founding round, option deposit' },
      { label: 'Months 1–48', value: 'Entitle and build' },
      { label: 'Months 36–72', value: 'Sell finished pads' },
    ],
    disclosure: 'Phase I timing depends on raising Stage II capital, none of which is committed.',
  },
  {
    id: 'senderos-founding-round',
    sceneCode: 'SCENE 04',
    title: 'The Founding Round',
    subtitle: '$5,000,000 · five $1,000,000 units · Rule 506(c)',
    pillar: 'Founding Round',
    layout: 'split-editorial',
    media: {
      videoUrl: '/media/scenes/04-founding-round.mp4',
      posterUrl: '/media/scenes/04-founding-round-poster.webp',
    },
    narrative:
      'Each unit carries a right to one 2.00-acre founding parcel, which becomes a recorded lot only if the tract map is approved, and a Class B interest in SCG Bel Air GP, LLC. Open only to verified U.S. accredited investors.',
    specs: [
      { label: 'Round Size', value: '$5,000,000' },
      { label: 'Unit', value: '$1,000,000 · 5 units' },
      { label: 'Exemption', value: 'Rule 506(c) · verified accredited' },
      { label: 'Horizon', value: '3–5 years · illiquid · capital at risk' },
    ],
    disclosure: 'Not an offer to sell securities. Offers are made only by the private placement memorandum.',
  },
];
