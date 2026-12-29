import { COMPANY_NAME } from '@/config/site';

const asset = (category: string, name: string) =>
  `/images/products/cn-rfid/${category}/${name}.webp`;

export type RfidPhoto = {
  src: string;
  alt: string;
};

export type RfidCard = RfidPhoto & {
  title: string;
  description: string;
};

export const CN_AUTO_CHIP = {
  metadata: {
    title: `汽车芯片｜汽车钥匙 RFID｜${COMPANY_NAME}`,
    description:
      '汽车钥匙 RFID 产品系列，涵盖单模点火芯片、多模点火芯片、RKE 遥控器芯片及 3D 全相芯片。',
  },
  title: '汽车芯片',
  subtitle: 'Automotive RFID Transponders',
  description:
    '面向汽车钥匙识别与遥控应用，提供点火芯片、遥控器芯片及智能钥匙相关产品，覆盖直柄钥匙、折叠钥匙及智能钥匙等应用形式。',
  groups: [
    {
      title: '点火芯片系列',
      en: 'Ignition Transponders',
      src: asset('automotive', 'ignition-chip-molded'),
      alt: '黑色块状汽车点火 RFID 芯片封装',
      products: [
        {
          title: '单模点火芯片',
          description: '适用于点火芯片、直柄钥匙及折叠钥匙。',
        },
        {
          title: '多模点火芯片',
          description: '面向可拷贝点火芯片、可拷贝直柄钥匙及折叠钥匙应用。',
        },
      ],
    },
    {
      title: '遥控与智能钥匙芯片系列',
      en: 'Remote & Smart Key Transponders',
      src: asset('automotive', 'automotive-glass-transponder'),
      alt: '汽车钥匙相关玻璃封装 RFID 芯片',
      products: [
        {
          title: 'RKE 遥控器芯片',
          description: '适用于专用车型遥控器、可拷贝折叠钥匙及智能钥匙。',
        },
        {
          title: '3D 全相芯片',
          description: '适用于专用车型智能钥匙及可拷贝智能钥匙。',
        },
      ],
    },
  ],
  applications: [
    {
      title: '汽车钥匙配套',
      description: '直柄、折叠及智能钥匙等产品应用。',
    },
    {
      title: '汽车电子渠道',
      description: '面向汽车芯片通路商与汽车钥匙设备商。',
    },
    {
      title: '产品选型',
      description: '根据具体车型、钥匙形式及兼容性要求确认适用产品。',
    },
  ],
};

