import { IS_CHINA, COMPANY_NAME } from '@/config/site';
import { COMPANY_CONTENT } from '@/data/regional/company';

const t = (tw: string, cn: string): string =>
  IS_CHINA ? cn : tw;

// ==================================================
// ABOUT IMAGES
// ==================================================

export const ABOUT_IMAGES = IS_CHINA
  ? {
      // 中國版暫時使用現有 RFID 產品圖片
      hero: '/images/products/pet/standard.png',

      partnership: '/images/products/pet/reader.png',

      technology: '/images/products/pet/temperature.png',

      vision: null,

      productImageMode: true,
    }
  : {
      hero: '/images/about/seed.png',

      partnership: '/images/about/cooperation.png',

      technology: '/images/about/research.png',

      vision: '/images/about/skyline.png',

      productImageMode: false,
    };

// ==================================================
// PAGE CONTENT
// ==================================================

export const ABOUT_CONTENT = {
  metadata: {
    title: t(
      '關於寶的寶｜BDB International',
      `关于硕电｜${COMPANY_NAME}`,
    ),

    description: t(
      '寶的寶 BDB International 專注於 RFID 識別技術與專業氧艙設備，提供寵物晶片、溫感晶片、讀取設備及氧艙產品，結合品質管理、產業應用與在地技術服務。',
      `${COMPANY_NAME}专注于 RFID 识别技术与专业氧舱设备，提供宠物芯片、温感芯片、读取设备及氧舱产品，致力于产品技术与行业应用的结合。`,
    ),
  },

  brand: {
    name: t(
      'BDB International',
      COMPANY_NAME,
    ),

    established: IS_CHINA
      ? null
      : 'Established in 2025',
  },

  breadcrumb: {
    ariaLabel: t(
      '目前頁面位置',
      '当前位置',
    ),

    home: t(
      '首頁',
      '首页',
    ),

    current: t(
      '關於寶的寶',
      '关于硕电',
    ),
  },

  // 中國版聯絡方式確認後再開放 CTA
  contact: IS_CHINA
    ? null
    : {
        href: COMPANY_CONTENT.contactHref,
        external: COMPANY_CONTENT.contactExternal,
      },

  // ==================================================
  // HERO
  // ==================================================

  hero: {
    eyebrow: t(
      'About BDB International',
      'About Us',
    ),

    title: t(
      '關於寶的寶',
      '关于硕电',
    ),

    subtitlePrimary: t(
      '以科技為基礎，',
      '以科技为基础，',
    ),

    subtitleSecondary: t(
      '以專業服務連結更多可能。',
      '以专业技术连接更多可能。',
    ),

    paragraphs: IS_CHINA
      ? [
          `${COMPANY_NAME}专注于 RFID 识别技术与专业设备的产品应用，业务涵盖动物身份识别芯片、温度感知芯片、RFID 读取设备及氧舱产品。`,

          '我们以产品技术与实际应用需求为出发点，致力于推动动物识别、信息读取及专业设备在不同场景中的应用，为客户及合作伙伴提供合适的产品与技术支持。',
        ]
      : [
          '寶的寶有限公司（BDB International）成立於 2025 年，專注於 RFID 識別技術與專業氧艙設備，提供動物識別、感測技術及健康管理相關產品。',

          '我們結合供應鏈資源、產品技術與在地服務，持續拓展不同產業的應用，為客戶與合作夥伴提供合適的產品及技術支援。',
        ],

    exploreButton: t(
      '探索我們的業務',
      '探索我们的业务',
    ),

    contactButton: t(
      '合作諮詢',
      '合作咨询',
    ),

    imageAlt: t(
      '寶的寶企業發展與品牌理念',
      '硕电 RFID 宠物识别产品',
    ),
  },

  // ==================================================
  // BUSINESS FOCUS
  // ==================================================

  business: {
    eyebrow: '01 / Our Business',

    title: t(
      '我們的核心業務',
      '我们的核心业务',
    ),

    description: t(
      '以識別科技與氧艙設備為核心，連結不同產業的產品需求與專業應用。',
      '以 RFID 识别技术与氧舱设备为核心，连接不同行业的产品需求与专业应用。',
    ),

    learnMore: t(
      '了解產品',
      '了解产品',
    ),
  },

  // ==================================================
  // QUALITY & PARTNERSHIP
  // ==================================================

  quality: {
    eyebrow: '02 / Quality & Partnership',

    title: t(
      '嚴謹踏實，專業為本',
      '严谨务实，专业为本',
    ),

    paragraphs: IS_CHINA
      ? [
          '品质是建立长期合作关系的基础。硕电重视产品规格、品质管理与实际应用需求，致力于推动产品技术与行业应用的有效结合。',

          '从产品选型、应用咨询到后续技术支持，我们以清晰的产品信息与专业服务为基础，协助客户选择适合自身需求的产品。',
        ]
      : [
          '品質是建立長期合作關係的基礎。寶的寶重視產品規格、供應鏈管理及實際應用需求，並與原廠及合作夥伴保持密切的技術交流。',

          '從產品選擇、設備導入到後續維護，我們致力於建立清楚且可靠的服務流程，協助客戶選擇適合自身需求的產品。',
        ],

    features: [
      t(
        '產品品質管理',
        '产品质量管理',
      ),

      t(
        '原廠技術合作',
        '产品技术支持',
      ),

      t(
        '專業應用諮詢',
        '专业应用咨询',
      ),

      t(
        '在地服務支援',
        '客户服务支持',
      ),
    ],

    imageAlt: t(
      '企業合作與品質管理',
      'RFID 手持式读取设备',
    ),
  },

  // ==================================================
  // TECHNOLOGY & DEVELOPMENT
  // ==================================================

  technology: {
    eyebrow: '03 / Technology & Development',

    title: t(
      '持續創新，拓展科技應用',
      '持续创新，拓展科技应用',
    ),

    paragraphs: IS_CHINA
      ? [
          '随着 RFID 识别、温度传感与智能设备技术的发展，硕电持续关注产品技术与行业应用需求，探索识别技术在不同场景中的应用价值。',

          '从动物身份识别、温度信息读取，到专业氧舱与设备管理，我们致力于推动产品技术、实际需求与应用场景的结合。',

          '以长期发展为目标，持续完善产品配置、技术支持与客户服务。',
        ]
      : [
          '隨著 RFID 識別、感測技術與智慧設備不斷發展，寶的寶持續關注新興技術及不同產業的應用需求，推動產品與服務的多元發展。',

          '從動物身分識別、溫度資訊讀取，到專業氧艙與設備管理，我們透過技術合作與資源整合，探索更多具實際應用價值的產品。',

          '以長期發展為目標，持續提升產品配置、服務能力與合作價值。',
        ],

    tags: [
      'RFID Technology',
      'Temperature Sensing',
      'Oxygen Systems',
      'Device Management',
    ],

    imageAlt: t(
      '科技發展與產品技術應用',
      'RFID 温感芯片产品',
    ),
  },

  // ==================================================
  // COMPANY ADVANTAGES
  // ==================================================

  advantages: {
    eyebrow: t(
      '04 / Why BDB',
      '04 / Why Us',
    ),

    title: t(
      '寶的寶的核心優勢',
      '硕电的核心优势',
    ),

    description: t(
      '從產品品質、專業諮詢到售後服務，以務實的態度建立長期且可靠的合作關係。',
      '从产品质量、专业咨询到售后服务，以务实的态度建立长期且可靠的合作关系。',
    ),
  },

  // ==================================================
  // CORPORATE VISION
  // ==================================================

  vision: {
    eyebrow: '05 / Our Vision',

    titlePrimary: t(
      '以科技連結產業，',
      '以科技连接产业，',
    ),

    titleSecondary: t(
      '以專業創造長期價值。',
      '以专业创造长期价值。',
    ),

    description: t(
      '我們相信，真正具有價值的科技，來自對實際需求的理解，以及對產品品質與服務的堅持。寶的寶將持續拓展識別科技與專業設備的應用，與客戶及合作夥伴共同成長。',
      '我们相信，真正具有价值的科技，来自对实际需求的理解，以及对产品质量与服务的坚持。硕电将持续拓展 RFID 识别技术与专业设备的应用，与客户及合作伙伴共同成长。',
    ),

    contactButton: t(
      '洽詢合作機會',
      '咨询合作机会',
    ),
  },
};

