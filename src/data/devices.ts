export type Manufacturer = "Apple" | "Samsung" | "Xiaomi" | "Google";

export interface Device {
  id: string;
  name: string;
  manufacturer: Manufacturer;
  viewport: { width: number; height: number };
  dpr: number;
  os: string;
  frameStyle: FrameStyle;
  safeArea?: { top: number; bottom: number };
  userAgent: string;
}

export interface FrameStyle {
  cssClass: string;         // "frame-iphone" | "frame-samsung" | "frame-android"
  borderRadius: number;     // px, applied to inner screen
  notch: "dynamic-island" | "notch" | "punch-hole" | "none";
  homeIndicator: boolean;
}

// ── User Agent strings (from PRD appendix, exact) ──────────────────────────

const UA_IOS18 =
  "Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Mobile/15E148 Safari/604.1";
const UA_IOS18_1 =
  "Mozilla/5.0 (iPhone; CPU iPhone OS 18_1 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.1 Mobile/15E148 Safari/604.1";
const UA_IOS17 =
  "Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1";
const UA_IOS16 =
  "Mozilla/5.0 (iPhone; CPU iPhone OS 16_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/16.0 Mobile/15E148 Safari/604.1";

const UA_SAMSUNG_S25U =
  "Mozilla/5.0 (Linux; Android 15; SM-S938B) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0.0.0 Mobile Safari/537.36";
const UA_SAMSUNG_S25P =
  "Mozilla/5.0 (Linux; Android 15; SM-S936B) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0.0.0 Mobile Safari/537.36";
const UA_SAMSUNG_S25 =
  "Mozilla/5.0 (Linux; Android 15; SM-S931B) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0.0.0 Mobile Safari/537.36";
const UA_SAMSUNG_S24U =
  "Mozilla/5.0 (Linux; Android 14; SM-S928B) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Mobile Safari/537.36";
const UA_SAMSUNG_A16 =
  "Mozilla/5.0 (Linux; Android 15; SM-A166B) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0.0.0 Mobile Safari/537.36";
const UA_SAMSUNG_A55 =
  "Mozilla/5.0 (Linux; Android 14; SM-A556B) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Mobile Safari/537.36";
const UA_SAMSUNG_A35 =
  "Mozilla/5.0 (Linux; Android 14; SM-A356B) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Mobile Safari/537.36";
const UA_SAMSUNG_A54 =
  "Mozilla/5.0 (Linux; Android 13; SM-A546B) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Mobile Safari/537.36";
const UA_SAMSUNG_ZFLIP6 =
  "Mozilla/5.0 (Linux; Android 14; SM-F741B) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Mobile Safari/537.36";
const UA_SAMSUNG_ZFOLD6 =
  "Mozilla/5.0 (Linux; Android 14; SM-F956B) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Mobile Safari/537.36";

const UA_XIAOMI_14U =
  "Mozilla/5.0 (Linux; Android 14; 23116PN5BC) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Mobile Safari/537.36";
const UA_XIAOMI_14 =
  "Mozilla/5.0 (Linux; Android 14; 23127PN0CC) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Mobile Safari/537.36";
const UA_XIAOMI_13T =
  "Mozilla/5.0 (Linux; Android 13; 23078PND5G) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Mobile Safari/537.36";
const UA_REDMI_NOTE14P =
  "Mozilla/5.0 (Linux; Android 14; 23113RKC6G) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Mobile Safari/537.36";
const UA_REDMI_NOTE13 =
  "Mozilla/5.0 (Linux; Android 13; 23049PCD8G) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Mobile Safari/537.36";
const UA_REDMI_NOTE12 =
  "Mozilla/5.0 (Linux; Android 12; 22111317G) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/112.0.0.0 Mobile Safari/537.36";
const UA_REDMI_13C =
  "Mozilla/5.0 (Linux; Android 13; 23100RN82L) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Mobile Safari/537.36";
const UA_REDMI_12 =
  "Mozilla/5.0 (Linux; Android 13; 23053RN02A) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Mobile Safari/537.36";
const UA_POCO_X6P =
  "Mozilla/5.0 (Linux; Android 14; 23113RKC6G) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Mobile Safari/537.36";
