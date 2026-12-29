
import { RESOURCE_AVAILABILITY } from '@/data/regional/resources';

import { IS_CHINA, COMPANY_NAME } from '@/config/site';

import { COMPANY_CONTENT } from '@/data/regional/company';

import { PET_CHIP_IMAGES } from '@/data/regional/products/pet-chip';
import { LIVESTOCK_EAR_TAG } from '@/data/regional/products/livestock';

import { HUMAN_SOFT_IMAGES } from '@/data/regional/products/human-soft';
import { PET_HOME_OXY } from '@/data/regional/products/pet-home-oxy';
import { PET_OXY_PRODUCT_IMAGES } from '@/data/regional/products/pet-oxy';

// ==================================================
// REGIONAL HELPER
// ==================================================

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
  // ==================================================
  // SEO METADATA
  // ==================================================

  metadata: {
    title: t(
      'BDB International 寶的寶｜寵物晶片與氧艙設備',
      COMPANY_NAME,
    ),

    description: t(
      `寶的寶 BDB International 提供 RFID 寵物晶片、溫感晶片注射器、手持式讀卡機、寵物高壓氧艙、家用寵物氧艙及人用微壓氧艙，並提供產品諮詢、設備導入與在地技術支援。`,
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
      '專業照護設備',
      '专业氧舱设备',
    ),

    description: t(
      '專注 RFID 寵物晶片、溫度感測與專業氧艙設備，為動物照護及健康管理場域提供可靠的產品與在地技術支援。',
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
          : 'ANIMAL IDENTIFICATION',

        zh: t(
          '動物身分識別',
          '射频识别技术',
        ),
      },
      {
        en: IS_CHINA
          ? 'ANIMAL IDENTIFICATION'
          : 'TEMPERATURE SENSING',

        zh: t(
          '晶片溫度感測',
          '宠物与畜牧业识别',
        ),
      },
      {
        en: 'OXYGEN SYSTEMS',

        zh: t(
          '專業氧艙設備',
          '氧舱设备与健康管理',
        ),
      },
    ],
  },

  // ==================================================
  // RFID SECTION
  // ==================================================

  chipSection: {
    eyebrow: t(
      'RFID Identification',
      '01 / RFID Identification',
    ),

    title: t(
      '寵物晶片與讀取設備',
      '动物识别产品与读取设备',
    ),

    description: t(
      '從動物身分識別到晶片溫度感測，提供一般晶片、溫感晶片與相容讀取設備，滿足不同寵物識別與照護需求。',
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

    imageUnavailable: t(
      '產品圖片待更新',
      '产品图片待更新',
    ),
  },

  // ==================================================
  // OXYGEN SECTION
  // ==================================================

  oxySection: {
    eyebrow: t(
      'Oxygen Systems',
      '02 / Oxygen Systems',
    ),

    title: t(
      '專業氧艙設備',
      '专业氧舱设备',
    ),

    description: t(
      '針對動物專業照護與人體健康管理需求，提供不同場域適用的氧艙設備，兼顧設備操作、使用體驗與後續技術支援。',
      '针对动物护理与人体健康管理需求，提供专业氧舱设备与不同应用场景的产品选择。',
    ),

    learnMore: t(
      '了解設備與規格',
      '探索产品与设备规格',
    ),
  },

  // ==================================================
  // ABOUT SECTION
  // ==================================================

  aboutSection: {
    eyebrow: t(
      'Why BDB',
      '03 / Why Soartech',
    ),

    title: t(
      '專業產品，可靠合作',
      '技术积累，精密制造',
    ),

    description: t(
      '從產品選擇、設備導入到售後服務，寶的寶重視每個應用場域的實際需求，致力成為值得長期信賴的合作夥伴。',
      '自2005年成立以来，硕电持续深耕 RFID 技术领域，依托二十余年的行业经验及集团自动化制造能力，推动产品研发、精密封装及行业应用的发展。',
    ),

    learnMore: t(
      '認識寶的寶',
      '了解硕电',
    ),
  },

  // ==================================================
  // RESOURCE AVAILABILITY
  // ==================================================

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
      '提供 1.4 × 10 mm 與 2.12 × 12 mm 兩種晶片規格，適用於犬貓身分識別、寵物登記及個體管理。',
      '通过 RFID 技术建立动物专属识别信息，适用于宠物登记与个体管理。',
    ),

    label: t(
      '動物身分識別',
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
      '整合 RFID 身分識別與溫度感測功能，搭配相容讀卡機，可讀取晶片識別碼及晶片所在位置的溫度資訊。',
      '整合身份识别与温度传感功能，搭配兼容读卡设备获取芯片温度信息。',
    ),

    label: t(
      '身分識別＋溫度感測',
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
      '提供識別碼與溫度雙功能讀取，以及單獨溫度讀取兩種機型，支援 USB 充電與資料傳輸。',
      '提供识别码与温度读取、单独温度读取两种功能规格，支持 USB 充电及数据传输。',
    ),

    label: t(
      '晶片識別與資料讀取',
      '识别与数据读取',
    ),
  },

  // LIVESTOCK RFID — CHINA ONLY

  ...(IS_CHINA && LIVESTOCK_EAR_TAG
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
      '專為動物醫院及專業照護機構設計，整合壓力控制、氧氣供應與艙內環境管理等設備功能。',
      '为动物医疗与专业护理场所提供高压氧舱设备，结合设备控制与使用管理需求。',
    ),

    category: t(
      '動物醫院與專業照護',
      '动物医疗与专业护理',
    ),

    href: IS_CHINA && PET_HOME_OXY
      ? '/products/oxy-series/pet#professional-oxygen'
      : '/products/oxy-series/pet',
  },

  // ==================================================
  // HOME PET OXYGEN CHAMBER
  // ==================================================

  ...(PET_HOME_OXY
    ? [
        {
          number: '02',

          title: PET_HOME_OXY.name,

          en: PET_HOME_OXY.en,

          image: PET_HOME_OXY.images[0].src,

          desc: IS_CHINA
            ? PET_HOME_OXY.description
            : '採用常壓艙體，整合分子篩製氧、雙路霧化與石墨烯遠紅外功能，提供居家寵物照護設備選擇。',

          category: t(
            '居家寵物照護',
            '家庭宠物照护',
          ),

          href: PET_HOME_OXY.href,
        },
      ]
    : []),

  // ==================================================
  // HUMAN MILD OXYGEN CHAMBER
  // ==================================================

  {
    number: PET_HOME_OXY ? '03' : '02',

    title: t(
      '人用微壓氧艙',
      '人用微压氧舱',
    ),

    en: 'Mild Hyperbaric Oxygen Chamber',

    image: HUMAN_SOFT_IMAGES.cover,

    desc: t(
      '結合溫和加壓、智慧設備控制與舒適空間設計，適用於健身中心、健康管理及休憩放鬆場域。',
      '以温和加压、舒适体验及便捷操作为核心，适用于健康管理与多元服务空间。',
    ),

    category: t(
      '健康管理與運動放鬆',
      '健康管理与运动恢复',
    ),

    href: '/products/oxy-series/human/soft',
  },
];

