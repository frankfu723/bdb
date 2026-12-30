import { IS_CHINA } from '@/config/site';
import { CN_RFID_ACCESSORIES_HREF } from '@/data/regional/products/cn-rfid-catalog';
import { LIVESTOCK_EAR_TAG } from '@/data/regional/products/livestock';
import { PET_HOME_OXY } from '@/data/regional/products/pet-home-oxy';
import { partnerRegions } from '@/data/partnerRegions';

import {
  COMPANY_CONTENT,
  COMPANY_PHONE_HREF,
} from '@/data/regional/company';

import {
  LOCATION_AVAILABILITY,
} from '@/data/regional/locations';

import {
  isResourceLinkEnabled,
} from '@/data/regional/resources';

// ==================================================
// REGIONAL HELPER
// ==================================================

const t = (tw: string, cn: string): string =>
  IS_CHINA ? cn : tw;

export type NavLink = {
  title: string;
  description: string;
  href: string;
};

// ==================================================
// HEADER BRAND
// ==================================================

export const HEADER_CONTENT = {
  logo: COMPANY_CONTENT.logo,

  logoAlt: `${COMPANY_CONTENT.name} Logo`,

  homeLabel: t('首頁', '首页'),

  menuLabel: t('切換選單', '切换菜单'),

  partnerRegions: LOCATION_AVAILABILITY.enabled
    ? partnerRegions
    : [],
};

// ==================================================
// CONTACT
// ==================================================

export const CONTACT_CONTENT = {
  phone: COMPANY_CONTENT.phone,

  href: COMPANY_CONTENT.contactHref,

  external: COMPANY_CONTENT.contactExternal,
};

// ==================================================
// TOP BAR
// ==================================================

export const TOP_BAR_CONTENT = {
  socialLinks: COMPANY_CONTENT.socialLinks,

  phone: COMPANY_CONTENT.phone,

  contactHref:
    COMPANY_PHONE_HREF || COMPANY_CONTENT.contactHref,

  contactLabel: t(
    '立即聯繫',
    '立即联系',
  ),

  phoneLabel: t(
    '撥打電話',
    '拨打电话',
  ),
};

// ==================================================
// PRODUCT LINKS
// ==================================================

export const CHIP_LINKS: NavLink[] = [
  {
    title: t(
      '寵物晶片',
      '宠物芯片',
    ),

    description: t(
      'RFID 識別、溫感晶片與讀卡機',
      'RFID 识别、温感芯片与读卡器',
    ),

    href: '/products/chip-series/pet',
  },
  ...(LIVESTOCK_EAR_TAG
    ? [
        {
          title: LIVESTOCK_EAR_TAG.title,
          description: 'RFID 电子耳标与牲畜身份识别',
          href: LIVESTOCK_EAR_TAG.href,
        },
      ]
    : []),
  {
    title: t(
      '汽車晶片',
      '汽车芯片',
    ),

    description: t(
      '汽車相關晶片產品',
      '汽车相关芯片产品',
    ),

    href: '/products/chip-series/auto',
  },
  ...(IS_CHINA
    ? [
        {
          title: '半导体晶圆管理',
          description: '晶圆 RFID 芯片、卡匣及读取设备',
          href: '/products/chip-series/semiconductor',
        },
        {
          title: '宠物玻璃管',
          description: '玻璃封装宠物 RFID 芯片',
          href: '/products/chip-series/pet/glass-tube',
        },
        {
          title: 'RFID 标签与配套组件',
          description: '读取设备、电子标签、注射器材及精密组件',
          href: CN_RFID_ACCESSORIES_HREF,
        },
      ]
    : []),
];

