/**
 * Amadeus Data Visualization Color Palette
 *
 * APCA-accessible color system derived from:
 * - Amadeus Brand Color Guidelines (2025)
 * - Amadeus Charts & Graphs Guidelines
 * - PUE-BI Color Guidelines
 * - Data Visualization Sharing Board
 *
 * APCA thresholds:
 *   Lc ≥ 90  → body text (14px)
 *   Lc ≥ 75  → large text (18px)
 *   Lc ≥ 60  → headline text (24px+)
 *   Lc ≥ 45  → non-text UI / chart elements (bars, lines, areas)
 *   Lc ≥ 30  → large shapes only
 */

// ---------------------------------------------------------------------------
// Brand foundation scales (from Amadeus color guidelines 2025)
// ---------------------------------------------------------------------------

export const sky = {
  10: '#EBF3FF',
  20: '#C5D5F9',
  30: '#9FC7FF',
  40: '#61A2FF',
  50: '#3A8BFF',
  60: '#0C66E1',
  70: '#104EA4',
  80: '#0A2F62',
  90: '#000835',
  100: '#000521'
} as const;

export const cloud = {
  0: '#FFFFFF',
  10: '#FAFAFA',
  20: '#F2F2F2',
  30: '#E6E6E6',
  40: '#CCCCCC',
  50: '#B3B3B3',
  60: '#999999',
  70: '#808080',
  80: '#666666',
  90: '#333333',
  100: '#1A1A1A',
  110: '#000000'
} as const;

export const violet = {
  10: '#F8EEFF',
  20: '#E4C7FF',
  30: '#D396FF',
  40: '#C573FF',
  50: '#B650FF',
  60: '#9240CC',
  70: '#6D3099',
  80: '#461B64',
  90: '#26005A',
  100: '#160033'
} as const;

export const crimson = {
  10: '#FFEEED',
  20: '#FFD7D7',
  30: '#FF9794',
  40: '#FF7471',
  50: '#FF514D',
  60: '#DF3127',
  70: '#B2271F',
  80: '#861D17',
  90: '#560900',
  100: '#430F0C'
} as const;

export const fuchsia = {
  10: '#FFEEF7',
  20: '#FFC5F9',
  30: '#FF9BE3',
  40: '#FF79BD',
  50: '#FF58AC',
  60: '#CC468A',
  70: '#993567',
  80: '#662345',
  90: '#4F0230',
  100: '#34001F'
} as const;

export const forest = {
  10: '#F0FFEC',
  20: '#C8FFC0',
  30: '#BEFFAB',
  40: '#A8FF8F',
  50: '#92FF73',
  60: '#4BA841',
  70: '#3A862E',
  80: '#19571D',
  90: '#023A00',
  100: '#0F190B'
} as const;

export const canary = {
  10: '#FFFCE6',
  20: '#FFFEB0',
  30: '#FDF092',
  40: '#FDEB6D',
  50: '#FCE649',
  60: '#E9CF1C',
  70: '#AA9B2D',
  80: '#74691C',
  90: '#564A00',
  100: '#2A2500'
} as const;

export const pumpkin = {
  10: '#FFF0E6',
  20: '#FFD9C4',
  30: '#FFA366',
  40: '#FF8838',
  50: '#FF7920',
  60: '#FA6400',
  70: '#C74905',
  80: '#863701',
  90: '#5B2500',
  100: '#3B1800'
} as const;

// ---------------------------------------------------------------------------
// Extended colorways (complement the Amadeus brand)
// ---------------------------------------------------------------------------

export const teal = {
  20: '#99F6E4',
  30: '#5EEAD4',
  40: '#2DD4BF',
  50: '#14B8A6',
  60: '#0D9488',
  70: '#0E7C7B'
} as const;

export const lavender = {
  20: '#F4EAFF',
  30: '#C4B5FD',
  40: '#A78BFA',
  50: '#8B5CF6',
  60: '#7C3AED'
} as const;

// Blue-grey neutral for NA / Other / Unknown values
export const mist = {
  20: '#DCE4ED',
  30: '#C5D1DB',
  40: '#B6C6D6',
  50: '#A0B1C4',
  60: '#8A9DB3',
  70: '#7489A1'
} as const;

