/**
 * Material 3 Expressive theme definitions, organic shape geometry,
 * type scale metadata, motion tokens, and DOM seed helpers.
 */

export const M3_DEFAULT_SEED = "indigo";

export const M3_SEED_PRESETS = {
  indigo: {
    id: "indigo",
    label: "Indigo",
    seedHex: "#3f51b5",
    swatchLight: "#3f51b5",
    swatchDark: "#b8c4ff",
    description: "Google M3 tonal blue-violet",
    light: {
      surface: "#f8f9ff",
      surfaceDim: "#d8dae6",
      surfaceBright: "#f8f9ff",
      surfaceContainerLowest: "#ffffff",
      surfaceContainerLow: "#f1f3fc",
      surfaceContainer: "#ebedf7",
      surfaceContainerHigh: "#e5e7f2",
      surfaceContainerHighest: "#dfe2ec",
      onSurface: "#191b23",
      onSurfaceVariant: "#444654",
      primary: "#3f51b5",
      onPrimary: "#ffffff",
      primaryContainer: "#dee0ff",
      onPrimaryContainer: "#00105c",
      secondary: "#575d72",
      onSecondary: "#ffffff",
      secondaryContainer: "#dbe1f9",
      onSecondaryContainer: "#141b2c",
      tertiary: "#735472",
      onTertiary: "#ffffff",
      tertiaryContainer: "#fed7f9",
      onTertiaryContainer: "#2b122c",
      outline: "#6f7282",
      outlineVariant: "#c5c6d4",
      inverseSurface: "#2e3038",
      inverseOnSurface: "#eff0fa",
    },
    dark: {
      surface: "#10131b",
      surfaceDim: "#10131b",
      surfaceBright: "#363942",
      surfaceContainerLowest: "#0b0e16",
      surfaceContainerLow: "#191b23",
      surfaceContainer: "#1d2028",
      surfaceContainerHigh: "#272a33",
      surfaceContainerHighest: "#32353e",
      onSurface: "#e2e2ec",
      onSurfaceVariant: "#c5c6d4",
      primary: "#b8c4ff",
      onPrimary: "#11227a",
      primaryContainer: "#27399b",
      onPrimaryContainer: "#dee0ff",
      secondary: "#bfc5dd",
      onSecondary: "#293042",
      secondaryContainer: "#404659",
      onSecondaryContainer: "#dbe1f9",
      tertiary: "#e1bbdd",
      onTertiary: "#422742",
      tertiaryContainer: "#5a3d59",
      onTertiaryContainer: "#fed7f9",
      outline: "#8f909e",
      outlineVariant: "#444654",
      inverseSurface: "#e2e2ec",
      inverseOnSurface: "#2e3038",
    },
  },
  violet: {
    id: "violet",
    label: "Violet",
    seedHex: "#674fa3",
    swatchLight: "#674fa3",
    swatchDark: "#d0bcff",
    description: "Expressive tonal orchid-violet",
    light: {
      surface: "#fcf8ff",
      surfaceDim: "#dcd7e4",
      surfaceBright: "#fcf8ff",
      surfaceContainerLowest: "#ffffff",
      surfaceContainerLow: "#f6f1fc",
      surfaceContainer: "#f0ebf7",
      surfaceContainerHigh: "#eae5f1",
      surfaceContainerHighest: "#e4dfec",
      onSurface: "#1c1a22",
      onSurfaceVariant: "#484552",
      primary: "#674fa3",
      onPrimary: "#ffffff",
      primaryContainer: "#e9ddff",
      onPrimaryContainer: "#22075c",
      secondary: "#615b71",
      onSecondary: "#ffffff",
      secondaryContainer: "#e7def8",
      onSecondaryContainer: "#1d192b",
      tertiary: "#7d5263",
      onTertiary: "#ffffff",
      tertiaryContainer: "#ffd8e6",
      onTertiaryContainer: "#311020",
      outline: "#767180",
      outlineVariant: "#c9c4d3",
      inverseSurface: "#312f38",
      inverseOnSurface: "#f4effa",
    },
    dark: {
      surface: "#14121a",
      surfaceDim: "#14121a",
      surfaceBright: "#3a3742",
      surfaceContainerLowest: "#0f0d15",
      surfaceContainerLow: "#1c1a22",
      surfaceContainer: "#201e27",
      surfaceContainerHigh: "#2b2832",
      surfaceContainerHighest: "#36333d",
      onSurface: "#e6e1eb",
      onSurfaceVariant: "#c9c4d3",
      primary: "#d0bcff",
      onPrimary: "#371e72",
      primaryContainer: "#4e378a",
      onPrimaryContainer: "#e9ddff",
      secondary: "#cbc2dc",
      onSecondary: "#322e41",
      secondaryContainer: "#494458",
      onSecondaryContainer: "#e7def8",
      tertiary: "#efb8cc",
      onTertiary: "#492535",
      tertiaryContainer: "#633b4b",
      onTertiaryContainer: "#ffd8e6",
      outline: "#938e9d",
      outlineVariant: "#484552",
      inverseSurface: "#e6e1eb",
      inverseOnSurface: "#312f38",
    },
  },
  teal: {
    id: "teal",
    label: "Teal",
    seedHex: "#006a62",
    swatchLight: "#006a62",
    swatchDark: "#81d5cc",
    description: "Adaptive seafoam-slate tonal palette",
    light: {
      surface: "#f4fbf9",
      surfaceDim: "#d4ddda",
      surfaceBright: "#f4fbf9",
      surfaceContainerLowest: "#ffffff",
      surfaceContainerLow: "#eef5f3",
      surfaceContainer: "#e8efed",
      surfaceContainerHigh: "#e2e9e7",
      surfaceContainerHighest: "#dce4e2",
      onSurface: "#161d1c",
      onSurfaceVariant: "#3e4947",
      primary: "#006a62",
      onPrimary: "#ffffff",
      primaryContainer: "#9ef2e8",
      onPrimaryContainer: "#00201d",
      secondary: "#4a635f",
      onSecondary: "#ffffff",
      secondaryContainer: "#cce8e3",
      onSecondaryContainer: "#05201c",
      tertiary: "#436278",
      onTertiary: "#ffffff",
      tertiaryContainer: "#c8e6ff",
      onTertiaryContainer: "#001e2f",
      outline: "#6b7775",
      outlineVariant: "#bec9c6",
      inverseSurface: "#2b3230",
      inverseOnSurface: "#ecf2f0",
    },
    dark: {
      surface: "#0e1514",
      surfaceDim: "#0e1514",
      surfaceBright: "#343b39",
      surfaceContainerLowest: "#09100f",
      surfaceContainerLow: "#161d1c",
      surfaceContainer: "#1a2120",
      surfaceContainerHigh: "#252b2a",
      surfaceContainerHighest: "#2f3635",
      onSurface: "#dde4e2",
      onSurfaceVariant: "#bec9c6",
      primary: "#81d5cc",
      onPrimary: "#003732",
      primaryContainer: "#00504a",
      onPrimaryContainer: "#9ef2e8",
      secondary: "#b1ccc7",
      onSecondary: "#1c3531",
      secondaryContainer: "#324b47",
      onSecondaryContainer: "#cce8e3",
      tertiary: "#abcbe4",
      onTertiary: "#123348",
      tertiaryContainer: "#2b4a5f",
      onTertiaryContainer: "#c8e6ff",
      outline: "#899391",
      outlineVariant: "#3e4947",
      inverseSurface: "#dde4e2",
      inverseOnSurface: "#2b3230",
    },
  },
  terracotta: {
    id: "terracotta",
    label: "Terracotta",
    seedHex: "#9c4327",
    swatchLight: "#9c4327",
    swatchDark: "#ffb59f",
    description: "Warm clay & amber tonal palette",
    light: {
      surface: "#fff8f6",
      surfaceDim: "#e6d7d2",
      surfaceBright: "#fff8f6",
      surfaceContainerLowest: "#ffffff",
      surfaceContainerLow: "#fdf1ed",
      surfaceContainer: "#f7ebe7",
      surfaceContainerHigh: "#f1e5e1",
      surfaceContainerHighest: "#ebe0db",
      onSurface: "#221a17",
      onSurfaceVariant: "#52433f",
      primary: "#9c4327",
      onPrimary: "#ffffff",
      primaryContainer: "#ffdbd0",
      onPrimaryContainer: "#3a0b00",
      secondary: "#77574d",
      onSecondary: "#ffffff",
      secondaryContainer: "#ffdbd0",
      onSecondaryContainer: "#2c160f",
      tertiary: "#6b5e2f",
      onTertiary: "#ffffff",
      tertiaryContainer: "#f4e2a7",
      onTertiaryContainer: "#231b00",
      outline: "#816f69",
      outlineVariant: "#d7c2bc",
      inverseSurface: "#382e2b",
      inverseOnSurface: "#feede8",
    },
    dark: {
      surface: "#191210",
      surfaceDim: "#191210",
      surfaceBright: "#403734",
      surfaceContainerLowest: "#130d0b",
      surfaceContainerLow: "#221a17",
      surfaceContainer: "#261e1b",
      surfaceContainerHigh: "#312825",
      surfaceContainerHighest: "#3c332f",
      onSurface: "#f0dfd9",
      onSurfaceVariant: "#d7c2bc",
      primary: "#ffb59f",
      onPrimary: "#5d1803",
      primaryContainer: "#7d2c12",
      onPrimaryContainer: "#ffdbd0",
      secondary: "#e7bdb1",
      onSecondary: "#442a22",
      secondaryContainer: "#5d4037",
      onSecondaryContainer: "#ffdbd0",
      tertiary: "#d7c68d",
      onTertiary: "#3a3005",
      tertiaryContainer: "#52461a",
      onTertiaryContainer: "#f4e2a7",
      outline: "#a08c87",
      outlineVariant: "#52433f",
      inverseSurface: "#f0dfd9",
      inverseOnSurface: "#382e2b",
    },
  },
};

