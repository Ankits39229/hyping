export type ThemeGroup = "brand" | "biomes" | "variations";

export type ThemeOption = {
  value: string;
  label: string;
  description: string;
  swatch: [string, string, string];
  group: ThemeGroup;
};

export const THEME_GROUPS: { id: ThemeGroup; label: string }[] = [
  { id: "brand", label: "Brand & light" },
  { id: "biomes", label: "Biomes" },
  { id: "variations", label: "Brief variations" },
];

/** Registered in ThemeProvider + matching `.class` blocks in globals.css */
export const THEME_IDS = [
  "light",
  "frost",
  "ivory",
  "cobalt",
  "canvas",
  "dark",
  "obsidian",
  "aether",
  "arctic",
  "emerald",
  "nether",
  "end",
  "verdant",
  "solar",
  "pulse",
  "sunrise",
] as const;

export type ThemeId = (typeof THEME_IDS)[number];

export const THEMES: ThemeOption[] = [
  {
    value: "light",
    label: "Daylight",
    description: "Hyping blue · white glass · lime CTA",
    swatch: ["#176bff", "#f6f8fb", "#b7ff3c"],
    group: "brand",
  },
  {
    value: "frost",
    label: "Frost",
    description: "White-dominant · blue as accent (~40%)",
    swatch: ["#176bff", "#fafbfc", "#b7ff3c"],
    group: "brand",
  },
  {
    value: "ivory",
    label: "Ivory",
    description: "Warm cream · premium 2026 light-first",
    swatch: ["#2a5bff", "#fafaf6", "#c7f94c"],
    group: "brand",
  },
  {
    value: "cobalt",
    label: "Cobalt",
    description: "Deep blue mission band · high trust",
    swatch: ["#2547d6", "#e8eeff", "#c7f94c"],
    group: "brand",
  },
  {
    value: "canvas",
    label: "Canvas",
    description: "Monochrome structure · lime punch",
    swatch: ["#2563eb", "#fafafa", "#b7ff3c"],
    group: "brand",
  },
  {
    value: "dark",
    label: "Midnight",
    description: "Navy depth · lime accent · low glare",
    swatch: ["#1265f3", "#0a1628", "#b7ff3c"],
    group: "brand",
  },
  {
    value: "obsidian",
    label: "Obsidian",
    description: "Premium dark navy · not pure black",
    swatch: ["#4b8bff", "#0e1624", "#b7ff3c"],
    group: "brand",
  },
  {
    value: "aether",
    label: "Aether",
    description: "Sky cyan · Skyblock atmosphere",
    swatch: ["#2aa7ff", "#eaf4ff", "#b7ff3c"],
    group: "biomes",
  },
  {
    value: "arctic",
    label: "Arctic",
    description: "Frost glass · icy voxel energy",
    swatch: ["#5bc0eb", "#eef6fc", "#b7ff3c"],
    group: "biomes",
  },
  {
    value: "emerald",
    label: "Emerald",
    description: "Forest depth · Overworld green",
    swatch: ["#16a34a", "#eef8f2", "#b7ff3c"],
    group: "biomes",
  },
  {
    value: "nether",
    label: "Nether",
    description: "Crimson voxel · warm glow",
    swatch: ["#c8341c", "#1a0810", "#b7ff3c"],
    group: "biomes",
  },
  {
    value: "end",
    label: "End",
    description: "Amethyst void · cyan chorus accent",
    swatch: ["#8b5cf6", "#0f0a1a", "#22d3ee"],
    group: "biomes",
  },
  {
    value: "verdant",
    label: "Verdant",
    description: "Brief accent A · mint conversion",
    swatch: ["#176bff", "#f0fdf9", "#34d399"],
    group: "variations",
  },
  {
    value: "solar",
    label: "Solar",
    description: "Brief accent B · gold energy",
    swatch: ["#176bff", "#fffbeb", "#fbbf24"],
    group: "variations",
  },
  {
    value: "pulse",
    label: "Pulse",
    description: "Violet gaming energy · brief alt",
    swatch: ["#6366f1", "#f5f3ff", "#a855f7"],
    group: "variations",
  },
  {
    value: "sunrise",
    label: "Sunrise",
    description: "Golden hour · youthful warmth",
    swatch: ["#fb923c", "#fff8f0", "#b7ff3c"],
    group: "variations",
  },
];
