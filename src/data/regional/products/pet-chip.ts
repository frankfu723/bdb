import { IS_CHINA, COMPANY_NAME } from '@/config/site';
import { COMPANY_CONTENT } from '@/data/regional/company';

const t = (tw: string, cn: string): string =>
  IS_CHINA ? cn : tw;

// ==================================================
// PRODUCT IMAGES
// ==================================================

export const PET_CHIP_IMAGES = {
  standard: [
    '/images/products/pet/standard.png',
    '/images/products/pet/standard_close.png',
    '/images/products/pet/package_back.png',
  ],

  temperature: [
    '/images/products/pet/temperature.png',
    '/images/products/pet/temperature_close.png',
    '/images/products/pet/package_back.png',
  ],

  reader: [
    '/images/products/pet/reader.png',
    '/images/products/pet/reader_package_front.png',
    '/images/products/pet/reader_package_back.png',
  ],

  packaging: '/images/products/pet/packaging.png',
};

// ==================================================
// GLASS TRANSPONDER — CHINA ONLY
// ==================================================

type GlassTubeProduct = {
  number: string;
  name: string;
  en: string;
  href: string;
  description: string;
  detailDescription: string | null;
  images: string[];
  specifications: {
    label: string;
    value: string | null;
  }[];
};

export const PET_GLASS_TUBE: GlassTubeProduct | null =
  IS_CHINA
    ? {
        number: '04',

        name: '宠物玻璃管',

        en: 'RFID Glass Transponder',

        href: '/products/chip-series/pet/glass-tube',

        description:
          '面向宠物身份识别应用的 RFID 玻璃管产品。产品图片及详细技术资料将陆续更新。',

        detailDescription: null,

        // 待正式產品圖片提供後加入
        images: [],

        // 待正式規格確認後填入
        specifications: [
          {
            label: '产品型号',
            value: null,
          },
          {
            label: '产品尺寸',
            value: null,
          },
          {
            label: '工作频率',
            value: null,
          },
          {
            label: '通信协议',
            value: null,
          },
          {
            label: '适用读取设备',
            value: null,
          },
          {
            label: '包装规格',
            value: null,
          },
        ],
      }
    : null;

// ==================================================
// PAGE CONTENT
// ==================================================

