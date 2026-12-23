import { IS_CHINA, COMPANY_NAME } from '@/config/site';

import {
  COMPANY_CONTENT,
  COMPANY_PHONE_HREF,
} from '@/data/regional/company';

const t = (tw: string, cn: string): string =>
  IS_CHINA ? cn : tw;

// ==================================================
// CUSTOMER SERVICE CONTENT
// ==================================================

export const CUSTOMER_SERVICE_CONTENT = {
  metadata: {
    title: t(
      '客戶服務｜BDB International 寶的寶',
      `客户服务｜${COMPANY_NAME}`,
    ),

    description: t(
      '寶的寶 BDB International 客戶服務中心，提供產品常見問題、設備使用注意事項、品質認證與檢測資訊、技術諮詢及售後服務。',
      `${COMPANY_NAME}客户服务中心，提供 RFID 芯片、读取设备及氧舱产品的常见问题、设备使用注意事项与相关技术信息。`,
    ),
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
      '客戶服務',
      '客户服务',
    ),
  },

  // 中國版正式客服資料確認後再開放
  contact: IS_CHINA
    ? null
    : {
        phone: COMPANY_CONTENT.phone,

        phoneHref: COMPANY_PHONE_HREF,

        businessHours: COMPANY_CONTENT.businessHours,

        businessHoursNote: COMPANY_CONTENT.businessHoursNote,

        href: COMPANY_CONTENT.contactHref,

        external: COMPANY_CONTENT.contactExternal,
      },

  // ==================================================
  // HERO
  // ==================================================

  hero: {
    eyebrow: 'Customer Service & Support',

    title: t(
      '客戶服務',
      '客户服务',
    ),

    subtitle: t(
      '專業支援，伴隨每一次產品使用。',
      '专业支持，伴随每一次产品使用。',
    ),

    description: t(
      '從 RFID 晶片識別、讀取設備到氧艙產品，寶的寶提供產品諮詢、操作指引、使用注意事項及售後服務，協助您了解產品資訊與相關應用。',
      '从 RFID 芯片识别、读取设备到氧舱产品，硕电提供产品信息、操作指南及相关技术资料，协助您了解产品规格与实际应用。',
    ),

    faqButton: t(
      '查詢常見問題',
      '查询常见问题',
    ),

    contactButton: t(
      '聯絡客服',
      '联系客服',
    ),
  },

  // ==================================================
  // SUPPORT CARD
  // ==================================================

  support: {
    eyebrow: t(
      'BDB Support',
      'Customer Support',
    ),

    title: t(
      '需要專人協助？',
      '客户服务信息',
    ),

    description: t(
      '如有產品規格、操作方式、設備維護或商業合作相關問題，歡迎與我們聯繫。',
      '中国地区客户服务联系方式正在完善，在线咨询表单暂未开放。',
    ),

    phoneLabel: t(
      '服務電話',
      '服务电话',
    ),

    hoursLabel: t(
      '服務時間',
      '服务时间',
    ),

    contactLabel: t(
      'LINE 線上諮詢',
      '在线咨询',
    ),
  },

  // ==================================================
  // SUPPORT NAVIGATION
  // ==================================================

  navigation: {
    eyebrow: 'Support Center',

    title: t(
      '我們可以如何協助您？',
      '我们可以如何协助您？',
    ),

    description: t(
      '依照您的需求，快速查詢相關產品資訊與服務內容。',
      '根据您的需求，快速查询相关产品信息与服务内容。',
    ),

    viewButton: t(
      '查看資訊',
      '查看信息',
    ),
  },

  // ==================================================
  // FAQ
  // ==================================================

  faq: {
    eyebrow: 'Frequently Asked Questions',

    title: t(
      '常見問題',
      '常见问题',
    ),

    description: t(
      '依產品類型查詢設備資訊、操作方式及售後服務。',
      '根据产品类型查询设备信息、操作方式及售后服务。',
    ),

    notice: t(
      '涉及個人或寵物健康狀況及氧艙使用適用性，請由醫師或獸醫師進行專業評估。',
      '涉及个人或宠物健康状况及氧舱使用适用性，请由医生或兽医师进行专业评估。',
    ),
  },

  // ==================================================
  // SUPPORT CTA
  // ==================================================

  cta: {
    eyebrow: "We're Here to Help",

    title: t(
      '尚未找到您需要的資訊？',
      '尚未找到您需要的信息？',
    ),

    description: t(
      '歡迎透過官方 LINE 或下方聯絡表單，讓我們進一步了解您的需求並提供相關協助。',
      '中国地区的客户服务渠道正在完善。',
    ),

    contactButton: t(
      '聯絡客服團隊',
      '联系客服团队',
    ),
  },

  // ==================================================
  // CONTACT AVAILABILITY
  // ==================================================

  contactNotice: {
    title: t(
      '聯絡我們',
      '联系我们',
    ),

    description: t(
      '客服聯絡資訊。',
      '中国地区客服联系方式正在完善，在线表单暂未开放。',
    ),
  },
};

// ==================================================
// SUPPORT LINKS
// ==================================================

export const CUSTOMER_SERVICE_LINKS = [
  {
    number: '01',

    icon: 'faq' as const,

    title: t(
      '常見問題',
      '常见问题',
    ),

    en: 'Frequently Asked Questions',

    desc: t(
      '了解產品資訊、設備操作與常見使用問題。',
      '了解产品信息、设备操作与常见使用问题。',
    ),

    href: '#faq',

    enabled: true,
  },
  {
    number: '02',

    icon: 'safety' as const,

    title: t(
      '使用注意事項',
      '使用注意事项',
    ),

    en: 'Safety & Precautions',

    desc: t(
      '了解氧艙使用限制、安全規範及相關注意事項。',
      '了解氧舱使用限制、安全规范及相关注意事项。',
    ),

    href: '#precautions',

    enabled: true,
  },
  {
    number: '03',

    icon: 'certificates' as const,

    title: t(
      '品質認證與檢測',
      '质量认证与检测',
    ),

    en: 'Quality & Certification',

    desc: t(
      '查閱相關產品認證文件與品質檢測資訊。',
      '查阅相关产品认证文件与质量检测信息。',
    ),

    href: '#certifications',

    enabled: !IS_CHINA,
  },
  {
    number: '04',

    icon: 'contact' as const,

    title: t(
      '聯絡與技術支援',
      '联系与技术支持',
    ),

    en: 'Contact & Support',

    desc: t(
      '產品諮詢、設備操作及售後服務協助。',
      '产品咨询、设备操作及售后服务协助。',
    ),

    href: '#contact',

    enabled: !IS_CHINA,
  },
].filter((item) => item.enabled);