// ==================================================
// TECHNICAL SUMMARY
// ==================================================

export const TECHNICAL_SUMMARY = IS_CHINA
  ? [
      {
        label: '识别技术',

        value: 'RFID',

        en: 'Identification Technology',
      },
      {
        label: '芯片类型',

        value: '普通识别／温度传感',

        en: 'Microchip Options',
      },
      {
        label: '注射器标准包装',

        value: '20 支／盒',

        en: 'Standard Packaging',
      },
    ]
  : [
      {
        label: '一般晶片規格',

        value: '1.4 × 10 mm／2.12 × 12 mm',

        en: 'Standard Microchip',
      },
      {
        label: '溫感晶片規格',

        value: '1.4 × 10 mm',

        en: 'Temperature Sensing Microchip',
      },
      {
        label: '注射器標準包裝',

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

        title: '專業產品與設備',

        en: 'Professional Products',

        desc: '提供 RFID 寵物晶片、讀取設備及氧艙產品，依不同需求提供合適的產品規格與設備選擇。',
      },
      {
        number: '02',

        icon: 'applications' as const,

        title: '多元場域應用',

        en: 'Application Solutions',

        desc: '以動物醫院、健康管理機構及健身中心等場域需求為出發點，提供產品諮詢與設備導入支援。',
      },
      {
        number: '03',

        icon: 'support' as const,

        title: '在地技術與售後服務',

        en: 'Local Technical Support',

        desc: '提供設備安裝、操作教育訓練、技術諮詢及售後服務，協助合作夥伴持續管理與使用設備。',
      },
    ];