export const PET_CHIP_CONTENT = {
  metadata: {
    title: t(
      '寵物芯片｜RFID 識別與溫感晶片｜BDB International',
      `宠物芯片｜RFID 识别与温感芯片｜${COMPANY_NAME}`,
    ),

    description: t(
      'BDB 寵物晶片識別系列，涵蓋一般 RFID 晶片注射器、溫感晶片注射器及兩種功能規格的手持式讀卡機，提供完整動物識別與資訊管理方案。',
      `${COMPANY_NAME}宠物芯片系列涵盖普通 RFID 芯片注射器、温感芯片注射器、宠物玻璃管及手持式读卡器，提供动物识别与信息管理相关产品。`,
    ),
  },

  // HERO

  hero: {
    eyebrow: `${
      IS_CHINA
        ? COMPANY_CONTENT.brandSubtitle
        : COMPANY_CONTENT.brandShort
    } / RFID SOLUTIONS`,

    title: t('寵物芯片', '宠物芯片'),

    subtitle: t(
      'RFID 晶片與讀取設備',
      'RFID 芯片与读取设备',
    ),

    description: t(
      '從動物身分識別到溫度資訊讀取，整合晶片注射器與手持式設備，提供完整且便利的動物識別方案。',
      '从动物身份识别到温度信息读取，整合 RFID 芯片注射器、玻璃管及手持式读取设备，提供多元化的动物识别产品方案。',
    ),

    identification: t(
      'RFID 身分識別',
      'RFID 身份识别',
    ),

    temperature: t(
      '溫度感測',
      '温度传感',
    ),

    reader: t(
      '手持式讀取設備',
      '手持式读取设备',
    ),
  },

  // PRODUCT COLLECTION

  collection: {
    title: t('產品系列', '产品系列'),

    description: t(
      '一般與溫感晶片注射器，搭配兩種功能規格的手持式讀卡機，滿足動物識別與溫度資訊管理需求。',
      '涵盖普通芯片注射器、温感芯片注射器、手持式读卡器及宠物玻璃管，满足不同动物识别与信息管理需求。',
    ),

    specifications: t(
      '晶片規格 / SPECIFICATIONS',
      '芯片规格 / SPECIFICATIONS',
    ),
  },

  // RFID READER

  reader: {
    title: t(
      '手持式讀卡機',
      '手持式读卡器',
    ),

    carouselTitle: t(
      'BDB 手持式 RFID 讀卡機',
      '手持式 RFID 读卡器',
    ),

    description: t(
      '提供識別溫感型與溫度偵測型兩種規格，分別支援識別碼與溫度讀取，以及單獨溫度讀取。搭配相容晶片，靈活應用於不同識別與管理情境。',
      '提供识别温感型与温度检测型两种规格，分别支持识别码与温度读取，以及单独温度读取。搭配兼容芯片，灵活应用于不同识别与管理场景。',
    ),

    features: [
      t(
        '兩種功能規格：識別溫感型／溫度偵測型',
        '两种功能规格：识别温感型／温度检测型',
      ),
      t(
        '內建可充電電池',
        '内置可充电电池',
      ),
      t(
        'USB 充電與資料傳輸',
        'USB 充电与数据传输',
      ),
    ],
  },

  // READER COMPARISON

  comparison: {
    title: t(
      '讀卡機功能比較',
      '读卡器功能对比',
    ),

    description: t(
      '依照識別碼與溫度資訊的讀取需求，選擇合適的設備規格。',
      '根据识别码与温度信息的读取需求，选择合适的设备规格。',
    ),

    specificationLabel: t(
      '讀卡機規格',
      '读卡器规格',
    ),

    idLabel: t(
      '識別碼',
      '识别码',
    ),

    temperatureLabel: t(
      '溫度資訊',
      '温度信息',
    ),

    note: t(
      '溫度讀取功能須搭配相容的溫感晶片。兩款讀卡機均支援 USB 充電與資料傳輸。',
      '温度读取功能须搭配兼容的温感芯片。两款读卡器均支持 USB 充电与数据传输。',
    ),
  },

  // PACKAGING

  packaging: {
    title: t(
      '標準化產品包裝',
      '标准化产品包装',
    ),

    imageAlt: t(
      'BDB 寵物晶片注射器標準出貨包裝',
      '宠物芯片注射器标准出货包装',
    ),

    description: t(
      '一般晶片與溫感晶片注射器均採標準盒裝，方便產品清點、庫存管理與批量採購。',
      '普通芯片与温感芯片注射器均采用标准盒装，便于产品清点、库存管理与批量采购。',
    ),

    quantity: 20,

    unit: '支／盒',

    note: t(
      '一般晶片與溫感晶片注射器每盒均為 20 支。',
      '普通芯片与温感芯片注射器每盒均为 20 支。',
    ),
  },

  // TECHNICAL OVERVIEW

  overview: {
    note: t(
      '一般晶片提供 1.4 × 10 mm（適用於家寵及特寵）與 2.12 × 12 mm（適用於大型寵物）兩種規格；溫感晶片僅提供 1.4 × 10 mm 規格。',
      '普通芯片提供 1.4 × 10 mm（适用于家宠及特宠）与 2.12 × 12 mm（适用于大型宠物）两种规格；温感芯片仅提供 1.4 × 10 mm 规格。',
    ),
  },

  // APPLICATIONS

  applications: {
    title: t('應用領域', '应用领域'),

    description: t(
      '從動物醫療到日常識別管理，提供多元場域所需的晶片與讀取設備。',
      '从动物医疗到日常识别管理，提供多种应用场景所需的芯片与读取设备。',
    ),
  },
};

// ==================================================
// MICROCHIP PRODUCTS
// ==================================================