export interface CategoricalColorMeta {
  name: string;
  lightHex: string;
  darkHex: string;
  lcLight: number;
  lcDark: number;
  source: 'amadeus' | 'extended' | 'variant';
}

// ---------------------------------------------------------------------------
// Shared categorical reference
// ---------------------------------------------------------------------------

export const categorical15Meta: CategoricalColorMeta[] = [
  {
    name: 'Sky 60',
    lightHex: '#0C66E1',
    darkHex: '#61A2FF',
    lcLight: 75.2,
    lcDark: 50.9,
    source: 'amadeus'
  },
  {
    name: 'Crimson 30',
    lightHex: '#FF9794',
    darkHex: '#FF514D',
    lcLight: 40.3,
    lcDark: 42.5,
    source: 'amadeus'
  },
  {
    name: 'Violet 60',
    lightHex: '#9240CC',
    darkHex: '#C573FF',
    lcLight: 76.6,
    lcDark: 46.5,
    source: 'amadeus'
  },
  {
    name: 'Teal 50',
    lightHex: '#14B8A6',
    darkHex: '#14B8A6',
    lcLight: 48.3,
    lcDark: 52.5,
    source: 'extended'
  },
  {
    name: 'Fuchsia 60',
    lightHex: '#CC468A',
    darkHex: '#FF79BD',
    lcLight: 69.3,
    lcDark: 53.9,
    source: 'amadeus'
  },
  {
    name: 'Forest 80',
    lightHex: '#19571D',
    darkHex: '#C8FFC0',
    lcLight: 89.4,
    lcDark: 93.4,
    source: 'amadeus'
  },
  {
    name: 'Lavender 40',
    lightHex: '#A78BFA',
    darkHex: '#A78BFA',
    lcLight: 52.6,
    lcDark: 48.8,
    source: 'extended'
  },
  {
    name: 'Pumpkin 30',
    lightHex: '#FFA366',
    darkHex: '#FA6400',
    lcLight: 37.6,
    lcDark: 44.4,
    source: 'variant'
  },
  {
    name: 'Pumpkin 60',
    lightHex: '#FA6400',
    darkHex: '#FF8838',
    lcLight: 56.3,
    lcDark: 54.4,
    source: 'amadeus'
  },
  {
    name: 'Teal 70',
    lightHex: '#0E7C7B',
    darkHex: '#5EEAD4',
    lcLight: 74.2,
    lcDark: 77.6,
    source: 'extended'
  },
  {
    name: 'Sky 30',
    lightHex: '#9FC6FF',
    darkHex: '#3A8BFF',
    lcLight: 31.9,
    lcDark: 41.2,
    source: 'variant'
  },
  {
    name: 'Canary 60',
    lightHex: '#E9CF1C',
    darkHex: '#FDEB6D',
    lcLight: 25.7,
    lcDark: 89.0,
    source: 'amadeus'
  },
  {
    name: 'Lavender 60',
    lightHex: '#7C3AED',
    darkHex: '#F4EAFF',
    lcLight: 77.5,
    lcDark: 91.8,
    source: 'extended'
  },
  {
    name: 'Crimson 80',
    lightHex: '#861D17',
    darkHex: '#FFD7D7',
    lcLight: 90.7,
    lcDark: 84.2,
    source: 'amadeus'
  },
  {
    name: 'Sky 90',
    lightHex: '#000835',
    darkHex: '#EBF3FF',
    lcLight: 105.2,
    lcDark: 94.3,
    source: 'variant'
  }
];

export const categorical15Neutral: CategoricalColorMeta = {
  name: 'Cloud (neutral)',
  lightHex: '#CCCCCC',
  darkHex: '#999999',
  lcLight: 21.0,
  lcDark: 47.0,
  source: 'amadeus'
};

export const categorical15WithNeutralMeta: CategoricalColorMeta[] = [...categorical15Meta, categorical15Neutral];

// ---------------------------------------------------------------------------
// 3. SEQUENTIAL
// ---------------------------------------------------------------------------

export const sequentialSky = [sky[10], sky[20], sky[30], sky[40], sky[50], sky[60], sky[70], sky[80], sky[90]] as const;

export const sequentialViolet = [
  violet[10],
  violet[20],
  violet[30],
  violet[40],
  violet[50],
  violet[60],
  violet[70],
  violet[80],
  violet[90]
] as const;

