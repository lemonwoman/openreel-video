export type FilterEffectType =
  | "brightness"
  | "contrast"
  | "saturation"
  | "hue"
  | "blur"
  | "sharpen"
  | "vignette"
  | "grain";

export interface FilterEffectParams {
  brightness: { value: number };
  contrast: { value: number };
  saturation: { value: number };
  hue: { rotation: number };
  blur: { radius: number; type: "gaussian" | "box" | "motion"; angle?: number };
  sharpen: { amount: number; radius: number; threshold: number };
  vignette: {
    amount: number;
    midpoint: number;
    roundness: number;
    feather: number;
  };
  grain: { amount: number; size: number; roughness: number; colored: boolean };
}

export interface FilterEffect {
  readonly type: FilterEffectType;
  readonly params: FilterEffectParams[FilterEffectType];
}

export interface FilterPreset {
  readonly id: string;
  readonly name: string;
  readonly category: "cinematic" | "vintage" | "mood" | "color" | "stylized";
  readonly description: string;
  readonly effects: FilterEffect[];
  readonly thumbnail?: string;
}

export const FILTER_PRESETS: FilterPreset[] = [
  {
    id: "cinematic-teal-orange",
    name: "青橙电影感",
    category: "cinematic",
    description: "经典好莱坞调色",
    effects: [
      { type: "contrast", params: { value: 1.15 } },
      { type: "saturation", params: { value: 1.1 } },
      {
        type: "vignette",
        params: { amount: 0.25, midpoint: 0.5, roundness: 0.5, feather: 0.8 },
      },
    ],
  },
  {
    id: "cinematic-noir",
    name: "黑色电影",
    category: "cinematic",
    description: "高对比黑白影像",
    effects: [
      { type: "saturation", params: { value: 0 } },
      { type: "contrast", params: { value: 1.4 } },
      { type: "brightness", params: { value: -0.05 } },
      {
        type: "vignette",
        params: { amount: 0.4, midpoint: 0.4, roundness: 0.5, feather: 0.6 },
      },
      {
        type: "grain",
        params: { amount: 0.15, size: 1.5, roughness: 0.5, colored: false },
      },
    ],
  },
  {
    id: "cinematic-blockbuster",
    name: "大片质感",
    category: "cinematic",
    description: "高反差、高冲击力的商业片观感",
    effects: [
      { type: "contrast", params: { value: 1.2 } },
      { type: "saturation", params: { value: 1.15 } },
      { type: "brightness", params: { value: 0.05 } },
      { type: "sharpen", params: { amount: 0.3, radius: 1, threshold: 10 } },
    ],
  },
  {
    id: "vintage-70s",
    name: "70 年代复古",
    category: "vintage",
    description: "温暖褪色的 70 年代美学",
    effects: [
      { type: "saturation", params: { value: 0.85 } },
      { type: "contrast", params: { value: 0.9 } },
      { type: "brightness", params: { value: 0.05 } },
      {
        type: "grain",
        params: { amount: 0.2, size: 2, roughness: 0.6, colored: true },
      },
    ],
  },
  {
    id: "vintage-polaroid",
    name: "拍立得",
    category: "vintage",
    description: "经典即时成像质感",
    effects: [
      { type: "contrast", params: { value: 1.1 } },
      { type: "saturation", params: { value: 0.9 } },
      {
        type: "vignette",
        params: { amount: 0.3, midpoint: 0.5, roundness: 0.3, feather: 0.85 },
      },
    ],
  },
  {
    id: "vintage-vhs",
    name: "VHS 录像带",
    category: "vintage",
    description: "怀旧录像带效果",
    effects: [
      { type: "saturation", params: { value: 0.8 } },
      { type: "contrast", params: { value: 1.15 } },
      { type: "blur", params: { radius: 0.5, type: "gaussian" } },
      {
        type: "grain",
        params: { amount: 0.25, size: 2.5, roughness: 0.7, colored: true },
      },
    ],
  },
  {
    id: "vintage-sepia",
    name: "棕褐旧照",
    category: "vintage",
    description: "经典棕褐色调",
    effects: [
      { type: "saturation", params: { value: 0.3 } },
      { type: "contrast", params: { value: 1.05 } },
      { type: "brightness", params: { value: 0.1 } },
    ],
  },
  {
    id: "mood-dreamy",
    name: "梦幻柔焦",
    category: "mood",
    description: "柔和、轻盈的氛围",
    effects: [
      { type: "brightness", params: { value: 0.1 } },
      { type: "saturation", params: { value: 0.85 } },
      { type: "blur", params: { radius: 1, type: "gaussian" } },
      { type: "contrast", params: { value: 0.9 } },
    ],
  },
  {
    id: "mood-moody",
    name: "暗调氛围",
    category: "mood",
    description: "偏暗且更具情绪感",
    effects: [
      { type: "brightness", params: { value: -0.15 } },
      { type: "contrast", params: { value: 1.25 } },
      { type: "saturation", params: { value: 0.75 } },
      {
        type: "vignette",
        params: { amount: 0.35, midpoint: 0.4, roundness: 0.5, feather: 0.7 },
      },
    ],
  },
  {
    id: "mood-golden-hour",
    name: "黄金时刻",
    category: "mood",
    description: "温暖的日落光感",
    effects: [
      { type: "brightness", params: { value: 0.1 } },
      { type: "saturation", params: { value: 1.2 } },
      { type: "contrast", params: { value: 1.05 } },
    ],
  },
  {
    id: "mood-cold",
    name: "冷蓝色调",
    category: "mood",
    description: "清冷的蓝色氛围",
    effects: [
      { type: "saturation", params: { value: 0.9 } },
      { type: "brightness", params: { value: 0.05 } },
      { type: "contrast", params: { value: 1.1 } },
    ],
  },
  {
    id: "color-vibrant",
    name: "高饱和",
    category: "color",
    description: "鲜明、有冲击力的色彩",
    effects: [
      { type: "saturation", params: { value: 1.4 } },
      { type: "contrast", params: { value: 1.15 } },
      { type: "brightness", params: { value: 0.05 } },
    ],
  },
  {
    id: "color-muted",
    name: "低饱和",
    category: "color",
    description: "柔和、去饱和的色彩",
    effects: [
      { type: "saturation", params: { value: 0.6 } },
      { type: "contrast", params: { value: 0.95 } },
      { type: "brightness", params: { value: 0.05 } },
    ],
  },
  {
    id: "color-bw-classic",
    name: "经典黑白",
    category: "color",
    description: "耐看的黑白影调",
    effects: [
      { type: "saturation", params: { value: 0 } },
      { type: "contrast", params: { value: 1.1 } },
    ],
  },
  {
    id: "color-bw-high-contrast",
    name: "高反差黑白",
    category: "color",
    description: "更戏剧化的黑白效果",
    effects: [
      { type: "saturation", params: { value: 0 } },
      { type: "contrast", params: { value: 1.5 } },
      { type: "brightness", params: { value: -0.05 } },
    ],
  },
  {
    id: "stylized-cyberpunk",
    name: "赛博朋克",
    category: "stylized",
    description: "霓虹未来感",
    effects: [
      { type: "saturation", params: { value: 1.3 } },
      { type: "contrast", params: { value: 1.3 } },
      {
        type: "vignette",
        params: { amount: 0.3, midpoint: 0.45, roundness: 0.5, feather: 0.75 },
      },
    ],
  },
  {
    id: "stylized-comic",
    name: "漫画书",
    category: "stylized",
    description: "鲜明的图像小说风格",
    effects: [
      { type: "contrast", params: { value: 1.5 } },
      { type: "saturation", params: { value: 1.4 } },
      { type: "sharpen", params: { amount: 0.5, radius: 1.5, threshold: 5 } },
    ],
  },
  {
    id: "stylized-soft-glow",
    name: "柔光",
    category: "stylized",
    description: "浪漫的柔焦效果",
    effects: [
      { type: "brightness", params: { value: 0.15 } },
      { type: "blur", params: { radius: 1.5, type: "gaussian" } },
      { type: "contrast", params: { value: 0.85 } },
      { type: "saturation", params: { value: 0.9 } },
    ],
  },
];

export const FILTER_CATEGORIES = [
  { id: "cinematic", name: "电影感", icon: "film" },
  { id: "vintage", name: "复古", icon: "camera" },
  { id: "mood", name: "氛围", icon: "moon" },
  { id: "color", name: "色彩", icon: "palette" },
  { id: "stylized", name: "风格化", icon: "sparkles" },
] as const;

export type FilterCategory = (typeof FILTER_CATEGORIES)[number]["id"];

export function getPresetsByCategory(category: FilterCategory): FilterPreset[] {
  return FILTER_PRESETS.filter((preset) => preset.category === category);
}

export function getPresetById(id: string): FilterPreset | undefined {
  return FILTER_PRESETS.find((preset) => preset.id === id);
}

export function getAllCategories(): typeof FILTER_CATEGORIES {
  return FILTER_CATEGORIES;
}

export function getAllPresets(): FilterPreset[] {
  return FILTER_PRESETS;
}