export const M3_SEED_LIST = Object.values(M3_SEED_PRESETS);

/**
 * M3 Expressive organic SVG shape geometry.
 * Each shape provides:
 * - viewBox: "0 0 100 100"
 * - path: SVG path string in 0..100 coordinate space
 * - clipPath: normalized SVG path string in 0..1 objectBoundingBox space
 */
export const M3_ORGANIC_SHAPES = {
  softburst: {
    id: "softburst",
    label: "10-Point Soft Burst",
    viewBox: "0 0 100 100",
    path: "M 50 2 C 55.2 2, 57.77 11.52, 62.05 12.91 C 66.33 14.3, 74.01 8.11, 78.21 11.17 C 82.42 14.22, 78.91 23.44, 81.55 27.08 C 84.2 30.72, 94.04 30.22, 95.65 35.17 C 97.26 40.11, 89 45.5, 89 50 C 89 54.5, 97.26 59.89, 95.65 64.83 C 94.04 69.78, 84.2 69.28, 81.55 72.92 C 78.91 76.56, 82.42 85.78, 78.21 88.83 C 74.01 91.89, 66.33 85.7, 62.05 87.09 C 57.77 88.48, 55.2 98, 50 98 C 44.8 98, 42.23 88.48, 37.95 87.09 C 33.67 85.7, 25.99 91.89, 21.79 88.83 C 17.58 85.78, 21.09 76.56, 18.45 72.92 C 15.8 69.28, 5.96 69.78, 4.35 64.83 C 2.74 59.89, 11 54.5, 11 50 C 11 45.5, 2.74 40.11, 4.35 35.17 C 5.96 30.22, 15.8 30.72, 18.45 27.08 C 21.09 23.44, 17.58 14.22, 21.79 11.17 C 25.99 8.11, 33.67 14.3, 37.95 12.91 C 42.23 11.52, 44.8 2, 50 2 Z",
    clipPath: "M 0.5 0.02 C 0.552 0.02, 0.5777 0.1152, 0.6205 0.1291 C 0.6633 0.143, 0.7401 0.0811, 0.7821 0.1117 C 0.8242 0.1422, 0.7891 0.2344, 0.8155 0.2708 C 0.842 0.3072, 0.9404 0.3022, 0.9565 0.3517 C 0.9726 0.4011, 0.89 0.455, 0.89 0.5 C 0.89 0.545, 0.9726 0.5989, 0.9565 0.6483 C 0.9404 0.6978, 0.842 0.6928, 0.8155 0.7292 C 0.7891 0.7656, 0.8242 0.8578, 0.7821 0.8883 C 0.7401 0.9189, 0.6633 0.857, 0.6205 0.8709 C 0.5777 0.8848, 0.552 0.98, 0.5 0.98 C 0.448 0.98, 0.4223 0.8848, 0.3795 0.8709 C 0.3367 0.857, 0.2599 0.9189, 0.2179 0.8883 C 0.1758 0.8578, 0.2109 0.7656, 0.1845 0.7292 C 0.158 0.6928, 0.0596 0.6978, 0.0435 0.6483 C 0.0274 0.5989, 0.11 0.545, 0.11 0.5 C 0.11 0.455, 0.0274 0.4011, 0.0435 0.3517 C 0.0596 0.3022, 0.158 0.3072, 0.1845 0.2708 C 0.2109 0.2344, 0.1758 0.1422, 0.2179 0.1117 C 0.2599 0.0811, 0.3367 0.143, 0.3795 0.1291 C 0.4223 0.1152, 0.448 0.02, 0.5 0.02 Z",
  },
  clover: {
    id: "clover",
    label: "4-Leaf Clover",
    viewBox: "0 0 100 100",
    path: "M 50 2 C 69.6 2, 63.8 17.14, 73.33 26.67 C 82.86 36.2, 98 30.4, 98 50 C 98 69.6, 82.86 63.8, 73.33 73.33 C 63.8 82.86, 69.6 98, 50 98 C 30.4 98, 36.2 82.86, 26.67 73.33 C 17.14 63.8, 2 69.6, 2 50 C 2 30.4, 17.14 36.2, 26.67 26.67 C 36.2 17.14, 30.4 2, 50 2 Z",
    clipPath: "M 0.5 0.02 C 0.696 0.02, 0.638 0.1714, 0.7333 0.2667 C 0.8286 0.362, 0.98 0.304, 0.98 0.5 C 0.98 0.696, 0.8286 0.638, 0.7333 0.7333 C 0.638 0.8286, 0.696 0.98, 0.5 0.98 C 0.304 0.98, 0.362 0.8286, 0.2667 0.7333 C 0.1714 0.638, 0.02 0.696, 0.02 0.5 C 0.02 0.304, 0.1714 0.362, 0.2667 0.2667 C 0.362 0.1714, 0.304 0.02, 0.5 0.02 Z",
  },
  cookie7: {
    id: "cookie7",
    label: "7-Sided Cookie",
    viewBox: "0 0 100 100",
    path: "M 50 2 C 64 2, 56.67 9.93, 66.92 14.86 C 77.17 19.8, 78.8 9.12, 87.53 20.07 C 96.26 31.02, 85.49 30.23, 88.02 41.32 C 90.55 52.41, 99.91 47.03, 96.8 60.68 C 93.68 74.33, 87.58 65.42, 80.49 74.32 C 73.4 83.21, 83.44 87.17, 70.83 93.25 C 58.21 99.32, 61.38 89, 50 89 C 38.62 89, 41.79 99.32, 29.17 93.25 C 16.56 87.17, 26.6 83.21, 19.51 74.32 C 12.42 65.42, 6.32 74.33, 3.2 60.68 C 0.09 47.03, 9.45 52.41, 11.98 41.32 C 14.51 30.23, 3.74 31.02, 12.47 20.07 C 21.2 9.12, 22.83 19.8, 33.08 14.86 C 43.33 9.93, 36 2, 50 2 Z",
    clipPath: "M 0.5 0.02 C 0.64 0.02, 0.5667 0.0993, 0.6692 0.1486 C 0.7717 0.198, 0.788 0.0912, 0.8753 0.2007 C 0.9626 0.3102, 0.8549 0.3023, 0.8802 0.4132 C 0.9055 0.5241, 0.9991 0.4703, 0.968 0.6068 C 0.9368 0.7433, 0.8758 0.6542, 0.8049 0.7432 C 0.734 0.8321, 0.8344 0.8717, 0.7083 0.9325 C 0.5821 0.9932, 0.6138 0.89, 0.5 0.89 C 0.3862 0.89, 0.4179 0.9932, 0.2917 0.9325 C 0.1656 0.8717, 0.266 0.8321, 0.1951 0.7432 C 0.1242 0.6542, 0.0632 0.7433, 0.032 0.6068 C 0.0009 0.4703, 0.0945 0.5241, 0.1198 0.4132 C 0.1451 0.3023, 0.0374 0.3102, 0.1247 0.2007 C 0.212 0.0912, 0.2283 0.198, 0.3308 0.1486 C 0.4333 0.0993, 0.36 0.02, 0.5 0.02 Z",
  },
  cookie9: {
    id: "cookie9",
    label: "9-Sided Cookie",
    viewBox: "0 0 100 100",
    path: "M 50 2 C 60.89 2, 55.22 8.8, 63.85 11.94 C 72.49 15.09, 72.51 6.23, 80.85 13.23 C 89.2 20.23, 80.48 21.79, 85.07 29.75 C 89.67 37.71, 95.38 30.94, 97.27 41.66 C 99.16 52.39, 91.48 47.98, 89.88 57.03 C 88.29 66.08, 97.01 64.57, 91.57 74 C 86.12 83.43, 83.07 75.12, 76.03 81.02 C 68.99 86.93, 76.65 91.38, 66.42 95.11 C 56.18 98.83, 59.19 90.5, 50 90.5 C 40.81 90.5, 43.82 98.83, 33.58 95.11 C 23.35 91.38, 31.01 86.93, 23.97 81.02 C 16.93 75.12, 13.88 83.43, 8.43 74 C 2.99 64.57, 11.71 66.08, 10.12 57.03 C 8.52 47.98, 0.84 52.39, 2.73 41.66 C 4.62 30.94, 10.33 37.71, 14.93 29.75 C 19.52 21.79, 10.8 20.23, 19.15 13.23 C 27.49 6.23, 27.51 15.09, 36.15 11.94 C 44.78 8.8, 39.11 2, 50 2 Z",
    clipPath: "M 0.5 0.02 C 0.6089 0.02, 0.5522 0.088, 0.6385 0.1194 C 0.7249 0.1509, 0.7251 0.0623, 0.8085 0.1323 C 0.892 0.2023, 0.8048 0.2179, 0.8507 0.2975 C 0.8967 0.3771, 0.9538 0.3094, 0.9727 0.4166 C 0.9916 0.5239, 0.9148 0.4798, 0.8988 0.5703 C 0.8829 0.6608, 0.9701 0.6457, 0.9157 0.74 C 0.8612 0.8343, 0.8307 0.7512, 0.7603 0.8102 C 0.6899 0.8693, 0.7665 0.9138, 0.6642 0.9511 C 0.5618 0.9883, 0.5919 0.905, 0.5 0.905 C 0.4081 0.905, 0.4382 0.9883, 0.3358 0.9511 C 0.2335 0.9138, 0.3101 0.8693, 0.2397 0.8102 C 0.1693 0.7512, 0.1388 0.8343, 0.0843 0.74 C 0.0299 0.6457, 0.1171 0.6608, 0.1012 0.5703 C 0.0852 0.4798, 0.0084 0.5239, 0.0273 0.4166 C 0.0462 0.3094, 0.1033 0.3771, 0.1493 0.2975 C 0.1952 0.2179, 0.108 0.2023, 0.1915 0.1323 C 0.2749 0.0623, 0.2751 0.1509, 0.3615 0.1194 C 0.4478 0.088, 0.3911 0.02, 0.5 0.02 Z",
  },
  cookie12: {
    id: "cookie12",
    label: "12-Sided Cookie",
    viewBox: "0 0 100 100",
    path: "M 50 2 C 58.17 2, 53.97 7.58, 60.87 9.43 C 67.77 11.28, 66.93 4.35, 74 8.43 C 81.07 12.51, 74.64 15.25, 79.7 20.3 C 84.75 25.36, 87.49 18.93, 91.57 26 C 95.65 33.07, 88.72 32.23, 90.57 39.13 C 92.42 46.03, 98 41.83, 98 50 C 98 58.17, 92.42 53.97, 90.57 60.87 C 88.72 67.77, 95.65 66.93, 91.57 74 C 87.49 81.07, 84.75 74.64, 79.7 79.7 C 74.64 84.75, 81.07 87.49, 74 91.57 C 66.93 95.65, 67.77 88.72, 60.87 90.57 C 53.97 92.42, 58.17 98, 50 98 C 41.83 98, 46.03 92.42, 39.13 90.57 C 32.23 88.72, 33.07 95.65, 26 91.57 C 18.93 87.49, 25.36 84.75, 20.3 79.7 C 15.25 74.64, 12.51 81.07, 8.43 74 C 4.35 66.93, 11.28 67.77, 9.43 60.87 C 7.58 53.97, 2 58.17, 2 50 C 2 41.83, 7.58 46.03, 9.43 39.13 C 11.28 32.23, 4.35 33.07, 8.43 26 C 12.51 18.93, 15.25 25.36, 20.3 20.3 C 25.36 15.25, 18.93 12.51, 26 8.43 C 33.07 4.35, 32.23 11.28, 39.13 9.43 C 46.03 7.58, 41.83 2, 50 2 Z",
    clipPath: "M 0.5 0.02 C 0.5817 0.02, 0.5397 0.0758, 0.6087 0.0943 C 0.6777 0.1128, 0.6693 0.0435, 0.74 0.0843 C 0.8107 0.1251, 0.7464 0.1525, 0.797 0.203 C 0.8475 0.2536, 0.8749 0.1893, 0.9157 0.26 C 0.9565 0.3307, 0.8872 0.3223, 0.9057 0.3913 C 0.9242 0.4603, 0.98 0.4183, 0.98 0.5 C 0.98 0.5817, 0.9242 0.5397, 0.9057 0.6087 C 0.8872 0.6777, 0.9565 0.6693, 0.9157 0.74 C 0.8749 0.8107, 0.8475 0.7464, 0.797 0.797 C 0.7464 0.8475, 0.8107 0.8749, 0.74 0.9157 C 0.6693 0.9565, 0.6777 0.8872, 0.6087 0.9057 C 0.5397 0.9242, 0.5817 0.98, 0.5 0.98 C 0.4183 0.98, 0.4603 0.9242, 0.3913 0.9057 C 0.3223 0.8872, 0.3307 0.9565, 0.26 0.9157 C 0.1893 0.8749, 0.2536 0.8475, 0.203 0.797 C 0.1525 0.7464, 0.1251 0.8107, 0.0843 0.74 C 0.0435 0.6693, 0.1128 0.6777, 0.0943 0.6087 C 0.0758 0.5397, 0.02 0.5817, 0.02 0.5 C 0.02 0.4183, 0.0758 0.4603, 0.0943 0.3913 C 0.1128 0.3223, 0.0435 0.3307, 0.0843 0.26 C 0.1251 0.1893, 0.1525 0.2536, 0.203 0.203 C 0.2536 0.1525, 0.1893 0.1251, 0.26 0.0843 C 0.3307 0.0435, 0.3223 0.1128, 0.3913 0.0943 C 0.4603 0.0758, 0.4183 0.02, 0.5 0.02 Z",
  },
  flower: {
    id: "flower",
    label: "Flower Starburst",
    viewBox: "0 0 100 100",
    path: "M 50 2 C 59.8 2, 56.6 15.93, 63.01 18.59 C 69.43 21.25, 77.01 9.13, 83.94 16.06 C 90.87 22.99, 78.75 30.57, 81.41 36.99 C 84.07 43.4, 98 40.2, 98 50 C 98 59.8, 84.07 56.6, 81.41 63.01 C 78.75 69.43, 90.87 77.01, 83.94 83.94 C 77.01 90.87, 69.43 78.75, 63.01 81.41 C 56.6 84.07, 59.8 98, 50 98 C 40.2 98, 43.4 84.07, 36.99 81.41 C 30.57 78.75, 22.99 90.87, 16.06 83.94 C 9.13 77.01, 21.25 69.43, 18.59 63.01 C 15.93 56.6, 2 59.8, 2 50 C 2 40.2, 15.93 43.4, 18.59 36.99 C 21.25 30.57, 9.13 22.99, 16.06 16.06 C 22.99 9.13, 30.57 21.25, 36.99 18.59 C 43.4 15.93, 40.2 2, 50 2 Z",
    clipPath: "M 0.5 0.02 C 0.598 0.02, 0.566 0.1593, 0.6301 0.1859 C 0.6943 0.2125, 0.7701 0.0913, 0.8394 0.1606 C 0.9087 0.2299, 0.7875 0.3057, 0.8141 0.3699 C 0.8407 0.434, 0.98 0.402, 0.98 0.5 C 0.98 0.598, 0.8407 0.566, 0.8141 0.6301 C 0.7875 0.6943, 0.9087 0.7701, 0.8394 0.8394 C 0.7701 0.9087, 0.6943 0.7875, 0.6301 0.8141 C 0.566 0.8407, 0.598 0.98, 0.5 0.98 C 0.402 0.98, 0.434 0.8407, 0.3699 0.8141 C 0.3057 0.7875, 0.2299 0.9087, 0.1606 0.8394 C 0.0913 0.7701, 0.2125 0.6943, 0.1859 0.6301 C 0.1593 0.566, 0.02 0.598, 0.02 0.5 C 0.02 0.402, 0.1593 0.434, 0.1859 0.3699 C 0.2125 0.3057, 0.0913 0.2299, 0.1606 0.1606 C 0.2299 0.0913, 0.3057 0.2125, 0.3699 0.1859 C 0.434 0.1593, 0.402 0.02, 0.5 0.02 Z",
  },
  arch: {
    id: "arch",
    label: "Arch",
    viewBox: "0 0 100 100",
    path: "M 8 50 A 42 46 0 0 1 92 50 L 92 84 Q 92 96 80 96 L 20 96 Q 8 96 8 84 Z",
    clipPath: "M 0.08 0.5 A 0.42 0.46 0 0 1 0.92 0.5 L 0.92 0.84 Q 0.92 0.96 0.8 0.96 L 0.2 0.96 Q 0.08 0.96 0.08 0.84 Z",
  },
  gem: {
    id: "gem",
    label: "Soft Gem",
    viewBox: "0 0 100 100",
    path: "M 42 12 Q 50 4 58 12 L 88 42 Q 96 50 88 58 L 58 88 Q 50 96 42 88 L 12 58 Q 4 50 12 42 Z",
    clipPath: "M 0.42 0.12 Q 0.5 0.04 0.58 0.12 L 0.88 0.42 Q 0.96 0.5 0.88 0.58 L 0.58 0.88 Q 0.5 0.96 0.42 0.88 L 0.12 0.58 Q 0.04 0.5 0.12 0.42 Z",
  },
};