export const sequentialFuchsia = [
  fuchsia[10],
  fuchsia[20],
  fuchsia[30],
  fuchsia[40],
  fuchsia[50],
  fuchsia[60],
  fuchsia[70],
  fuchsia[80],
  fuchsia[90]
] as const;

export const sequentialCrimson = [
  crimson[10],
  crimson[20],
  crimson[30],
  crimson[40],
  crimson[50],
  crimson[60],
  crimson[70],
  crimson[80],
  crimson[90]
] as const;

export const sequentialForest = [
  forest[10],
  forest[20],
  forest[30],
  forest[40],
  forest[50],
  forest[60],
  forest[70],
  forest[80],
  forest[90]
] as const;

export const sequentialPumpkin = [
  pumpkin[10],
  pumpkin[20],
  pumpkin[30],
  pumpkin[40],
  pumpkin[50],
  pumpkin[60],
  pumpkin[70],
  pumpkin[80],
  pumpkin[90]
] as const;

export const sequentialCanary = [
  canary[10],
  canary[20],
  canary[30],
  canary[40],
  canary[50],
  canary[60],
  canary[70],
  canary[80],
  canary[90]
] as const;

export const sequentialTeal = [
  teal[20], // #99F6E4
  teal[30], // #5EEAD4
  teal[40], // #2DD4BF
  teal[50], // #14B8A6
  teal[60], // #0D9488
  teal[70] // #0E7C7B
] as const;

export const sequentialCloud = [
  cloud[10],
  cloud[20],
  cloud[30],
  cloud[40],
  cloud[50],
  cloud[60],
  cloud[70],
  cloud[80],
  cloud[90]
] as const;

// ---------------------------------------------------------------------------
// 4. DIVERGING
// ---------------------------------------------------------------------------

export const divergingForestCrimson = [
  forest[80],
  forest[70],
  forest[60],
  forest[50],
  forest[20],
  cloud[30],
  crimson[20],
  crimson[50],
  crimson[60],
  crimson[70],
  crimson[80]
] as const;

export const divergingSkyCrimson = [
  sky[80],
  sky[70],
  sky[60],
  sky[40],
  sky[20],
  cloud[30],
  pumpkin[20],
  pumpkin[40],
  crimson[50],
  crimson[60],
  crimson[70]
] as const;

export const divergingVioletCanary = [
  violet[80], // #461B64 — Coldest
  violet[70], // #6D3099
  violet[60], // #9240CC
  violet[50], // #B650FF
  violet[30], // #D396FF
  cloud[30], // #E6E6E6 — Neutral
  canary[30], // #FDF092
  canary[50], // #FCE649
  pumpkin[30], // #FFA366
  pumpkin[40], // #FF8838
  pumpkin[50] // #FF7920 — Hottest
] as const;

export const divergingSkyNeutral = [
  sky[80], // #0A2F62 — Strong accent
  sky[70], // #104EA4
  sky[60], // #0C66E1
  sky[50], // #3A8BFF
  sky[30], // #9FC6FF
  cloud[30], // #E6E6E6 — Transition
  cloud[40], // #CCCCCC
  cloud[50], // #B3B3B3
  cloud[60], // #999999
  cloud[70], // #808080
  cloud[80] // #666666 — Neutral
] as const;

export const divergingVioletNeutral = [
  violet[80],
  violet[70],
  violet[60],
  violet[50],
  violet[30],
  cloud[30],
  cloud[40],
  cloud[50],
  cloud[60],
  cloud[70],
  cloud[80]
] as const;

export const divergingFuchsiaNeutral = [
  fuchsia[80],
  fuchsia[70],
  fuchsia[60],
  fuchsia[50],
  fuchsia[30],
  cloud[30],
  cloud[40],
  cloud[50],
  cloud[60],
  cloud[70],
  cloud[80]
] as const;

// ---------------------------------------------------------------------------
// 5. SEMANTIC / ALERTING
// ---------------------------------------------------------------------------

export const semantic = {
  success: forest[70],
  attention: '#FA6400',
  warning: '#FA6400',
  error: '#DF3127',
  info: '#0C66E1',
  disabled: cloud[40]
} as const;