// ==================================================
// BUSINESS FOCUS
// ==================================================

export const ABOUT_BUSINESS_FOCUS = [
  {
    number: '01',

    title: t(
      'RFID 識別技術',
      'RFID 识别技术',
    ),

    en: 'RFID Technology',

    desc: t(
      '涵蓋動物身分識別、溫度感測及相關晶片讀取設備。',
      '涵盖动物身份识别、温度传感及相关芯片读取设备。',
    ),

    href: '/products/chip-series/pet',
  },
  {
    number: '02',

    title: t(
      '動物專業照護',
      '动物专业护理',
    ),

    en: 'Veterinary Solutions',

    desc: t(
      '提供寵物高壓氧艙設備，支援動物醫療及專業照護場域。',
      '提供宠物高压氧舱设备，支持动物医疗及专业护理场所。',
    ),

    href: '/products/oxy-series/pet',
  },
  {
    number: '03',

    title: t(
      '人體健康管理',
      '人体健康管理',
    ),

    en: 'Human Wellness',

    desc: t(
      '提供人用微壓氧艙設備，滿足健康管理及多元場域需求。',
      '提供人用微压氧舱设备，满足健康管理及多元场景需求。',
    ),

    href: '/products/oxy-series/human/soft',
  },
];

// ==================================================
// COMPANY ADVANTAGES
// ==================================================