export const CN_SEMICONDUCTOR = {
  metadata: {
    title: `半导体晶圆 RFID 管理｜晶圆管理芯片与设备｜${COMPANY_NAME}`,
    description:
      '提供半导体晶圆管理 RFID 芯片、晶圆卡匣、ST-700 HDX RFID 读卡机、RFID 电子货架及芯片生产与检测设备。',
  },
  title: '半导体晶圆 RFID 管理',
  subtitle: 'RFID for Semiconductor Wafer Management',
  description:
    '面向半导体晶圆管理场景，提供 RFID 识别芯片、晶圆卡匣、读卡机与电子货架等配套产品，支持晶圆载具的身份识别与存储管理。',
  featured: {
    title: '晶圆管理芯片',
    description: '玻璃封装 RFID 识别芯片，面向半导体晶圆载具管理应用。',
    src: asset('semiconductor', 'wafer-management-chip'),
    alt: '细长玻璃封装晶圆管理 RFID 芯片',
  },
  products: [
    {
      title: '金属晶圆卡匣',
      description: '用于晶圆存放及载具管理的金属卡匣。',
      src: asset('semiconductor', 'metal-wafer-cassette'),
      alt: '带有提手和多层插槽的金属晶圆卡匣',
    },
    {
      title: '晶圆卡匣',
      description: '透明及黑色卡匣外观，适配不同的载具管理需求。',
      src: asset('semiconductor', 'wafer-cassette-clear-black'),
      alt: '透明与黑色半导体晶圆卡匣',
    },
    {
      title: 'ST-700 HDX RFID 读卡机',
      description: '面向晶圆管理场景的多页 HDX RFID 读取设备。',
      src: asset('semiconductor', 'st700-hdx-reader'),
      alt: '配有接线端子及射频接口的 ST-700 RFID 读卡机',
    },
    {
      title: 'RFID 配套设备',
      description: '晶圆载具识别应用的配套平台及工装。',
      src: asset('semiconductor', 'rfid-reading-platform'),
      alt: '带有金属平台及定位工装的 RFID 配套设备',
    },
    {
      title: 'RFID 电子货架 · 三层',
      description: '面向晶圆载具存储与识别管理的货架方案。',
      src: asset('semiconductor', 'rfid-rack-three-tier'),
      alt: '三层 RFID 晶圆载具电子货架效果图',
    },
    {
      title: 'RFID 电子货架 · 四层',
      description: '多层卡匣存储与管理的货架方案。',
      src: asset('semiconductor', 'rfid-rack-four-tier'),
      alt: '四层 RFID 晶圆卡匣电子货架效果图',
    },
  ] satisfies RfidCard[],
  equipment: [
    {
      title: 'MPT17 晶圆管理芯片设备',
      description: '面向晶圆管理芯片的自动生产设备。',
      src: asset('manufacturing', 'mpt17-production'),
      alt: 'MPT17 晶圆管理芯片自动生产设备',
    },
    {
      title: 'MPT17 自动绕线机',
      description: '芯片线圈组件的自动绕线设备。',
      src: asset('manufacturing', 'mpt17-winding'),
      alt: 'MPT17 自动绕线机',
    },
    {
      title: 'MPT17 芯片读写检测设备',
      description: '用于芯片读写及检测的配套设备。',
      src: asset('manufacturing', 'mpt17-chip-tester'),
      alt: 'MPT17 芯片读写检测设备',
    },
    {
      title: 'CP 芯片封装测试设备',
      description: '面向芯片封装与测试环节的配套设备。',
      src: asset('manufacturing', 'cp-packaging-tester'),
      alt: 'CP 芯片封装测试设备效果图',
    },
  ] satisfies RfidCard[],
};

export const CN_PET_GLASS = {
  title: '宠物玻璃管',
  subtitle: 'RFID Glass Transponder',
  description:
    '面向宠物身份识别应用的 RFID 玻璃管芯片，采用微型玻璃封装形式，结合 RFID 芯片与线圈组件，适用于动物电子身份识别相关产品。',
  photos: [
    {
      src: asset('pet-glass', 'pet-glass-transponders'),
      alt: '不同尺寸外观的宠物玻璃管 RFID 芯片',
    },
    {
      src: asset('pet-glass', 'pet-rfid-coil-assembly'),
      alt: '玻璃管封装前的微型铜线线圈及芯片组件',
    },
    {
      src: asset('pet-glass', 'pet-rfid-barcode-packaging'),
      alt: '宠物 RFID 芯片相关独立条码包装示意',
    },
  ] satisfies RfidPhoto[],
  details: [
    {
      title: '精密线圈组件',
      description: '展示玻璃管封装前的微型线圈及芯片组件。',
      src: asset('pet-glass', 'pet-rfid-coil-assembly'),
      alt: '宠物 RFID 芯片铜线线圈及芯片组件',
    },
    {
      title: '独立条码包装',
      description: '带条码标签的独立包装形式。',
      src: asset('pet-glass', 'pet-rfid-barcode-packaging'),
      alt: '带有三组示意条码标签的 RFID 产品包装',
    },
  ] satisfies RfidCard[],
  equipment: [
    {
      title: '线圈组件生产设备',
      description: '宠物 RFID 芯片线圈组件相关自动化设备。',
      src: asset('manufacturing', 'pet-coil-production-equipment'),
      alt: '宠物 RFID 线圈组件生产设备',
    },
    {
      title: '玻璃管芯片生产设备',
      description: '宠物玻璃管芯片相关自动化生产设备。',
      src: asset('manufacturing', 'pet-glass-chip-production-equipment'),
      alt: '宠物 RFID 玻璃管芯片自动化生产设备',
    },
  ] satisfies RfidCard[],
};
