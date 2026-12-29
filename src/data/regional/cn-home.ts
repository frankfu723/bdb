import { COMPANY_NAME } from '@/config/site';
import { CHIP_PRODUCTS, OXY_PRODUCTS } from '@/data/regional/home';
import {
  CN_AUTO_CHIP,
  CN_PET_GLASS,
  CN_SEMICONDUCTOR,
} from '@/data/regional/products/cn-rfid';
import { LIVESTOCK_EAR_TAG } from '@/data/regional/products/livestock';

const [standard, temperature, reader] = CHIP_PRODUCTS;

export const CN_HOME = {
  metadata: {
    title: `RFID 动物识别与专业照护设备｜${COMPANY_NAME}`,
    description:
      `${COMPANY_NAME}专注 RFID 识别技术与精密制造，提供宠物芯片、电子耳标、读取设备及专业氧舱，面向动物识别、畜牧养殖、汽车电子和半导体晶圆管理等应用。`,
  },
  hero: {
    image: '/images/cn/soartech-intelligent-ecosystem-hero.webp',
    alt: '抽象玻璃曲面与精密铜色导线，象征精准识别与数字连接',
    title: '智慧科技，精准连接',
    subtitle: '动物识别与专业照护',
    description:
      '以 RFID 识别技术为基础，面向宠物、畜牧及多元产业应用，提供芯片、电子耳标、读取设备与专业氧舱，持续探索数字技术与智能化产品的融合。',
    features: [
      { label: '宠物 RFID 芯片', href: '/products/chip-series/pet' },
      { label: '畜牧业电子耳标', href: '/products/chip-series/livestock' },
      { label: '专业氧舱设备', href: '#oxy-products' },
    ],
  },
  products: [
    standard,
    temperature,
    {
      number: '04',
      title: CN_PET_GLASS.title + '芯片',
      en: CN_PET_GLASS.subtitle,
      images: CN_PET_GLASS.photos.map((photo) => photo.src),
      href: '/products/chip-series/pet/glass-tube',
      desc: '微型玻璃封装 RFID 芯片与精密线圈组件，面向宠物电子身份识别应用。',
      label: '微型芯片封装',
    },
    reader,
  ],
  manufacturing: {
    title: '从核心组件到精密制造',
    description:
      '围绕微型 RFID 芯片的生产需求，结合线圈加工、芯片封装与自动化设备，推动精密制造与产品质量管理。',
    equipment: CN_PET_GLASS.equipment,
  },
  industries: [
    {
      title: '汽车芯片',
      en: 'Automotive RFID',
      image: CN_AUTO_CHIP.groups[0].src,
      alt: CN_AUTO_CHIP.groups[0].alt,
      href: '/products/chip-series/auto',
      description: '点火芯片、遥控器芯片及智能钥匙相关产品。',
    },
    {
      title: '半导体晶圆管理',
      en: 'Semiconductor RFID',
      image: CN_SEMICONDUCTOR.products[0].src,
      alt: CN_SEMICONDUCTOR.products[0].alt,
      href: '/products/chip-series/semiconductor',
      description: '晶圆管理芯片、识别设备及电子货架。',
    },
    ...(LIVESTOCK_EAR_TAG && LIVESTOCK_EAR_TAG.images[0]
      ? [
          {
            title: LIVESTOCK_EAR_TAG.title,
            en: 'Livestock RFID',
            image: LIVESTOCK_EAR_TAG.images[0],
            alt: LIVESTOCK_EAR_TAG.title,
            href: LIVESTOCK_EAR_TAG.href,
            description: '面向猪、牛、羊等畜牧场景的电子身份识别产品。',
          },
        ]
      : []),
  ],
  oxygen: OXY_PRODUCTS.map((product) => ({
    title: product.title,
    en: product.en,
    image: product.image,
    alt: product.title,
    href: product.href,
    description: product.category,
  })),
  company: {
    title: '技术积累，精密制造',
    description:
      '自2005年成立以来，硕电持续深耕 RFID 技术领域，依托行业经验与集团自动化制造能力，推动产品研发、精密封装及多领域产业应用。',
  },
};
