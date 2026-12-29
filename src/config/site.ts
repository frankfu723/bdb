// ==================================================
// SITE REGION
// ==================================================

export const SITE_REGION =
  process.env.NEXT_PUBLIC_SITE_REGION === 'cn'
    ? 'cn'
    : 'tw';

export const IS_CHINA = SITE_REGION === 'cn';

export const SITE_LOCALE = IS_CHINA
  ? 'zh-CN'
  : 'zh-TW';

// ==================================================
// COMPANY
// ==================================================

export const COMPANY_NAME = IS_CHINA
  ? '上海硕电电子科技有限公司'
  : '寶的寶有限公司';

// ==================================================
// DOMAIN
// ==================================================

const configuredUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.trim();

export const SITE_URL = configuredUrl
  ? new URL(configuredUrl).origin
  : undefined;

// ==================================================
// CONTACT FORM
// ==================================================

export const CONTACT_FORM_ENABLED = IS_CHINA
  ? process.env.NEXT_PUBLIC_CN_CONTACT_ENABLED === 'true'
  : true;

// ==================================================
// SEO
// ==================================================

export const SITE_INDEXABLE = IS_CHINA
  ? !!SITE_URL &&
    process.env.NEXT_PUBLIC_SITE_INDEXABLE === 'true'
  : process.env.NEXT_PUBLIC_SITE_INDEXABLE !== 'false';

export const SITE_OG_LOCALE = IS_CHINA
  ? 'zh_CN'
  : 'zh_TW';

export const SITE_DESCRIPTION = IS_CHINA
  ? `${COMPANY_NAME}专注于 RFID 动物识别技术，提供宠物电子芯片、温感芯片及手持式读卡器，同时提供宠物高压氧舱与人用微压氧舱等专业设备。`
  : `${COMPANY_NAME}專注於 RFID 動物識別技術，提供寵物晶片、溫感晶片及手持式讀卡機，同時提供寵物高壓氧艙、家用寵物氧艙及人用微壓氧艙等設備。`;

// ==================================================
// BRAND ASSETS
// ==================================================

export const SITE_FAVICON = IS_CHINA
  ? '/images/cn/soartech-favicon.png'
  : process.env.NEXT_PUBLIC_SITE_FAVICON ||
    '/favicon.ico';

export const SITE_APPLE_ICON = IS_CHINA
  ? '/images/cn/soartech-apple-touch-icon.png'
  : process.env.NEXT_PUBLIC_SITE_APPLE_ICON ||
    '/apple-touch-icon.png';