export const PET_CHIP_PRODUCTS = [
  {
    number: '01',

    name: t(
      '一般晶片注射器',
      '普通芯片注射器',
    ),

    en: 'RFID Microchip Syringe',

    images: PET_CHIP_IMAGES.standard,

    desc: t(
      '整合 RFID 身分識別晶片與一次性注射器，提供兩種晶片尺寸，適用於寵物登記、動物醫療與日常身分管理。',
      '整合 RFID 身份识别芯片与一次性注射器，提供两种芯片尺寸，适用于宠物登记、动物医疗与日常身份管理。',
    ),

    specifications: [
      {
        size: '1.4 × 10 mm',
        application: t(
          '適用於家寵及特寵',
          '适用于家宠及特宠',
        ),
      },
      {
        size: '2.12 × 12 mm',
        application: t(
          '適用於大型寵物',
          '适用于大型宠物',
        ),
      },
    ],

    features: [
      t(
        'RFID 動物身分識別',
        'RFID 动物身份识别',
      ),
      t(
        '20 支／盒標準包裝',
        '20 支／盒标准包装',
      ),
    ],
  },
  {
    number: '02',

    name: t(
      '溫感晶片注射器',
      '温感芯片注射器',
    ),

    en: 'Temperature Sensing Microchip',

    images: PET_CHIP_IMAGES.temperature,

    desc: t(
      '結合 RFID 身分識別與溫度感測功能，搭配識別溫感型讀卡機可取得晶片識別碼與溫度資訊，搭配溫度偵測型讀卡機則可單獨讀取溫度資訊。',
      '结合 RFID 身份识别与温度传感功能，搭配识别温感型读卡器可获取芯片识别码与温度信息，搭配温度检测型读卡器则可单独读取温度信息。',
    ),

    specifications: [
      {
        size: '1.4 × 10 mm',

        application: t(
          '僅提供此尺寸規格',
          '仅提供此尺寸规格',
        ),
      },
    ],

    features: [
      t(
        'RFID 識別與溫度感測',
        'RFID 识别与温度传感',
      ),
      t(
        '搭配相容溫感讀卡機',
        '搭配兼容温感读卡器',
      ),
      t(
        '20 支／盒標準包裝',
        '20 支／盒标准包装',
      ),
    ],
  },
];

// ==================================================
// RFID READER MODELS
// ==================================================

export const PET_READER_MODELS = [
  {
    name: t(
      '識別溫感型',
      '识别温感型',
    ),

    en: 'RFID & Temperature Reader',

    id: true,

    temperature: true,

    desc: t(
      '同步讀取識別碼與溫度資訊',
      '同步读取识别码与温度信息',
    ),
  },
  {
    name: t(
      '溫度偵測型',
      '温度检测型',
    ),

    en: 'Temperature Reader',

    id: false,

    temperature: true,

    desc: t(
      '僅讀取溫感晶片的溫度資訊',
      '仅读取温感芯片的温度信息',
    ),
  },
];

// ==================================================
// TECHNICAL OVERVIEW
// ==================================================

export const PET_CHIP_OVERVIEW = [
  {
    label: t('識別技術', '识别技术'),
    value: 'RFID',
  },
  {
    label: t('一般晶片規格', '普通芯片规格'),
    value: t('2 種尺寸', '2 种尺寸'),
  },
  {
    label: t('溫感晶片規格', '温感芯片规格'),
    value: t('1 種尺寸', '1 种尺寸'),
  },
  {
    label: t('讀卡設備', '读卡设备'),
    value: t('2 種功能規格', '2 种功能规格'),
  },
];

// ==================================================
// APPLICATIONS
// ==================================================

export const PET_CHIP_APPLICATIONS = [
  {
    number: '01',

    title: t('動物醫療', '动物医疗'),

    en: 'Veterinary Care',

    desc: t(
      '晶片識別、個體核對與診療管理。',
      '芯片识别、个体核对与诊疗管理。',
    ),
  },
  {
    number: '02',

    title: t('寵物登記', '宠物登记'),

    en: 'Pet Identification',

    desc: t(
      '建立專屬識別資訊與身分管理。',
      '建立专属识别信息与身份管理。',
    ),
  },
  {
    number: '03',

    title: t('收容與照護', '收容与护理'),

    en: 'Animal Management',

    desc: t(
      '動物識別、日常照護與紀錄管理。',
      '动物识别、日常护理与记录管理。',
    ),
  },
  {
    number: '04',

    title: t('溫度資訊管理', '温度信息管理'),

    en: 'Temperature Monitoring',

    desc: t(
      '透過相容設備讀取溫感晶片資訊。',
      '通过兼容设备读取温感芯片信息。',
    ),
  },
];