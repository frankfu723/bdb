import { IS_CHINA } from '@/config/site';

// ==================================================
// TYPES
// ==================================================

export type PetHomeOxyImage = {
  src: string;
  alt: string;
};

export type PetHomeOxyProduct = {
  name: string;
  en: string;
  href: string;

  description: string;
  detailDescription: string | null;

  images: PetHomeOxyImage[];

  features: {
    title: string;
    description: string;
  }[];

  specifications: {
    label: string;
    value: string | null;
  }[];
};

// ==================================================
// HOME PET OXYGEN CHAMBER
// ==================================================

export const PET_HOME_OXY: PetHomeOxyProduct | null =
  IS_CHINA
    ? {
        name: '家用宠物氧舱',

        en: 'Home Pet Oxygen Chamber',

        href: '/products/oxy-series/pet/home',

        description:
          '面向家庭宠物照护场景的氧舱产品。产品图片、功能介绍及技术规格将陆续更新。',

        detailDescription: null,

        // ==========================================
        // PRODUCT IMAGES
        // 后续补充正式产品图片
        // ==========================================

        images: [],

        // ==========================================
        // PRODUCT FEATURES
        // 后续补充正式功能介绍
        // ==========================================

        features: [],

        // ==========================================
        // TECHNICAL SPECIFICATIONS
        // ==========================================

        specifications: [
          {
            label: '产品型号',
            value: null,
          },
          {
            label: '设备尺寸',
            value: null,
          },
          {
            label: '供氧方式',
            value: null,
          },
          {
            label: '运行参数',
            value: null,
          },
          {
            label: '电源规格',
            value: null,
          },
          {
            label: '适用范围',
            value: null,
          },
        ],
      }
    : null;