import {
  RESOURCE_AVAILABILITY,
} from '@/data/regional/resources';
import { IS_CHINA, COMPANY_NAME } from '@/config/site';
import { COMPANY_CONTENT } from '@/data/regional/company';
import { PET_CHIP_IMAGES } from '@/data/regional/products/pet-chip';

const t = (tw: string, cn: string): string =>
  IS_CHINA ? cn : tw;

// ==================================================
// HOME CONTENT
// ==================================================

export const HOME_CONTENT = {
  metadata: {
    title: t(
      'BDB International 寶的寶｜寵物晶片與氧艙設備',
      `${COMPANY_NAME}｜宠物芯片与氧舱设备`,
    ),

    description: t(
      '寶的寶 BDB International 提供 RFID 寵物識別晶片、溫感晶片注射器、手持式讀卡機、寵物高壓氧艙及人用微壓氧艙，整合動物識別、專業照護與健康管理設備。',
      `${COMPANY_NAME}提供 RFID 宠物识别芯片、温感芯片注射器、手持式读卡器、宠物高压氧舱及人用微压氧舱，整合动物识别、专业护理与健康管理设备。`,
    ),
  },

  // ==================================================
  // BRAND
  // ==================================================

  brand: {
    short: COMPANY_CONTENT.brandShort,

    name: IS_CHINA
      ? COMPANY_NAME
      : COMPANY_CONTENT.brandSubtitle,
  },

  // ==================================================
  // HERO
  // ==================================================

  hero: {
    titlePrimary: t(
      '精準識別科技',
      '精准识别科技',
    ),

    titleSecondary: t(
      '專業氧艙設備',
      '专业氧舱设备',
    ),

    description: t(
      '專注於 RFID 動物身分識別與氧艙設備，整合產品技術、應用需求與專業服務，為合作夥伴提供多元設備選擇。',
      '专注于 RFID 动物身份识别与氧舱设备，整合产品技术、应用需求与专业服务，为合作伙伴提供多元化设备选择。',
    ),

    exploreButton: t(
      '探索產品系列',
      '探索产品系列',
    ),

    contactButton: t(
      '合作諮詢',
      '合作咨询',
    ),

    features: [
      {
        en: 'IDENTIFICATION',

        zh: t(
          '動物身分識別',
          '动物身份识别',
        ),
      },
      {
        en: 'VETERINARY SOLUTIONS',

        zh: t(
          '動物醫療與專業照護',
          '动物医疗与专业护理',
        ),
      },
      {
        en: 'OXYGEN SYSTEMS',

        zh: t(
          '氧艙設備與健康管理',
          '氧舱设备与健康管理',
        ),
      },
    ],
  },

  // ==================================================
  // RFID SECTION
  // ==================================================

  chipSection: {
    title: t(
      '寵物晶片與讀取設備',
      '宠物芯片与读取设备',
    ),

    description: t(
      '整合 RFID 身分識別、溫度感測與手持式讀取設備，提供完整的動物識別產品系列。',
      '整合 RFID 身份识别、温度传感与手持式读取设备，提供完整的动物识别产品系列。',
    ),

    viewAll: t(
      '查看完整產品系列',
      '查看完整产品系列',
    ),

    learnMore: t(
      '了解產品',
      '了解产品',
    ),
  },

  // ==================================================
  // OXYGEN SECTION
  // ==================================================

  oxySection: {
    title: t(
      '專業氧艙設備',
      '专业氧舱设备',
    ),

    description: t(
      '針對動物照護與人體健康管理需求，提供專業氧艙設備與不同場域的產品選擇。',
      '针对动物护理与人体健康管理需求，提供专业氧舱设备与不同应用场景的产品选择。',
    ),

    learnMore: t(
      '探索產品與設備規格',
      '探索产品与设备规格',
    ),
  },

  // ==================================================
  // ABOUT SECTION
  // ==================================================

  aboutSection: {
    eyebrow: t(
      '03 / Why BDB',
      '03 / Why Us',
    ),

    title: t(
      '專業產品，可靠合作',
      '专业产品，可靠合作',
    ),

    description: t(
      '從產品選擇、場域應用到技術支援，協助合作夥伴導入合適的設備與解決方案。',
      '从产品选型、场景应用到技术支持，协助合作伙伴引入合适的设备与解决方案。',
    ),

    learnMore: t(
      '了解寶的寶',
      '了解硕电',
    ),
  },

  // 中國版影片內容確認後再開放
  showFeaturedVideos: RESOURCE_AVAILABILITY.videos,
};

// ==================================================
// RFID PRODUCTS
// ==================================================

