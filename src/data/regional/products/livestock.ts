import { IS_CHINA } from '@/config/site';

// ==================================================
// PRODUCT IMAGES
// ==================================================

const IMAGE_ROOT = '/images/cn/products/livestock';

// 产品图片准备完成后改为 true
const PRODUCT_IMAGES_READY = true;

// 应用场景图片准备完成后改为 true
const APPLICATION_IMAGES_READY = true;

// ==================================================
// PRODUCT OVERVIEW
// ==================================================

export const LIVESTOCK_EAR_TAG = IS_CHINA
  ? {
      title: '畜牧业电子耳标',

      en: 'Livestock Ear Tags & RFID Identification',

      label: '畜牧业 RFID 识别',

      desc: '面向猪、牛、羊等畜牧养殖场景，提供多样化动物耳标与 RFID 识别产品，支持牲畜个体识别、养殖档案管理及信息追溯。',

      href: '/products/chip-series/livestock',

      images: PRODUCT_IMAGES_READY
        ? [
            `${IMAGE_ROOT}/hero.webp`,
            `${IMAGE_ROOT}/e01-e02.webp`,
            `${IMAGE_ROOT}/e05-e06.webp`,
            `${IMAGE_ROOT}/e08.webp`,
          ]
        : [],
    }
  : null;

// ==================================================
// PRODUCT MODELS
// ==================================================

type EarTagProduct = {
  model: string;
  name: string;
  en: string;
  image: string | null;
  description: string;
  specs: {
    label: string;
    value: string;
  }[];
};

export const LIVESTOCK_MODELS: EarTagProduct[] = [
  {
    model: 'E01 / E02',

    name: '通孔／封孔圆形耳标',

    en: 'Round Ear Tags',

    image: PRODUCT_IMAGES_READY
      ? `${IMAGE_ROOT}/e01-e02.webp`
      : null,

    description:
      '紧凑型圆形耳标，提供通孔与封孔两种结构选择，适用于生猪等牲畜的个体识别与日常管理。',

    specs: [
      {
        label: '母标直径',
        value: '29.9 ± 0.3 mm',
      },
      {
        label: '公标直径',
        value: '29.6 ± 0.3 mm',
      },
      {
        label: '结构类型',
        value: '通孔／封孔',
      },
    ],
  },

  {
    model: 'E03',

    name: '铲形耳标',

    en: 'Panel Ear Tag',

    image: PRODUCT_IMAGES_READY
      ? `${IMAGE_ROOT}/e03.webp`
      : null,

    description:
      '采用大面积标牌结构，为牲畜个体编号及可视化识别提供充足的标识空间。',

    specs: [
      {
        label: '主标尺寸',
        value: '70 × 80 mm',
      },
      {
        label: '公标底盘直径',
        value: '30 mm',
      },
      {
        label: '公标高度',
        value: '23 mm',
      },
    ],
  },

  {
    model: 'E04',

    name: 'UHF 公标',

    en: 'UHF Button Ear Tag',

    image: PRODUCT_IMAGES_READY
      ? `${IMAGE_ROOT}/e04.webp`
      : null,

    description:
      '采用超高频 RFID 识别技术，搭配兼容的 UHF 读取设备，为电子化牲畜身份识别提供产品选择。',

    specs: [
      {
        label: '识别技术',
        value: 'UHF RFID',
      },
      {
        label: '母标尺寸',
        value: '27 × 12.5 mm',
      },
      {
        label: '公标尺寸',
        value: '33 × 24 mm',
      },
    ],
  },

  {
    model: 'E05 / E06',

    name: '牛用耳标',

    en: 'Cattle Ear Tags',

    image: PRODUCT_IMAGES_READY
      ? `${IMAGE_ROOT}/e05-e06.webp`
      : null,

    description:
      '面向肉牛及奶牛养殖场景，提供多种外形及颜色选择，满足不同的个体识别与分类管理需求。',

    specs: [
      {
        label: '适用对象',
        value: '肉牛／奶牛',
      },
      {
        label: '产品款式',
        value: '多种标牌结构',
      },
      {
        label: '颜色选择',
        value: '多色可选',
      },
    ],
  },

  {
    model: 'E07',

    name: '一体式耳标',

    en: 'One-piece Ear Tag',

    image: PRODUCT_IMAGES_READY
      ? `${IMAGE_ROOT}/e07.webp`
      : null,

    description:
      '采用一体式标牌结构，提供较大的可视识别区域，适用于牲畜编号与分类管理。',

    specs: [
      {
        label: '标牌尺寸',
        value: '80 × 113 mm',
      },
      {
        label: '结构类型',
        value: '一体式',
      },
    ],
  },

  {
    model: 'E08',

    name: 'UHF 羊用耳标',

    en: 'UHF Sheep Ear Tag',

    image: PRODUCT_IMAGES_READY
      ? `${IMAGE_ROOT}/e08.webp`
      : null,

    description:
      '专为羊群识别与养殖管理设计，采用 TPU 材料，支持不同颜色及尺寸的定制需求。',

    specs: [
      {
        label: '识别技术',
        value: 'UHF RFID',
      },
      {
        label: '产品材料',
        value: 'TPU',
      },
      {
        label: '工作温度',
        value: '-20°C ～ 80°C',
      },
      {
        label: '参考读取距离',
        value: '1–3 m',
      },
    ],
  },
];

// ==================================================
// INDUSTRY APPLICATIONS
// ==================================================

export const LIVESTOCK_APPLICATIONS = [
  {
    title: '生猪养殖',

    en: 'Swine Management',

    description:
      '适用于生猪个体识别、养殖档案及批次管理。',

    image: APPLICATION_IMAGES_READY
      ? `${IMAGE_ROOT}/pig.webp`
      : null,
  },

  {
    title: '肉牛与奶牛养殖',

    en: 'Cattle Management',

    description:
      '支持牛只身份识别、繁殖记录及养殖信息关联。',

    image: APPLICATION_IMAGES_READY
      ? `${IMAGE_ROOT}/cattle.webp`
      : null,
  },

  {
    title: '羊群管理',

    en: 'Sheep Management',

    description:
      '面向羊群个体识别、种群管理及信息追溯需求。',

    image: APPLICATION_IMAGES_READY
      ? `${IMAGE_ROOT}/sheep.webp`
      : null,
  },
];

// ==================================================
// CUSTOMIZATION
// ==================================================

export const LIVESTOCK_CUSTOMIZATION = [
  {
    title: '产品结构',

    description:
      '根据动物种类与使用场景选择圆形、标牌式或一体式耳标。',
  },
  {
    title: '颜色与尺寸',

    description:
      '根据具体型号及批量采购需求，评估颜色和尺寸定制方案。',
  },
  {
    title: 'RFID 技术配置',

    description:
      '根据项目的识别距离、读取设备及系统接口需求，确认适用的 RFID 配置。',
  },
];