const UA_POCO_M6P =
  "Mozilla/5.0 (Linux; Android 13; 23076RN4BI) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Mobile Safari/537.36";

const UA_PIXEL9_PROXL =
  "Mozilla/5.0 (Linux; Android 15; Pixel 9 Pro XL) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0.0.0 Mobile Safari/537.36";
const UA_PIXEL9_PRO =
  "Mozilla/5.0 (Linux; Android 15; Pixel 9 Pro) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0.0.0 Mobile Safari/537.36";
const UA_PIXEL9 =
  "Mozilla/5.0 (Linux; Android 15; Pixel 9) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0.0.0 Mobile Safari/537.36";
const UA_PIXEL8_PRO =
  "Mozilla/5.0 (Linux; Android 14; Pixel 8 Pro) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Mobile Safari/537.36";
const UA_PIXEL8 =
  "Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Mobile Safari/537.36";
const UA_PIXEL8A =
  "Mozilla/5.0 (Linux; Android 14; Pixel 8a) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Mobile Safari/537.36";
const UA_PIXEL7_PRO =
  "Mozilla/5.0 (Linux; Android 13; Pixel 7 Pro) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Mobile Safari/537.36";
const UA_PIXEL7 =
  "Mozilla/5.0 (Linux; Android 13; Pixel 7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Mobile Safari/537.36";
const UA_PIXEL7A =
  "Mozilla/5.0 (Linux; Android 13; Pixel 7a) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Mobile Safari/537.36";
const UA_PIXEL6A =
  "Mozilla/5.0 (Linux; Android 12; Pixel 6a) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/112.0.0.0 Mobile Safari/537.36";

// ── Frame style presets ────────────────────────────────────────────────────

const IPHONE_DYNAMIC: FrameStyle = {
  cssClass: "frame-iphone",
  borderRadius: 46,
  notch: "dynamic-island",
  homeIndicator: true,
};
const IPHONE_NOTCH: FrameStyle = {
  cssClass: "frame-iphone",
  borderRadius: 42,
  notch: "notch",
  homeIndicator: true,
};
const IPHONE_SE: FrameStyle = {
  cssClass: "frame-iphone",
  borderRadius: 20,
  notch: "none",
  homeIndicator: false,
};
const SAMSUNG_PUNCH: FrameStyle = {
  cssClass: "frame-samsung",
  borderRadius: 38,
  notch: "punch-hole",
  homeIndicator: false,
};
const ANDROID_PUNCH: FrameStyle = {
  cssClass: "frame-android",
  borderRadius: 36,
  notch: "punch-hole",
  homeIndicator: false,
};
const ANDROID_NONE: FrameStyle = {
  cssClass: "frame-android",
  borderRadius: 20,
  notch: "none",
  homeIndicator: false,
};

// ── Device catalog ─────────────────────────────────────────────────────────