export const CHIP_PRODUCTS = [
  {
    number: '01',

    title: t(
      '一般晶片注射器',
      '普通芯片注射器',
    ),

    en: 'RFID Microchip Syringe',

    images: PET_CHIP_IMAGES.standard,

    desc: t(
      '透過 RFID 技術建立動物專屬識別資訊，適用於寵物登記與個體管理。',
      '通过 RFID 技术建立动物专属识别信息，适用于宠物登记与个体管理。',
    ),

    label: t(
      'RFID 身分識別',
      'RFID 身份识别',
    ),
  },
  {
    number: '02',

    title: t(
      '溫感晶片注射器',
      '温感芯片注射器',
    ),

    en: 'Temperature Sensing Microchip',

    images: PET_CHIP_IMAGES.temperature,

    desc: t(
      '整合身分識別與溫度感測功能，搭配相容讀卡設備取得晶片溫度資訊。',
      '整合身份识别与温度传感功能，搭配兼容读卡设备获取芯片温度信息。',
    ),

    label: t(
      'RFID ＋ 溫度感測',
      'RFID ＋ 温度传感',
    ),
  },
  {
    number: '03',

    title: t(
      '手持式讀卡機',
      '手持式读卡器',
    ),

    en: 'Handheld RFID Reader',

    images: PET_CHIP_IMAGES.reader,

    desc: t(
      '提供識別碼與溫度讀取、單獨溫度讀取兩種功能規格，支援 USB 充電及資料傳輸。',
      '提供识别码与温度读取、单独温度读取两种功能规格，支持 USB 充电及数据传输。',
    ),

    label: t(
      '識別與資料讀取',
      '识别与数据读取',
    ),
  },
];

// ==================================================
// OXYGEN PRODUCTS
// ==================================================

export const OXY_PRODUCTS = [
  {
    number: '01',

    title: t(
      '寵物高壓氧艙',
      '宠物高压氧舱',
    ),

    en: 'Pet Hyperbaric Oxygen Chamber',

    image: '/images/products/pet/main.jpg',

    desc: t(
      '為動物醫療與專業照護場域提供高壓氧艙設備，結合設備控制與使用管理需求。',
      '为动物医疗与专业护理场所提供高压氧舱设备，结合设备控制与使用管理需求。',
    ),

    category: t(
      '動物醫療與專業照護',
      '动物医疗与专业护理',
    ),

    href: '/products/oxy-series/pet',
  },
  {
    number: '02',

    title: t(
      '人用微壓氧艙',
      '人用微压氧舱',
    ),

    en: 'Mild Hyperbaric Oxygen Chamber',

    image: '/images/products/human/soft/cover_with_machine.jpg',

    desc: t(
      '以溫和加壓、舒適體驗及便利操作為核心，適用於健康管理與多元服務空間。',
      '以温和加压、舒适体验及便捷操作为核心，适用于健康管理与多元服务空间。',
    ),

    category: t(
      '健康管理與運動恢復',
      '健康管理与运动恢复',
    ),

    href: '/products/oxy-series/human/soft',
  },
];

// ==================================================
// TECHNICAL SUMMARY
// ==================================================

export const TECHNICAL_SUMMARY = [
  {
    label: t('識別技術', '识别技术'),

    value: 'RFID',

    en: 'Identification Technology',
  },
  {
    label: t('晶片類型', '芯片类型'),

    value: t(
      '一般識別／溫度感測',
      '普通识别／温度传感',
    ),

    en: 'Microchip Options',
  },
  {
    label: t(
      '注射器標準包裝',
      '注射器标准包装',
    ),

    value: '20 支／盒',

    en: 'Standard Packaging',
  },
];

// ==================================================
// COMPANY STRENGTHS
// ==================================================

export const HOME_STRENGTHS = [
  {
    number: '01',

    icon: 'products' as const,

    title: t(
      '多元產品配置',
      '多元产品配置',
    ),

    en: 'Product Solutions',

    desc: t(
      '整合 RFID 晶片、讀取設備及氧艙產品，依不同應用需求提供合適的設備選擇。',
      '整合 RFID 芯片、读取设备及氧舱产品，根据不同应用需求提供合适的设备选择。',
    ),
  },
  {
    number: '02',

    icon: 'applications' as const,

    title: t(
      '實際場域應用',
      '实际场景应用',
    ),

    en: 'Industry Applications',

    desc: t(
      '結合動物識別、動物照護與健康管理需求，持續推動產品在不同場域的應用。',
      '结合动物识别、动物护理与健康管理需求，持续推动产品在不同场景的应用。',
    ),
  },
  {
    number: '03',

    icon: 'support' as const,

    title: t(
      '技術與售後支援',
      '技术与售后支持',
    ),

    en: 'Technical Support',

    desc: t(
      '提供產品資訊、操作指引及相關技術協助，支援客戶導入與後續使用。',
      '提供产品信息、操作指南及相关技术支持，协助客户完成设备引入与后续使用。',
    ),
  },
];