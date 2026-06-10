export interface Theme {
  id: string;
  name: string;
  accentHex: string;
  primary: string;           // CSS color e.g. #f97316
  primaryContainer: string;  // CSS color e.g. #ea580c
  surface: string;           // CSS color e.g. #09090b
  surfaceContainer: string;  // CSS color e.g. #18181b
  surfaceContainerHigh: string; // CSS color e.g. #27272a
  surfaceContainerLow: string;  // CSS color e.g. #0f2022 or equivalent dark hue
  glowClass: string;         // 'orange-glow', 'cyan-glow', etc.
  accentRGB: [number, number, number]; // normalized vectors [0..1] for shader
  base1RGB: [number, number, number];  // normalized vector for shader
  base2RGB: [number, number, number];  // normalized vector for shader
}

export const themes: Theme[] = [
  {
    id: 'sunset-ember',
    name: 'Sunset Ember',
    accentHex: '#f97316',
    primary: '#f97316',
    primaryContainer: '#ea580c',
    surface: '#09090b',
    surfaceContainer: '#141416',
    surfaceContainerHigh: '#222226',
    surfaceContainerLow: '#0b0b0d',
    glowClass: 'orange-glow',
    accentRGB: [0.976, 0.451, 0.086], // #f97316
    base1RGB: [0.035, 0.035, 0.043],  // zinc-950
    base2RGB: [0.086, 0.086, 0.098]   // zinc-900
  },
  {
    id: 'cyber-midnight',
    name: 'Cyber Midnight',
    accentHex: '#06b6d4',
    primary: '#06b6d4',
    primaryContainer: '#0891b2',
    surface: '#020617', // slate-950
    surfaceContainer: '#0f172a', // slate-900
    surfaceContainerHigh: '#1e293b', // slate-800
    surfaceContainerLow: '#070a14',
    glowClass: 'cyan-glow',
    accentRGB: [0.024, 0.714, 0.831], // #06b6d4
    base1RGB: [0.008, 0.024, 0.090],  // slate-950ish
    base2RGB: [0.059, 0.090, 0.165]   // slate-900ish
  },
  {
    id: 'emerald-forest',
    name: 'Emerald Forest',
    accentHex: '#10b981',
    primary: '#10b981',
    primaryContainer: '#059669',
    surface: '#020c08', // forest black
    surfaceContainer: '#041c13', // forest dark
    surfaceContainerHigh: '#0a2f20',
    surfaceContainerLow: '#010503',
    glowClass: 'emerald-glow',
    accentRGB: [0.063, 0.725, 0.506], // #10b981
    base1RGB: [0.008, 0.047, 0.031],  // deep forest 1
    base2RGB: [0.016, 0.110, 0.075]   // deep forest 2
  },
  {
    id: 'fuchsia-vapor',
    name: 'Fuchsia Vapor',
    accentHex: '#ec4899',
    primary: '#ec4899',
    primaryContainer: '#db2777',
    surface: '#090212', // deep purple grape
    surfaceContainer: '#1c0932', // purple container
    surfaceContainerHigh: '#2d114c',
    surfaceContainerLow: '#040108',
    glowClass: 'fuchsia-glow',
    accentRGB: [0.925, 0.282, 0.600], // #ec4899
    base1RGB: [0.035, 0.008, 0.071],  // grape dark
    base2RGB: [0.110, 0.035, 0.196]   // grape medium
  },
  {
    id: 'amethyst-dusk',
    name: 'Amethyst Dusk',
    accentHex: '#a855f7',
    primary: '#a855f7',
    primaryContainer: '#9333ea',
    surface: '#0b0714',
    surfaceContainer: '#161024',
    surfaceContainerHigh: '#221936',
    surfaceContainerLow: '#05030a',
    glowClass: 'purple-glow',
    accentRGB: [0.658, 0.333, 0.968], // #a855f7
    base1RGB: [0.043, 0.027, 0.078],
    base2RGB: [0.086, 0.063, 0.141]
  }
];