export const DEVICES: Device[] = [
  // ── Apple ──────────────────────────────────────────────────────────────
  {
    id: "iphone-16",
    name: "iPhone 16",
    manufacturer: "Apple",
    viewport: { width: 393, height: 852 },
    dpr: 3,
    os: "iOS 18",
    frameStyle: IPHONE_DYNAMIC,
    safeArea: { top: 59, bottom: 34 },
    userAgent: UA_IOS18,
  },
  {
    id: "iphone-16-pro-max",
    name: "iPhone 16 Pro Max",
    manufacturer: "Apple",
    viewport: { width: 430, height: 932 },
    dpr: 3,
    os: "iOS 18",
    frameStyle: IPHONE_DYNAMIC,
    safeArea: { top: 59, bottom: 34 },
    userAgent: UA_IOS18,
  },
  {
    id: "iphone-16-pro",
    name: "iPhone 16 Pro",
    manufacturer: "Apple",
    viewport: { width: 402, height: 874 },
    dpr: 3,
    os: "iOS 18",
    frameStyle: IPHONE_DYNAMIC,
    safeArea: { top: 59, bottom: 34 },
    userAgent: UA_IOS18,
  },
  {
    id: "iphone-16-plus",
    name: "iPhone 16 Plus",
    manufacturer: "Apple",
    viewport: { width: 430, height: 932 },
    dpr: 3,
    os: "iOS 18",
    frameStyle: IPHONE_DYNAMIC,
    safeArea: { top: 59, bottom: 34 },
    userAgent: UA_IOS18,
  },
  {
    id: "iphone-15",
    name: "iPhone 15",
    manufacturer: "Apple",
    viewport: { width: 393, height: 852 },
    dpr: 3,
    os: "iOS 17",
    frameStyle: IPHONE_DYNAMIC,
    safeArea: { top: 59, bottom: 34 },
    userAgent: UA_IOS17,
  },
  {
    id: "iphone-15-pro-max",
    name: "iPhone 15 Pro Max",
    manufacturer: "Apple",
    viewport: { width: 430, height: 932 },
    dpr: 3,
    os: "iOS 17",
    frameStyle: IPHONE_DYNAMIC,
    safeArea: { top: 59, bottom: 34 },
    userAgent: UA_IOS17,
  },
  {
    id: "iphone-17-pro-max",
    name: "iPhone 17 Pro Max",
    manufacturer: "Apple",
    viewport: { width: 440, height: 956 },
    dpr: 3,
    os: "iOS 18",
    frameStyle: IPHONE_DYNAMIC,
    safeArea: { top: 59, bottom: 34 },
    userAgent: UA_IOS18_1,
  },
  {
    id: "iphone-14",
    name: "iPhone 14",
    manufacturer: "Apple",
    viewport: { width: 390, height: 844 },
    dpr: 3,
    os: "iOS 16",
    frameStyle: IPHONE_NOTCH,
    safeArea: { top: 47, bottom: 34 },
    userAgent: UA_IOS16,
  },
  {
    id: "iphone-14-pro-max",
    name: "iPhone 14 Pro Max",
    manufacturer: "Apple",
    viewport: { width: 430, height: 932 },
    dpr: 3,
    os: "iOS 16",
    frameStyle: IPHONE_DYNAMIC,
    safeArea: { top: 59, bottom: 34 },
    userAgent: UA_IOS16,
  },
  {
    id: "iphone-se-3",
    name: "iPhone SE (3rd Gen)",
    manufacturer: "Apple",
    viewport: { width: 375, height: 667 },
    dpr: 2,
    os: "iOS 17",
    frameStyle: IPHONE_SE,
    safeArea: { top: 20, bottom: 0 },
    userAgent: UA_IOS17,
  },

  // ── Samsung ────────────────────────────────────────────────────────────
  {
    id: "galaxy-s25-ultra",
    name: "Galaxy S25 Ultra",
    manufacturer: "Samsung",
    viewport: { width: 384, height: 824 },
    dpr: 3.1,
    os: "Android 15",
    frameStyle: SAMSUNG_PUNCH,
    userAgent: UA_SAMSUNG_S25U,
  },
  {
    id: "galaxy-s25-plus",
    name: "Galaxy S25+",
    manufacturer: "Samsung",
    viewport: { width: 384, height: 824 },
    dpr: 3.1,
    os: "Android 15",
    frameStyle: SAMSUNG_PUNCH,
    userAgent: UA_SAMSUNG_S25P,
  },
  {
    id: "galaxy-s25",
    name: "Galaxy S25",
    manufacturer: "Samsung",
    viewport: { width: 360, height: 780 },
    dpr: 3,
    os: "Android 15",
    frameStyle: SAMSUNG_PUNCH,
    userAgent: UA_SAMSUNG_S25,
  },
  {
    id: "galaxy-s24-ultra",
    name: "Galaxy S24 Ultra",
    manufacturer: "Samsung",
    viewport: { width: 384, height: 824 },
    dpr: 3.1,
    os: "Android 14",
    frameStyle: SAMSUNG_PUNCH,
    userAgent: UA_SAMSUNG_S24U,
  },
  {
    id: "galaxy-a16-5g",
    name: "Galaxy A16 5G",
    manufacturer: "Samsung",
    viewport: { width: 360, height: 800 },
    dpr: 2,
    os: "Android 15",
    frameStyle: SAMSUNG_PUNCH,
    userAgent: UA_SAMSUNG_A16,
  },
  {
    id: "galaxy-a55-5g",
    name: "Galaxy A55 5G",
    manufacturer: "Samsung",
    viewport: { width: 360, height: 780 },
    dpr: 2.5,
    os: "Android 14",
    frameStyle: SAMSUNG_PUNCH,
    userAgent: UA_SAMSUNG_A55,
  },
  {
    id: "galaxy-a35-5g",
    name: "Galaxy A35 5G",
    manufacturer: "Samsung",
    viewport: { width: 360, height: 780 },
    dpr: 2,
    os: "Android 14",
    frameStyle: SAMSUNG_PUNCH,
    userAgent: UA_SAMSUNG_A35,
  },
  {
    id: "galaxy-a54-5g",
    name: "Galaxy A54 5G",
    manufacturer: "Samsung",
    viewport: { width: 360, height: 780 },
    dpr: 2.5,
    os: "Android 13",
    frameStyle: SAMSUNG_PUNCH,
    userAgent: UA_SAMSUNG_A54,
  },
  {
    id: "galaxy-z-flip-6",
    name: "Galaxy Z Flip 6",
    manufacturer: "Samsung",
    viewport: { width: 360, height: 748 },
    dpr: 2.6,
    os: "Android 14",
    frameStyle: SAMSUNG_PUNCH,
    userAgent: UA_SAMSUNG_ZFLIP6,
  },
  {
    id: "galaxy-z-fold-6",
    name: "Galaxy Z Fold 6",
    manufacturer: "Samsung",
    viewport: { width: 344, height: 744 },
    dpr: 2.6,
    os: "Android 14",
    frameStyle: SAMSUNG_PUNCH,
    userAgent: UA_SAMSUNG_ZFOLD6,
  },

  // ── Xiaomi ─────────────────────────────────────────────────────────────
  {
    id: "xiaomi-14-ultra",
    name: "Xiaomi 14 Ultra",
    manufacturer: "Xiaomi",
    viewport: { width: 393, height: 852 },
    dpr: 3,
    os: "Android 14",
    frameStyle: ANDROID_PUNCH,
    userAgent: UA_XIAOMI_14U,
  },
  {
    id: "xiaomi-14",
    name: "Xiaomi 14",
    manufacturer: "Xiaomi",
    viewport: { width: 393, height: 852 },
    dpr: 3,
    os: "Android 14",
    frameStyle: ANDROID_PUNCH,
    userAgent: UA_XIAOMI_14,
  },
  {
    id: "xiaomi-13t-pro",
    name: "Xiaomi 13T Pro",
    manufacturer: "Xiaomi",
    viewport: { width: 393, height: 852 },
    dpr: 3,
    os: "Android 13",
    frameStyle: ANDROID_PUNCH,
    userAgent: UA_XIAOMI_13T,
  },
  {
    id: "redmi-note-14-pro",
    name: "Redmi Note 14 Pro",
    manufacturer: "Xiaomi",
    viewport: { width: 393, height: 852 },
    dpr: 2.75,
    os: "Android 14",
    frameStyle: ANDROID_PUNCH,
    userAgent: UA_REDMI_NOTE14P,
  },
  {
    id: "redmi-note-13",
    name: "Redmi Note 13",
    manufacturer: "Xiaomi",
    viewport: { width: 393, height: 852 },
    dpr: 2.75,
    os: "Android 13",
    frameStyle: ANDROID_PUNCH,
    userAgent: UA_REDMI_NOTE13,
  },
  {
    id: "redmi-note-12",
    name: "Redmi Note 12",
    manufacturer: "Xiaomi",
    viewport: { width: 393, height: 852 },
    dpr: 2.75,
    os: "Android 12",
    frameStyle: ANDROID_PUNCH,
    userAgent: UA_REDMI_NOTE12,
  },
  {
    id: "redmi-13c",
    name: "Redmi 13C",
    manufacturer: "Xiaomi",
    viewport: { width: 360, height: 800 },
    dpr: 2,
    os: "Android 13",
    frameStyle: ANDROID_PUNCH,
    userAgent: UA_REDMI_13C,
  },
  {
    id: "redmi-12",
    name: "Redmi 12",
    manufacturer: "Xiaomi",
    viewport: { width: 360, height: 800 },
    dpr: 2,
    os: "Android 13",
    frameStyle: ANDROID_NONE,
    userAgent: UA_REDMI_12,
  },
  {
    id: "poco-x6-pro",
    name: "POCO X6 Pro",
    manufacturer: "Xiaomi",
    viewport: { width: 393, height: 852 },
    dpr: 2.75,
    os: "Android 14",
    frameStyle: ANDROID_PUNCH,
    userAgent: UA_POCO_X6P,
  },
  {
    id: "poco-m6-pro",
    name: "POCO M6 Pro",
    manufacturer: "Xiaomi",
    viewport: { width: 393, height: 852 },
    dpr: 2,
    os: "Android 13",
    frameStyle: ANDROID_PUNCH,
    userAgent: UA_POCO_M6P,
  },

  // ── Google Pixel ───────────────────────────────────────────────────────
  {
    id: "pixel-9-pro-xl",
    name: "Pixel 9 Pro XL",
    manufacturer: "Google",
    viewport: { width: 412, height: 892 },
    dpr: 3,
    os: "Android 15",
    frameStyle: ANDROID_PUNCH,
    userAgent: UA_PIXEL9_PROXL,
  },
  {
    id: "pixel-9-pro",
    name: "Pixel 9 Pro",
    manufacturer: "Google",
    viewport: { width: 412, height: 892 },
    dpr: 3,
    os: "Android 15",
    frameStyle: ANDROID_PUNCH,
    userAgent: UA_PIXEL9_PRO,
  },
  {
    id: "pixel-9",
    name: "Pixel 9",
    manufacturer: "Google",
    viewport: { width: 393, height: 852 },
    dpr: 2.75,
    os: "Android 15",
    frameStyle: ANDROID_PUNCH,
    userAgent: UA_PIXEL9,
  },
  {
    id: "pixel-8-pro",
    name: "Pixel 8 Pro",
    manufacturer: "Google",
    viewport: { width: 412, height: 892 },
    dpr: 3,
    os: "Android 14",
    frameStyle: ANDROID_PUNCH,
    userAgent: UA_PIXEL8_PRO,
  },
  {
    id: "pixel-8",
    name: "Pixel 8",
    manufacturer: "Google",
    viewport: { width: 393, height: 852 },
    dpr: 2.75,
    os: "Android 14",
    frameStyle: ANDROID_PUNCH,
    userAgent: UA_PIXEL8,
  },
  {
    id: "pixel-8a",
    name: "Pixel 8a",
    manufacturer: "Google",
    viewport: { width: 393, height: 852 },
    dpr: 2.6,
    os: "Android 14",
    frameStyle: ANDROID_PUNCH,
    userAgent: UA_PIXEL8A,
  },
  {
    id: "pixel-7-pro",
    name: "Pixel 7 Pro",
    manufacturer: "Google",
    viewport: { width: 412, height: 892 },
    dpr: 3,
    os: "Android 13",
    frameStyle: ANDROID_PUNCH,
    userAgent: UA_PIXEL7_PRO,
  },
  {
    id: "pixel-7",
    name: "Pixel 7",
    manufacturer: "Google",
    viewport: { width: 393, height: 852 },
    dpr: 2.625,
    os: "Android 13",
    frameStyle: ANDROID_PUNCH,
    userAgent: UA_PIXEL7,
  },
  {
    id: "pixel-7a",
    name: "Pixel 7a",
    manufacturer: "Google",
    viewport: { width: 393, height: 852 },
    dpr: 2.6,
    os: "Android 13",
    frameStyle: ANDROID_PUNCH,
    userAgent: UA_PIXEL7A,
  },
  {
    id: "pixel-6a",
    name: "Pixel 6a",
    manufacturer: "Google",
    viewport: { width: 411, height: 914 },
    dpr: 2.6,
    os: "Android 12",
    frameStyle: ANDROID_PUNCH,
    userAgent: UA_PIXEL6A,
  },
];

export const MANUFACTURERS: Manufacturer[] = ["Apple", "Samsung", "Xiaomi", "Google"];

export const DEFAULT_DEVICE_ID = "iphone-16";

export function getDeviceById(id: string): Device | undefined {
  return DEVICES.find((d) => d.id === id);
}

export function getDevicesByManufacturer(manufacturer: Manufacturer): Device[] {
  return DEVICES.filter((d) => d.manufacturer === manufacturer);
}
