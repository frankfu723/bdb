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

  applications: {
    title: string;
    description: string;
  }[];

  specifications: {
    label: string;
    value: string | null;
  }[];
};

// ==================================================
// PRODUCT IMAGES
// ==================================================

const IMAGE_PATH = '/images/cn/products/pet-home';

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
          '集成分子筛制氧、双路雾化与石墨烯远红外功能，结合紧凑型舱体与透明观察舱门设计，为家庭宠物照护提供多功能设备选择。',

        detailDescription:
          '面向家庭宠物照护需求，将分子筛制氧、双路雾化及石墨烯远红外模块集成于紧凑型常压舱体。结合透明观察舱门、集中式控制面板与通风结构设计，兼顾功能集成、操作便利性及日常维护需求。',

        // ==========================================
        // PRODUCT IMAGES
        // ==========================================

        images: [
          {
            src: `${IMAGE_PATH}/pet-home-hero.webp`,
            alt: '家用宠物氧舱整体外观',
          },
          {
            src: `${IMAGE_PATH}/pet-home-front.webp`,
            alt: '家用宠物氧舱正面展示',
          },
          {
            src: `${IMAGE_PATH}/pet-home-open.webp`,
            alt: '家用宠物氧舱内部结构',
          },
          {
            src: `${IMAGE_PATH}/pet-home-control.webp`,
            alt: '家用宠物氧舱集成式功能控制面板',
          },
        ],

        // ==========================================
        // PRODUCT FEATURES
        // ==========================================

        features: [
          {
            title: '分子筛制氧系统',

            description:
              '采用分子筛空气分离技术，为舱内提供富氧环境，满足相应的宠物辅助护理需求。',
          },
          {
            title: '双路雾化系统',

            description:
              '配置左、右两路独立雾化功能，适应不同护理需求，具体使用方式遵循兽医指导及产品说明。',
          },
          {
            title: '石墨烯远红外模块',

            description:
              '集成石墨烯远红外功能模块，丰富设备护理功能，为不同护理场景提供更多选择。',
          },
          {
            title: '透明可视化舱门',

            description:
              '大面积透明舱门，提供清晰的舱内观察视野，便于随时掌握宠物状态。',
          },
          {
            title: '集成式控制面板',

            description:
              '采用四键式控制面板，集中管理制氧、左路雾化、右路雾化及红外功能，搭配状态指示灯，操作直观便捷。',
          },
          {
            title: '紧凑型舱体设计',

            description:
              '采用圆角外壳、侧面通风结构与网格底板设计，兼顾家庭空间配置及日常清洁维护需求。',
          },
        ],

        // ==========================================
        // APPLICATIONS
        // ==========================================

        applications: [
          {
            title: '家庭宠物照护',

            description:
              '面向家庭环境中的宠物照护需求，提供集成式护理设备选择。',
          },
          {
            title: '恢复期辅助护理',

            description:
              '在兽医评估及指导下，配合宠物恢复期的辅助护理安排。',
          },
          {
            title: '宠物健康管理',

            description:
              '结合多功能设备与透明可视化舱体设计，便于宠物状态观察及日常照护管理。',
          },
        ],

        // ==========================================
        // TECHNICAL SPECIFICATIONS
        // ==========================================

        specifications: [
          {
            label: '产品名称',
            value: '家用宠物氧舱',
          },
          {
            label: '运行方式',
            value: '常压',
          },
          {
            label: '设备尺寸（长 × 宽 × 高）',
            value: '48.5 × 44 × 50 cm',
          },
          {
            label: '设备功率',
            value: '80 W',
          },
          {
            label: '制氧方式',
            value: '分子筛制氧',
          },
          {
            label: '舱内氧浓度',
            value: '≤40%（产品资料标称上限）',
          },
          {
            label: '雾化系统',
            value: '左、右双路雾化',
          },
          {
            label: '远红外功能',
            value: '石墨烯远红外模块',
          },
          {
            label: '控制方式',
            value: '四键式集成控制面板',
          },
          {
            label: '状态显示',
            value: '功能状态指示灯',
          },
          {
            label: '舱门设计',
            value: '透明观察舱门',
          },
          {
            label: '适用场景',
            value: '家庭宠物照护',
          },
        ],
      }
    : null;