import {
  RESOURCE_AVAILABILITY,
} from '@/data/regional/resources';

import {
  HUMAN_SOFT_IMAGES,
} from '@/data/regional/products/human-soft';

import { IS_CHINA, COMPANY_NAME } from '@/config/site';
import { COMPANY_CONTENT } from '@/data/regional/company';
import { PET_CHIP_IMAGES } from '@/data/regional/products/pet-chip';
import { LIVESTOCK_EAR_TAG } from '@/data/regional/products/livestock';
import { PET_HOME_OXY } from '@/data/regional/products/pet-home-oxy';
import { PET_OXY_PRODUCT_IMAGES } from '@/data/regional/products/pet-oxy';

const t = (tw: string, cn: string): string =>
  IS_CHINA ? cn : tw;

// ==================================================
// HERO IMAGE
// ==================================================

export const HOME_HERO_IMAGE: {
  src: string;
  alt: string;
} | null = IS_CHINA
  ? {
      src: '/images/cn/soartech-hero-banner.png',
      alt: 'RFID 动物身份识别与现代宠物健康管理',
    }
  : null;

// ==================================================
// HOME CONTENT
// ==================================================

export const HOME_CONTENT = {
  metadata: {
    title: t(
      'BDB International 寶的寶｜寵物晶片與氧艙設備',
      COMPANY_NAME,
    ),

    description: t(
      '寶的寶 BDB International 提供 RFID 寵物識別晶片、溫感晶片注射器、手持式讀卡機、寵物高壓氧艙及人用微壓氧艙，整合動物識別、專業照護與健康管理設備。',
      `${COMPANY_NAME}成立于2005年，专注于 RFID 技术研发、产品制造及行业应用，提供半导体识别产品、动物识别芯片、畜牧业电子耳标、读取设备及专业氧舱设备。`,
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
      '精准RFID识别科技',
    ),

    titleSecondary: t(
      '專業氧艙設備',
      '专业氧舱设备',
    ),

    description: t(
      '專注於 RFID 動物身分識別與氧艙設備，整合產品技術、應用需求與專業服務，為合作夥伴提供多元設備選擇。',
      '深耕 RFID 技术研发与产品制造，面向半导体、动物识别、畜牧业电子耳标及专业设备领域，为客户提供可靠的产品与技术解决方案。',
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
        en: IS_CHINA
          ? 'RFID TECHNOLOGY'
          : 'IDENTIFICATION',

        zh: t(
          '動物身分識別',
          '射频识别技术',
        ),
      },
      {
        en: IS_CHINA
          ? 'ANIMAL IDENTIFICATION'
          : 'VETERINARY SOLUTIONS',

        zh: t(
          '動物醫療與專業照護',
          '宠物与畜牧业识别',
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
      '动物识别产品与读取设备',
    ),

    description: t(
      '整合 RFID 身分識別、溫度感測與手持式讀取設備，提供完整的動物識別產品系列。',
      '涵盖宠物识别芯片、畜牧业电子耳标及手持式读取设备，提供多元化的 RFID 动物识别产品选择。',
    ),

    viewAll: t(
      '查看完整產品系列',
      '查看宠物芯片系列',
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
      '03 / Why Soartech',
    ),

    title: t(
      '專業產品，可靠合作',
      '技术积累，精密制造',
    ),

    description: t(
      '從產品選擇、場域應用到技術支援，協助合作夥伴導入合適的設備與解決方案。',
      '自2005年成立以来，硕电持续深耕 RFID 技术领域，依托二十余年的行业经验及集团自动化制造能力，推动产品研发、精密封装及行业应用的发展。',
    ),

    learnMore: t(
      '了解寶的寶',
      '了解硕电',
    ),
  },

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

    href: '/products/chip-series/pet',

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

    href: '/products/chip-series/pet',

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

    href: '/products/chip-series/pet',

    desc: t(
      '提供識別碼與溫度讀取、單獨溫度讀取兩種功能規格，支援 USB 充電及資料傳輸。',
      '提供识别码与温度读取、单独温度读取两种功能规格，支持 USB 充电及数据传输。',
    ),

    label: t(
      '識別與資料讀取',
      '识别与数据读取',
    ),
  },
  ...(LIVESTOCK_EAR_TAG
    ? [
        {
          number: '04',
          ...LIVESTOCK_EAR_TAG,
        },
      ]
    : []),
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

    image: PET_OXY_PRODUCT_IMAGES.cover,

    desc: t(
      '為動物醫療與專業照護場域提供高壓氧艙設備，結合設備控制與使用管理需求。',
      '为动物医疗与专业护理场所提供高压氧舱设备，结合设备控制与使用管理需求。',
    ),

    category: t(
      '動物醫療與專業照護',
      '动物医疗与专业护理',
    ),

    href: PET_HOME_OXY
      ? '/products/oxy-series/pet#professional-oxygen'
      : '/products/oxy-series/pet',
  },

  ...(PET_HOME_OXY
    ? [
        {
          number: '02',
          title: PET_HOME_OXY.name,
          en: PET_HOME_OXY.en,
          image: PET_HOME_OXY.images[0].src,
          desc: PET_HOME_OXY.description,
          category: '家庭宠物照护',
          href: PET_HOME_OXY.href,
        },
      ]
    : []),

  {
    number: PET_HOME_OXY ? '03' : '02',

    title: t(
      '人用微壓氧艙',
      '人用微压氧舱',
    ),

    en: 'Mild Hyperbaric Oxygen Chamber',

    image: HUMAN_SOFT_IMAGES.cover,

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

export const HOME_STRENGTHS = IS_CHINA
  ? [
      {
        number: '01',

        icon: 'products' as const,

        title: '技术研发与产品创新',

        en: 'Technology & Innovation',

        desc: '依托二十余年的 RFID 技术积累及行业经验，持续推进识别芯片、封装技术与产品应用的创新发展。',
      },
      {
        number: '02',

        icon: 'applications' as const,

        title: '精密制造与质量管理',

        en: 'Manufacturing & Quality',

        desc: '结合集团自动化装备研发资源、精密封装工艺及质量管理体系，持续提升产品一致性与可靠性。',
      },
      {
        number: '03',

        icon: 'support' as const,

        title: '多领域产业应用',

        en: 'Industry Solutions',

        desc: '面向半导体晶圆管理、动物身份识别及汽车电子等领域提供产品与技术支持，并持续拓展专业设备的应用。',
      },
    ]
  : [
      {
        number: '01',

        icon: 'products' as const,

        title: '多元產品配置',

        en: 'Product Solutions',

        desc: '整合 RFID 晶片、讀取設備及氧艙產品，依不同應用需求提供合適的設備選擇。',
      },
      {
        number: '02',

        icon: 'applications' as const,

        title: '實際場域應用',

        en: 'Industry Applications',

        desc: '結合動物識別、動物照護與健康管理需求，持續推動產品在不同場域的應用。',
      },
      {
        number: '03',

        icon: 'support' as const,

        title: '技術與售後支援',

        en: 'Technical Support',

        desc: '提供產品資訊、操作指引及相關技術協助，支援客戶導入與後續使用。',
      },
    ];