import { IS_CHINA, COMPANY_NAME } from '@/config/site';

type SocialLink = {
  name: string;
  href: string;
  icon: string;
};

type CompanyContent = {
  brandShort: string;
  brandSubtitle: string;
  copyrightName: string;
  logo: string;
  phone: string;
  email: string;
  addressLines: string[];
  mapHref: string;
  businessHours: string;
  businessHoursNote: string;
  contactHref: string;
  contactExternal: boolean;
  socialLinks: SocialLink[];
  icpNumber: string;
};

// ==================================================
// TAIWAN
// ==================================================

const TW_COMPANY: CompanyContent = {
  brandShort: 'BDB',

  brandSubtitle: 'BDB International',

  copyrightName: 'BDB International Co., Ltd.',

  logo: '/images/logo_removebg.png',

  phone: '03-2871723',

  email: 'frank.fu@bdb.com.tw',

  addressLines: [
    '桃園市中壢區',
    '青商路59號2樓',
  ],

  mapHref:
    'https://www.google.com/maps/search/?api=1&query=' +
    encodeURIComponent('桃園市中壢區青商路59號2樓'),

  businessHours: '週一至週五 09:00–17:00',

  businessHoursNote: '例假日休息',

  contactHref: 'https://lin.ee/99Ad6LH',

  contactExternal: true,

  socialLinks: [
    {
      name: 'Facebook',
      href: 'https://www.facebook.com/profile.php?id=61574549074092',
      icon: '/images/icons/facebook.png',
    },
    {
      name: 'Instagram',
      href: 'https://www.instagram.com/baodebaotw',
      icon: '/images/icons/instagram.png',
    },
    {
      name: 'LINE',
      href: 'https://lin.ee/99Ad6LH',
      icon: '/images/icons/line.png',
    },
  ],

  icpNumber: '',
};

// ==================================================
// CHINA
// ==================================================

const CN_COMPANY: CompanyContent = {
  brandShort: '硕电',

  brandSubtitle: 'Soartech',

  copyrightName: COMPANY_NAME,

  logo: '/images/cn/soartech-logo-green.png',

  phone: '021-67626784',

  email: 'lisa@soartechco.com',

  addressLines: [
    '上海市青浦区练塘工业园区',
    '蒸夏路361号',
  ],

  mapHref: '',

  businessHours: '',

  businessHoursNote: '',

  contactHref: '/#contact',

  contactExternal: false,

  socialLinks: [],

  icpNumber: '',
};

// ==================================================
// ACTIVE COMPANY CONFIGURATION
// ==================================================

export const COMPANY_CONTENT = {
  ...(IS_CHINA ? CN_COMPANY : TW_COMPANY),

  name: COMPANY_NAME,
};

// ==================================================
// PHONE LINK
// ==================================================

export const COMPANY_PHONE_HREF =
  COMPANY_CONTENT.phone
    ? `tel:${COMPANY_CONTENT.phone.replace(/[-\s]/g, '')}`
    : '';