export const M3_SHAPE_CYCLE = [
  "softburst",
  "clover",
  "cookie9",
  "flower",
  "cookie12",
  "gem",
  "arch",
];

/**
 * Generates an expressive M3 wavy SVG path string spanning `width` with `cycles` waves.
 */
export function buildM3WavyPath({
  width = 1200,
  height = 24,
  amplitude = 7,
  cycles = 12,
} = {}) {
  const safeCycles = Math.max(1, Math.floor(cycles));
  const midY = height / 2;
  const halfWave = width / (safeCycles * 2);
  const parts = [`M 0 ${midY}`];
  for (let i = 0; i < safeCycles * 2; i += 1) {
    const endX = Number(((i + 1) * halfWave).toFixed(2));
    const ctrlX = Number(((i + 0.5) * halfWave).toFixed(2));
    const ctrlY = Number((i % 2 === 0 ? midY - amplitude : midY + amplitude).toFixed(2));
    parts.push(`Q ${ctrlX} ${ctrlY}, ${endX} ${midY}`);
  }
  return parts.join(" ");
}

export const M3_WAVY_DIVIDER_PATHS = {
  subtle: {
    viewBox: "0 0 1200 20",
    path: buildM3WavyPath({ width: 1200, height: 20, amplitude: 5, cycles: 15 }),
  },
  expressive: {
    viewBox: "0 0 1200 28",
    path: buildM3WavyPath({ width: 1200, height: 28, amplitude: 9, cycles: 10 }),
  },
};