export const OXY_LINKS: NavLink[] = [
  {
    title: t(
      '寵物高壓氧艙',
      '宠物高压氧舱',
    ),

    description: t(
      '動物醫療與專業照護設備',
      '动物医疗与专业护理设备',
    ),

    href: IS_CHINA && PET_HOME_OXY
      ? '/products/oxy-series/pet#professional-oxygen'
      : '/products/oxy-series/pet',
  },

  ...(PET_HOME_OXY
    ? [
        {
          title: PET_HOME_OXY.name,
          description: t('常壓氧艙與居家寵物照護設備', '常压制氧与家庭宠物护理设备'),
          href: PET_HOME_OXY.href,
        },
      ]
    : []),

  {
    title: t(
      '人用微壓氧艙',
      '人用微压氧舱',
    ),

    description: t(
      '日常保養與健康管理設備',
      '日常保养与健康管理设备',
    ),

    href: '/products/oxy-series/human/soft',
  },
];

// ==================================================
// LOCATION LINKS
// ==================================================

export const LOCATION_LINKS: NavLink[] =
  LOCATION_AVAILABILITY.enabled
    ? [
        {
          title: t(
            '寵物高壓氧艙據點',
            '宠物高压氧舱服务网点',
          ),

          description: t(
            '動物醫療與專業照護場域',
            '动物医疗与专业护理场所',
          ),

          href: '/locations/pet',
        },
        {
          title: t(
            '人用微壓氧艙據點',
            '人用微压氧舱服务网点',
          ),

          description: t(
            '運動恢復與健康管理場域',
            '运动恢复与健康管理场所',
          ),

          href: '/locations/human',
        },
      ]
    : [];

// ==================================================
// RESOURCE LINKS
// ==================================================

export const RESOURCE_LINKS: NavLink[] = [
  {
    title: t(
      '醫學文獻',
      '医学文献',
    ),

    description: t(
      '相關研究與學術資料',
      '相关研究与学术资料',
    ),

    href: '/resources/papers',
  },
  {
    title: t(
      '新聞報導',
      '新闻报道',
    ),

    description: t(
      '品牌消息與產業資訊',
      '品牌动态与行业资讯',
    ),

    href: '/resources/news',
  },
  {
    title: t(
      '影音科普',
      '视频科普',
    ),

    description: t(
      '氧艙知識與科普短影片',
      '氧舱知识与科普短视频',
    ),

    href: '/resources/videos',
  },
].filter((item) => isResourceLinkEnabled(item.href));

// ==================================================
// NAVIGATION LABELS
// ==================================================

export const NAV_CONTENT = {
  ariaLabel: t(
    '主要網站導覽',
    '主要网站导航',
  ),

  home: t(
    '首頁',
    '首页',
  ),

  about: t(
    '關於寶的寶',
    '关于硕电',
  ),

  products: t(
    '產品介紹',
    '产品介绍',
  ),

  locations: t(
    '服務據點',
    '服务网点',
  ),

  resources: t(
    '相關資訊',
    '相关资讯',
  ),

  customerService: t(
    '客戶服務',
    '客户服务',
  ),

  contact: t(
    '聯絡我們',
    '联系我们',
  ),

  productEyebrow: t(
    'BDB Product Solutions',
    'Product Solutions',
  ),

  exploreProducts: t(
    '探索產品系列',
    '探索产品系列',
  ),

  chipSeries: t(
    '晶片系列',
    '芯片系列',
  ),

  oxySeries: t(
    '氧艙系列',
    '氧舱系列',
  ),

  productCooperation: t(
    '產品選擇與商業合作',
    '产品选型与商务合作',
  ),

  productInquiry: t(
    '洽詢產品資訊',
    '咨询产品信息',
  ),

  findLocations: t(
    '尋找服務據點',
    '查找服务网点',
  ),

  resourceHeading: t(
    '專業知識與資訊',
    '专业知识与资讯',
  ),

  // 統一由 locations.ts 控制
  showLocations: LOCATION_AVAILABILITY.enabled,

  contactHref: CONTACT_CONTENT.href,

  contactExternal: CONTACT_CONTENT.external,
};