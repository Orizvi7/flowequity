// Illustrative lot positions for the concept plan image
// (public/media/scenes/01-enclave-concept-plan.webp). Coordinates are percentages
// of the image. NOT a survey, tract map, or approved layout.
export interface LotPin {
  id: number;
  x: number; // % from left
  y: number; // % from top
  founding: number | null; // 1-5 => founding parcel S-1..S-5
}

export const SITE_OUTLINE: [number, number][] = [[17.19, 19.44], [32.29, 13.89], [50.0, 16.2], [67.19, 12.96], [82.81, 21.3], [85.42, 43.52], [81.25, 70.37], [67.71, 83.8], [48.44, 86.11], [31.77, 81.48], [19.79, 73.15], [15.1, 48.15]];

export const LOT_SIZE_PCT = { founding: 4.3, other: 3.1 };

export const LOTS: LotPin[] = [
  { id: 1, x: 20.68, y: 67.22, founding: null },
  { id: 2, x: 24.53, y: 71.11, founding: null },
  { id: 3, x: 28.39, y: 65.74, founding: null },
  { id: 4, x: 32.24, y: 69.17, founding: null },
  { id: 5, x: 36.09, y: 62.87, founding: null },
  { id: 6, x: 39.95, y: 65.0, founding: null },
  { id: 7, x: 43.8, y: 56.39, founding: 1 },
  { id: 8, x: 47.66, y: 61.67, founding: 2 },
  { id: 9, x: 51.51, y: 50.74, founding: 3 },
  { id: 10, x: 55.36, y: 56.76, founding: 4 },
  { id: 11, x: 59.22, y: 45.0, founding: 5 },
  { id: 12, x: 63.07, y: 48.33, founding: null },
  { id: 13, x: 66.93, y: 39.72, founding: null },
  { id: 14, x: 70.78, y: 42.41, founding: null },
  { id: 15, x: 74.64, y: 35.74, founding: null },
  { id: 16, x: 78.49, y: 39.26, founding: null },
  { id: 17, x: 82.34, y: 33.98, founding: null },
];

export const SITE_FACTS = {
  grossAcres: 263.89,
  apns: ['4377-002-004', '4378-003-004', '4378-011-015'],
  zoning: 'LARE40 (Los Angeles Residential Estate, ~0.92-acre minimum lot)',
  askingPrice: 39_000_000,
  netBuildableAcres: '20–34 (diligence brief: 20–26 realistic)',
  proposedLots: 17,
  foundingParcelAcres: 2.0,
  sources: 'Acquisition Due Diligence Brief; Offering Circular No. SCG-EB5-2026-01',
} as const;