export const M3_SHAPE_TOKENS = {
  cornerLarge: "20px",
  cornerExtraLarge: "28px",
  cornerExtraExtraLarge: "32px",
  cornerFull: "9999px",
};

export const M3_MOTION_TOKENS = {
  expressiveSpatialEasing: "cubic-bezier(0.38, 1.21, 0.22, 1)",
  expressiveSpatialDuration: "420ms",
  effectsEasing: "cubic-bezier(0.2, 0, 0, 1)",
  effectsDuration: "220ms",
};

export const M3_TYPE_SCALE = {
  displayExpressive: {
    className: "m3-display-expressive",
    fontSize: "clamp(2.5rem, 6.8vw, 5.5rem)",
    lineHeight: 0.98,
    letterSpacing: "-0.03em",
    fontWeight: 850,
    fontVariationSettings: '"opsz" 144, "wdth" 118, "GRAD" 40',
  },
  displayAccent: {
    className: "m3-display-accent",
    fontStyle: "italic",
    fontWeight: 600,
    letterSpacing: "-0.02em",
    fontVariationSettings: '"opsz" 144, "wdth" 74',
    colorToken: "var(--md-sys-color-tertiary)",
  },
  footerWordmark: {
    className: "m3-footer-wordmark",
    fontSize: "clamp(3.25rem, 15vw, 10.5rem)",
    lineHeight: 0.88,
    letterSpacing: "-0.04em",
    fontWeight: 850,
    fontVariationSettings: '"opsz" 144, "wdth" 122',
  },
  displayLarge: {
    className: "m3-display-large",
    fontSize: "clamp(2.5rem, 5.8vw, 4.5rem)",
    lineHeight: 1.02,
    letterSpacing: "-0.025em",
    fontWeight: 800,
    fontVariationSettings: '"opsz" 144, "wdth" 114, "GRAD" 40',
  },
  displayMedium: {
    className: "m3-display-medium",
    fontSize: "clamp(2rem, 4vw, 3rem)",
    lineHeight: 1.1,
    letterSpacing: "-0.02em",
    fontWeight: 700,
    fontVariationSettings: '"opsz" 96, "wdth" 106',
  },
  headlineLarge: {
    className: "m3-headline-large",
    fontSize: "clamp(1.625rem, 3vw, 2.25rem)",
    lineHeight: 1.18,
    letterSpacing: "-0.015em",
    fontWeight: 700,
    fontVariationSettings: '"opsz" 48, "wdth" 104',
  },
  headlineMedium: {
    className: "m3-headline-medium",
    fontSize: "clamp(1.375rem, 2.2vw, 1.75rem)",
    lineHeight: 1.24,
    letterSpacing: "-0.01em",
    fontWeight: 600,
    fontVariationSettings: '"opsz" 36, "wdth" 102',
  },
  titleLarge: {
    className: "m3-title-large",
    fontSize: "1.375rem",
    lineHeight: 1.28,
    letterSpacing: "-0.005em",
    fontWeight: 600,
    fontVariationSettings: '"opsz" 24',
  },
  titleMedium: {
    className: "m3-title-medium",
    fontSize: "1rem",
    lineHeight: 1.4,
    letterSpacing: "0.005em",
    fontWeight: 600,
    fontVariationSettings: '"opsz" 18',
  },
  bodyLarge: {
    className: "m3-body-large",
    fontSize: "1rem",
    lineHeight: 1.5,
    letterSpacing: "0.01em",
    fontWeight: 400,
    fontVariationSettings: '"opsz" 16',
  },
  bodyMedium: {
    className: "m3-body-medium",
    fontSize: "0.875rem",
    lineHeight: 1.45,
    letterSpacing: "0.015em",
    fontWeight: 400,
    fontVariationSettings: '"opsz" 14',
  },
  labelLarge: {
    className: "m3-label-large",
    fontSize: "0.875rem",
    lineHeight: 1.25,
    letterSpacing: "0.01em",
    fontWeight: 600,
    fontVariationSettings: '"opsz" 14, "GRAD" 15',
  },
  labelSmall: {
    className: "m3-label-small",
    fontSize: "0.6875rem",
    lineHeight: 1.3,
    letterSpacing: "0.04em",
    fontWeight: 600,
    fontVariationSettings: '"opsz" 11',
  },
};

