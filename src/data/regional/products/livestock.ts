import { IS_CHINA } from '@/config/site';

export const LIVESTOCK_EAR_TAG = IS_CHINA
  ? {
      title: '畜牧业电子耳标',

      en: 'RFID Livestock Ear Tag',

      label: '畜牧业 RFID 识别',

      desc: '面向畜牧养殖场景的 RFID 电子耳标产品，用于牲畜个体身份识别与信息管理。',

      href: '/products/chip-series/livestock',

      images: [] as string[],
    }
  : null;
