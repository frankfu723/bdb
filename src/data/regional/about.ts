import { IS_CHINA, COMPANY_NAME } from '@/config/site';
import { COMPANY_CONTENT } from '@/data/regional/company';

const t = (tw: string, cn: string): string =>
  IS_CHINA ? cn : tw;

// ==================================================
// ABOUT IMAGES
// ==================================================

export const ABOUT_IMAGES = IS_CHINA
  ? {
      hero: '/images/cn/about/factory-exterior.webp',

      partnership: '/images/cn/about/precision-manufacturing.webp',

      technology: '/images/cn/about/precision-technology.png',

      vision: '/images/cn/about/factory-overview.jpg',

      productImageMode: false,

      heroCover: true,
    }
  : {
      hero: '/images/about/seed.png',

      partnership: '/images/about/cooperation.png',

      technology: '/images/about/research.png',

      vision: '/images/about/skyline.png',

      productImageMode: false,

      heroCover: false,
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

      `${COMPANY_NAME}成立于2005年，专注于 RFID 技术研发、产品制造及行业应用，业务涵盖半导体晶圆管理、动物身份识别、畜牧管理及汽车电子等领域。`,
    ),
  },

  brand: {
    name: t(
      'BDB International',
      'SOARTECH',
    ),

    established: IS_CHINA
      ? 'Established in 2005'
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
      'About Soartech',
    ),

    title: t(
      '關於寶的寶',
      '关于硕电',
    ),

    subtitlePrimary: t(
      '以科技為基礎，',
      '深耕射频识别技术，',
    ),

    subtitleSecondary: t(
      '以專業服務連結更多可能。',
      '赋能产业智能化发展。',
    ),

    paragraphs: IS_CHINA
      ? [
          '上海硕电电子科技有限公司成立于2005年，隶属于上海睿通机器人自动化股份有限公司，是一家专注于射频识别（RFID）技术研发、产品制造及行业应用的科技企业。',

          '依托二十余年的技术积累及集团自动化制造资源，硕电具备芯片设计协作、封装测试、产品检测及生产制造能力。业务覆盖半导体晶圆管理、宠物身份识别、畜牧管理及汽车电子等领域，为客户提供可靠的产品与技术解决方案。',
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
      '硕电企业厂房',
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

      '以 RFID 技术为核心，结合芯片技术、精密封装及行业应用，持续拓展半导体、动物识别与汽车电子领域。',
    ),

    learnMore: t(
      '了解產品',
      '了解产品',
    ),
  },

  // ==================================================
  // QUALITY & MANUFACTURING
  // ==================================================

  quality: {
    eyebrow: t(
      '02 / Quality & Partnership',
      '02 / Manufacturing & Quality',
    ),

    title: t(
      '嚴謹踏實，專業為本',
      '精密制造，品质为本',
    ),

    paragraphs: IS_CHINA
      ? [
          '依托集团自动化设备研发能力及自身 RFID 封装制造经验，硕电建立了涵盖晶圆测试、芯片封装、天线绕制、精密焊接、玻璃管封装及成品检测的生产流程。',

          '通过生产流程管理、自动化设备应用及质量检测，持续提升产品一致性、可靠性与生产效率，并以 ISO 9001 质量管理体系为基础，完善产品质量管理及制造流程。',
        ]
      : [
          '品質是建立長期合作關係的基礎。寶的寶重視產品規格、供應鏈管理及實際應用需求，並與原廠及合作夥伴保持密切的技術交流。',

          '從產品選擇、設備導入到後續維護，我們致力於建立清楚且可靠的服務流程，協助客戶選擇適合自身需求的產品。',
        ],

    features: [
      t(
        '產品品質管理',
        '自动化生产制造',
      ),

      t(
        '原廠技術合作',
        '精密封装与测试',
      ),

      t(
        '專業應用諮詢',
        '产品质量检测',
      ),

      t(
        '在地服務支援',
        'ISO 9001 质量管理',
      ),
    ],

    imageAlt: t(
      '企業合作與品質管理',
      '硕电自动化生产线',
    ),
  },

  // ==================================================
  // TECHNOLOGY & DEVELOPMENT
  // ==================================================

  technology: {
    eyebrow: '03 / Technology & Development',

    title: t(
      '持續創新，拓展科技應用',
      '二十余年积累，持续技术创新',
    ),

    paragraphs: IS_CHINA
      ? [
          '自2005年成立以来，硕电持续深耕 RFID 技术领域。依托母公司上海睿通在智能装备与自动化制造领域的技术积累，不断完善芯片技术、封装工艺及产品制造能力。上海睿通成立于2011年，并于2017年在新三板挂牌。',

          '在半导体领域，硕电开发了适用于晶圆载具识别的 MPT17 多页 RFID 电子标签及 ST-700 系列读写设备，支持晶圆信息读取、自动化搬运及生产过程追溯等应用。',

          '在动物识别及汽车电子领域，硕电持续推动 RFID 与相关芯片技术的应用，并围绕行业需求开展产品开发、技术创新与生产工艺优化。',
        ]
      : [
          '隨著 RFID 識別、感測技術與智慧設備不斷發展，寶的寶持續關注新興技術及不同產業的應用需求，推動產品與服務的多元發展。',

          '從動物身分識別、溫度資訊讀取，到專業氧艙與設備管理，我們透過技術合作與資源整合，探索更多具實際應用價值的產品。',

          '以長期發展為目標，持續提升產品配置、服務能力與合作價值。',
        ],

    tags: IS_CHINA
      ? [
          'RFID Technology',
          'Semiconductor Solutions',
          'Precision Packaging',
          'Automation',
        ]
      : [
          'RFID Technology',
          'Temperature Sensing',
          'Oxygen Systems',
          'Device Management',
        ],

    imageAlt: t(
      '科技發展與產品技術應用',
      '硕电精密制造与封装设备',
    ),
  },

  // ==================================================
  // COMPANY ADVANTAGES
  // ==================================================

  advantages: {
    eyebrow: t(
      '04 / Why BDB',
      '04 / Why Soartech',
    ),

    title: t(
      '寶的寶的核心優勢',
      '硕电的核心优势',
    ),

    description: t(
      '從產品品質、專業諮詢到售後服務，以務實的態度建立長期且可靠的合作關係。',

      '以长期技术积累为基础，整合产品研发、精密制造、质量管理及行业应用能力，为客户创造持续的合作价值。',
    ),
  },

  // ==================================================
  // CORPORATE VISION
  // ==================================================

  vision: {
    eyebrow: '05 / Our Vision',

    titlePrimary: t(
      '以科技連結產業，',
      '以技术驱动创新，',
    ),

    titleSecondary: t(
      '以專業創造長期價值。',
      '以制造创造长期价值。',
    ),

    description: t(
      '我們相信，真正具有價值的科技，來自對實際需求的理解，以及對產品品質與服務的堅持。寶的寶將持續拓展識別科技與專業設備的應用，與客戶及合作夥伴共同成長。',

      '硕电坚持以技术创新、产品质量与制造能力为发展基础，持续拓展 RFID 技术在不同产业中的应用，推动智能识别与自动化管理的发展，与国内外客户及合作伙伴共同创造长期价值。',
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

export const ABOUT_BUSINESS_FOCUS = IS_CHINA
  ? [
      {
        number: '01',

        title: '半导体 RFID',

        en: 'Semiconductor RFID',

        desc: '面向晶圆制造、晶圆载具管理及自动化搬运场景，提供多页 RFID 电子标签及读写设备，支持信息识别、数据传输与生产过程追溯。',

        href: '/products/chip-series/semiconductor',
      },
      {
        number: '02',

        title: '动物识别与感测',

        en: 'Animal Identification',

        desc: '通过 RFID 动物识别芯片、温感芯片及配套读取设备，支持宠物身份识别、温度信息读取及畜牧智能管理等应用。',

        href: '/products/chip-series/pet',
      },
      {
        number: '03',

        title: '汽车电子芯片',

        en: 'Automotive Electronics',

        desc: '围绕汽车电子领域，提供与车辆身份识别、电子防盗及智能钥匙相关的芯片产品，满足不同应用场景的识别需求。',

        href: '/products/chip-series/auto',
      },
    ]
  : [
      {
        number: '01',

        title: 'RFID 識別技術',

        en: 'RFID Technology',

        desc: '涵蓋動物身分識別、溫度感測及相關晶片讀取設備。',

        href: '/products/chip-series/pet',
      },
      {
        number: '02',

        title: '動物專業照護',

        en: 'Veterinary Solutions',

        desc: '提供寵物高壓氧艙設備，支援動物醫療及專業照護場域。',

        href: '/products/oxy-series/pet',
      },
      {
        number: '03',

        title: '人體健康管理',

        en: 'Human Wellness',

        desc: '提供人用微壓氧艙設備，滿足健康管理及多元場域需求。',

        href: '/products/oxy-series/human/soft',
      },
    ];

// ==================================================
// COMPANY ADVANTAGES
// ==================================================

export const ABOUT_ADVANTAGES = IS_CHINA
  ? [
      {
        number: '01',

        icon: 'quality' as const,

        title: '技术积累',

        en: 'Technical Expertise',

        desc: '自2005年成立以来，持续深耕 RFID 技术领域，积累芯片产品、封装制造及行业应用经验。',
      },
      {
        number: '02',

        icon: 'consultation' as const,

        title: '研发与技术创新',

        en: 'Research & Development',

        desc: '结合芯片设计资源、封装技术及知识产权积累，持续推进产品开发、技术创新及工艺优化。',
      },
      {
        number: '03',

        icon: 'support' as const,

        title: '自动化制造',

        en: 'Automated Manufacturing',

        desc: '依托集团自动化装备研发能力，推动生产设备、制造工艺与质量管理的有效结合。',
      },
      {
        number: '04',

        icon: 'compliance' as const,

        title: '质量认证与管理',

        en: 'Quality & Compliance',

        desc: '以 ISO 9001 质量管理体系为基础，重视生产过程控制、产品检测与相关标准符合性。',
      },
      {
        number: '05',

        icon: 'service' as const,

        title: '产业应用经验',

        en: 'Industry Applications',

        desc: '围绕半导体晶圆管理、动物身份识别及汽车电子等领域，积累产品应用及客户技术支持经验。',
      },
      {
        number: '06',

        icon: 'innovation' as const,

        title: '持续创新',

        en: 'Continuous Innovation',

        desc: '持续关注 RFID、传感技术及智能制造领域的发展，拓展识别技术在不同行业中的应用价值。',
      },
    ]
  : [
      {
        number: '01',

        icon: 'quality' as const,

        title: '嚴謹把關',

        en: 'Quality Management',

        desc: '重視產品選擇、規格確認與品質管理，從供應端到產品交付，建立一致的品質要求。',
      },
      {
        number: '02',

        icon: 'consultation' as const,

        title: '專業諮詢',

        en: 'Professional Consultation',

        desc: '依據客戶的產業特性與實際使用需求，提供產品資訊、設備選擇及相關技術諮詢。',
      },
      {
        number: '03',

        icon: 'support' as const,

        title: '在地支援',

        en: 'Local Support',

        desc: '透過在地服務團隊與原廠技術資源，協助客戶處理設備導入、操作及使用問題。',
      },
      {
        number: '04',

        icon: 'compliance' as const,

        title: '品質與規範',

        en: 'Quality & Compliance',

        desc: '重視產品品質、安全性與適用規範，依不同產品類型提供相關規格與認證資訊。',
      },
      {
        number: '05',

        icon: 'service' as const,

        title: '售後服務',

        en: 'After-Sales Service',

        desc: '從產品交付、操作指引到後續維護，持續提供客戶所需的服務與技術協助。',
      },
      {
        number: '06',

        icon: 'innovation' as const,

        title: '持續創新',

        en: 'Continuous Innovation',

        desc: '持續關注 RFID 識別、感測技術及氧艙設備的發展，拓展產品應用與合作機會。',
      },
    ];

// ==================================================
// CERTIFICATES
// ==================================================

export const ABOUT_CERTIFICATES: {
  src: string;
  alt: string;
}[] = IS_CHINA
  ? [
      // 待碩電正式認證文件圖片提供後加入。
      // 例如：
      //
      // {
      //   src: '/images/cn/certs/iso9001.jpg',
      //   alt: 'ISO 9001 质量管理体系认证',
      // },
      // {
      //   src: '/images/cn/certs/high-tech.jpg',
      //   alt: '高新技术企业证书',
      // },
    ]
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