/**
 * Returns a validated seed preset object, defaulting to "indigo".
 */
export function getM3SeedPreset(seedId) {
  return M3_SEED_PRESETS[seedId] || M3_SEED_PRESETS[M3_DEFAULT_SEED];
}

/**
 * Applies `[data-m3-seed]` to `document.documentElement` so both in-page
 * components and portaled modals inherit dynamic Material You seed tokens.
 */
export function applyM3Seed(seedId) {
  const preset = getM3SeedPreset(seedId);
  if (typeof document !== "undefined") {
    document.documentElement.setAttribute("data-m3-seed", preset.id);
  }
  return preset.id;
}

/**
 * Removes `[data-m3-seed]` from `document.documentElement` when leaving M3 mode.
 */
export function clearM3Seed() {
  if (typeof document !== "undefined") {
    document.documentElement.removeAttribute("data-m3-seed");
  }
}

/**
 * Returns an organic SVG shape definition by key, defaulting to "clover".
 */
export function getM3OrganicShape(shapeId) {
  return M3_ORGANIC_SHAPES[shapeId] || M3_ORGANIC_SHAPES.clover;
}

/**
 * Cycles cleanly through M3_SHAPE_CYCLE for any sequential index.
 */
export function getM3CycledShape(index = 0) {
  const len = M3_SHAPE_CYCLE.length;
  const normalized = ((index % len) + len) % len;
  return getM3OrganicShape(M3_SHAPE_CYCLE[normalized]);
}