export const ABOUT_ADVANTAGES = [
  {
    number: '01',

    icon: 'quality' as const,

    title: t(
      '嚴謹把關',
      '严谨把关',
    ),

    en: 'Quality Management',

    desc: t(
      '重視產品選擇、規格確認與品質管理，從供應端到產品交付，建立一致的品質要求。',
      '重视产品选型、规格确认与质量管理，以一致的质量要求为产品交付目标。',
    ),
  },
  {
    number: '02',

    icon: 'consultation' as const,

    title: t(
      '專業諮詢',
      '专业咨询',
    ),

    en: 'Professional Consultation',

    desc: t(
      '依據客戶的產業特性與實際使用需求，提供產品資訊、設備選擇及相關技術諮詢。',
      '根据客户的行业特点与实际使用需求，提供产品信息、设备选型及相关技术咨询。',
    ),
  },
  {
    number: '03',

    icon: 'support' as const,

    title: t(
      '在地支援',
      '技术支持',
    ),

    en: t(
      'Local Support',
      'Technical Support',
    ),

    desc: t(
      '透過在地服務團隊與原廠技術資源，協助客戶處理設備導入、操作及使用問題。',
      '围绕产品导入、设备操作及应用需求，为客户提供相关技术支持与使用指导。',
    ),
  },
  {
    number: '04',

    icon: 'compliance' as const,

    title: t(
      '品質與規範',
      '质量与规范',
    ),

    en: 'Quality & Compliance',

    desc: t(
      '重視產品品質、安全性與適用規範，依不同產品類型提供相關規格與認證資訊。',
      '重视产品质量、安全性与适用规范，依据不同产品类型提供相关产品规格，并以实际适用的认证文件为准。',
    ),
  },
  {
    number: '05',

    icon: 'service' as const,

    title: t(
      '售後服務',
      '售后服务',
    ),

    en: 'After-Sales Service',

    desc: t(
      '從產品交付、操作指引到後續維護，持續提供客戶所需的服務與技術協助。',
      '从产品交付、操作指导到后续维护，致力于为客户提供所需的服务与技术协助。',
    ),
  },
  {
    number: '06',

    icon: 'innovation' as const,

    title: t(
      '持續創新',
      '持续创新',
    ),

    en: 'Continuous Innovation',

    desc: t(
      '持續關注 RFID 識別、感測技術及氧艙設備的發展，拓展產品應用與合作機會。',
      '持续关注 RFID 识别、传感技术及氧舱设备的发展，拓展产品应用与合作机会。',
    ),
  },
];

// ==================================================
// CERTIFICATES
// ==================================================

export const ABOUT_CERTIFICATES: {
  src: string;
  alt: string;
}[] = IS_CHINA
  ? []
  : [
      {
        src: '/images/certs/coc.jpg',
        alt: '產品認證文件 COC',
      },
      {
        src: '/images/certs/cqc.jpg',
        alt: '產品認證文件 CQC',
      },
      {
        src: '/images/certs/fda.png',
        alt: '產品相關 FDA 文件',
      },
    ];