export const semanticDark = {
  success: forest[30],
  attention: pumpkin[30],
  warning: pumpkin[30],
  error: crimson[30],
  info: sky[30],
  disabled: mist[20]
} as const;

// ---------------------------------------------------------------------------
// Categorical recommendations
// ---------------------------------------------------------------------------

export type PaletteTag = 'recommended' | 'brand' | 'harmonious' | 'contrast' | 'colorblind';

export interface PaletteOption {
  label: string;
  description: string;
  indices: number[];
  tag?: PaletteTag;
}

export const HARMONIOUS_15 = [3, 0, 6, 2, 13, 7];
/**
 * Palette builder mode for 15-color (Proposal A) palette — 6 proposals per count.
 *
 * Index map (proposalAMeta):
 *  0=Sky60  1=Crimson30  2=Violet60  3=Teal50(ext)  4=Fuchsia60  5=Forest80
 *  6=Lavender40(ext)  7=Pumpkin30  8=Pumpkin60  9=Teal70(ext)  10=Sky30
 *  11=Canary60  12=Lavender60(ext)  13=Crimson80  14=Sky90  15=Cloud(neutral)
 */
export function getRecommendedPalettes15(count: number): PaletteOption[] {
  const h = HARMONIOUS_15;
  // Palette order: 0=Sky60  1=Crimson30  2=Violet60  3=Teal50  4=Fuchsia60  5=Forest80
  //   6=Lavender40  7=Pumpkin30  8=Pumpkin60  9=Teal70  10=Sky30  11=Canary60
  //   12=Lavender60  13=Crimson80  14=Sky90  15=Cloud(n)
  // Lc≥45 on white: 0(75) 2(77) 3(48) 4(69) 5(85) 6(53) 8(56) 9(74) 12(78) 13(93) 14(104)
  const recs: Record<number, PaletteOption[]> = {
    2: [
      {
        label: 'Sky 60 + Crimson 30',
        description: 'Palette order — first two colors',
        indices: [0, 1],
        tag: 'recommended'
      },
      {
        label: 'Sky 60 + Violet 60',
        description: 'Brand first — Sky + Violet',
        indices: [0, 2],
        tag: 'brand'
      },
      {
        label: 'Harmonious duo',
        description: 'Fresh harmonious duo — smooth contrast',
        indices: h.slice(0, 2),
        tag: 'harmonious'
      },
      {
        label: 'Sky 60 + Crimson 80',
        description: 'High contrast — Lc 75 + 93, max hue separation',
        indices: [0, 13],
        tag: 'contrast'
      },
      {
        label: 'Sky 60 + Pumpkin 60',
        description: 'Colorblind safe — blue/orange opposition works for all vision types',
        indices: [0, 8],
        tag: 'colorblind'
      },
      {
        label: 'Core Secondary (2 colors)',
        description: 'Alternative when Core palette already used',
        indices: [8, 9],
        tag: 'recommended'
      }
    ],
    3: [
      {
        label: 'Sky 60 + Crimson 30 + Violet 60',
        description: 'Palette order — first three colors',
        indices: [0, 1, 2],
        tag: 'recommended'
      },
      {
        label: 'Sky 60 + Violet 60 + Fuchsia 60',
        description: 'Brand first — Sky + Violet + Fuchsia',
        indices: [0, 2, 4],
        tag: 'brand'
      },
      {
        label: 'Harmonious trio',
        description: 'Cool harmonious trio',
        indices: h.slice(0, 3),
        tag: 'harmonious'
      },
      {
        label: 'Violet 60 + Teal 50 + Sky 90',
        description: 'High contrast — every pair ≥ Lc 23, ≥ Lc 48 on white',
        indices: [2, 3, 14],
        tag: 'contrast'
      },
      {
        label: 'Sky 60 + Violet 60 + Pumpkin 60',
        description: 'Colorblind safe — blue/violet/orange clear for all',
        indices: [0, 2, 8],
        tag: 'colorblind'
      },
      {
        label: 'Core Secondary (3 colors)',
        description: 'Alternative when Core palette already used',
        indices: [8, 9, 12],
        tag: 'recommended'
      }
    ],
    4: [
      {
        label: 'Sky 60 + Crimson 30 + Violet 60 + Teal 50',
        description: 'Palette order — first four colors',
        indices: [0, 1, 2, 3],
        tag: 'recommended'
      },
      {
        label: 'Sky 60 + Violet 60 + Fuchsia 60 + Crimson 30',
        description: 'Brand first — Sky + Violet + Fuchsia + Crimson',
        indices: [0, 2, 4, 1],
        tag: 'brand'
      },
      {
        label: 'Harmonious quartet',
        description: 'Cool harmony gradient feel',
        indices: h.slice(0, 4),
        tag: 'harmonious'
      },
      {
        label: 'Teal 50 + Fuchsia 60 + Forest 80 + Sky 90',
        description: 'High contrast — every pair ≥ Lc 14, ≥ Lc 48 on white',
        indices: [3, 4, 5, 14],
        tag: 'contrast'
      },
      {
        label: 'Sky 60 + Violet 60 + Pumpkin 60 + Forest 80',
        description: 'Colorblind safe — max separation for all vision',
        indices: [0, 2, 8, 5],
        tag: 'colorblind'
      },
      {
        label: 'Core Secondary (4 colors)',
        description: 'Alternative when Core palette already used',
        indices: [8, 9, 12, 13],
        tag: 'recommended'
      }
    ],
    5: [
      {
        label: 'Sky 60 + Crimson 30 + Violet 60 + Teal 50 + Fuchsia 60',
        description: 'Palette order — first five colors',
        indices: [0, 1, 2, 3, 4],
        tag: 'recommended'
      },
      {
        label: 'Sky 60 + Violet 60 + Fuchsia 60 + Crimson 30 + Forest 80',
        description: 'Brand first — all primary Amadeus colors',
        indices: [0, 2, 4, 1, 5],
        tag: 'brand'
      },
      {
        label: 'Harmonious quintet',
        description: 'Harmonious — premium gradient accent',
        indices: h.slice(0, 5),
        tag: 'harmonious'
      },
      {
        label: 'Crimson 30 + Fuchsia 60 + Forest 80 + Lavender 40 + Sky 90',
        description: 'High contrast — every pair ≥ Lc 12, ≥ Lc 40 on white',
        indices: [1, 4, 5, 6, 14],
        tag: 'contrast'
      },
      {
        label: 'Sky 60 + Violet 60 + Pumpkin 60 + Forest 80 + Teal 50',
        description: 'Colorblind safe — full hue separation',
        indices: [0, 2, 8, 5, 3],
        tag: 'colorblind'
      },
      {
        label: 'Core Secondary (5 colors)',
        description: 'Alternative when Core palette already used',
        indices: [8, 9, 12, 13, 11],
        tag: 'recommended'
      }
    ],
    6: [
      {
        label: 'Core 6 (recommended)',
        description: 'Palette order — first six colors',
        indices: [0, 1, 2, 3, 4, 5],
        tag: 'recommended'
      },
      {
        label: 'Sky 60 + Violet 60 + Fuchsia 60 + Crimson 30 + Forest 80 + Canary 60',
        description: 'Brand first — brand-only order',
        indices: [0, 2, 4, 1, 5, 11],
        tag: 'brand'
      },
      {
        label: 'Harmonious sextet',
        description: 'Harmonious — curated premium spectrum',
        indices: h.slice(0, 6),
        tag: 'harmonious'
      },
      {
        label: 'Crimson 30 + Fuchsia 60 + Forest 80 + Lavender 40 + Canary 60 + Sky 90',
        description:
          'Best 6-color separation — every pair ≥ Lc 12; Canary 60 only ≥ Lc 26 on white (bars/pies, not thin lines)',
        indices: [1, 4, 5, 6, 11, 14],
        tag: 'contrast'
      },
      {
        label: 'Sky 60 + Violet 60 + Pumpkin 60 + Forest 80 + Teal 50 + Crimson 80',
        description: 'Colorblind safe — complete accessible palette',
        indices: [0, 2, 8, 5, 3, 13],
        tag: 'colorblind'
      },
      {
        label: 'Core Secondary (6 colors)',
        description: 'Alternative when Core 6 already used — distinct complementary palette',
        indices: [8, 9, 12, 13, 11, 10],
        tag: 'recommended'
      }
    ]
  };
  return recs[count] ?? recs[6];
}
