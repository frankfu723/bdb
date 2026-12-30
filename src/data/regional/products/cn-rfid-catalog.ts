import type { RfidCard } from '@/data/regional/products/cn-rfid';

export const CN_RFID_ACCESSORIES_HREF = '/products/chip-series/rfid-accessories';

type CatalogSpec = {
  label: string;
  value: string;
};

export type RfidCatalogProduct = RfidCard & {
  en: string;
  specs?: readonly CatalogSpec[];
};

type CatalogGroup = {
  id: string;
  title: string;
  products: readonly RfidCatalogProduct[];
};

const asset = (name: string) => `/images/products/cn-rfid/catalog/${name}.webp`;

export const CN_RFID_CATALOG_GROUPS: readonly CatalogGroup[] = [
  {
    id: 'readers',
    title: '手持式读取设备',
    products: [
      {
        title: 'ST800 温度手持机',
        en: 'ST800 Temperature Reader',
        description: '面向动物电子标签识别与兼容温感芯片的信息读取，配备显示屏及操作按键。',
        src: asset('st800-reader'),
        alt: '蓝灰色 ST800 手持式 RFID 温度读卡器',
        specs: [
          { label: '工作频率', value: '134.2 kHz / 125 kHz' },
          { label: '读取协议', value: 'FDX-B / HDX' },
          { label: '显示', value: '2 英寸 LCD' },
          { label: '数据容量', value: '1000 条（RTC）' },
          { label: '连接方式', value: 'USB / Bluetooth（选配）' },
        ],
      },
      {
        title: '便携式手持读卡器',
        en: 'Handheld RFID Reader',
        description: '便携式设备形态，适用于动物电子身份识别等现场读取场景。',
        src: asset('handheld-reader'),
        alt: '带显示屏及蓝色按键的白色手持式 RFID 读卡器',
      },
    ],
  },
  {
    id: 'tags',
    title: '电子标签',
    products: [
      {
        title: '塑料管标签',
        en: 'Polymer RFID Tags',
        description: '采用细长管状封装的电子标签，为 RFID 产品集成提供不同于玻璃管的封装选择。',
        src: asset('polymer-tags'),
        alt: '多根浅灰与白色管状 RFID 塑料封装标签',
      },
      {
        title: 'RFID 钥匙扣标签',
        en: 'RFID Keyring Tags',
        description: '圆形电子标签搭配金属钥匙扣，提供多种颜色及便携式产品形态。',
        src: asset('keyring-tags'),
        alt: '配有金属圆环的多色 RFID 钥匙扣标签',
      },
    ],
  },
  {
    id: 'injection',
    title: '注射器材与配件',
    products: [
      {
        title: 'Luer Lock 注射枪',
        en: 'Luer Lock Injection Gun',
        description: '手持枪式结构，可搭配相应的注射针头组件，用于玻璃管电子芯片植入。',
        src: asset('luer-lock-gun'),
        alt: '黑色手持式 Luer Lock 注射枪',
      },
      {
        title: 'Luer Lock 配套注射器',
        en: 'Luer Lock Syringes',
        description: '提供不同颜色及结构的注射器形式，搭配相应规格的玻璃管芯片及针头组件。',
        src: asset('luer-lock-syringes'),
        alt: '蓝色、白色、黄色及紫色 Luer Lock 配套注射器',
      },
      {
        title: '注射针头与独立包装',
        en: 'Packaged Injection Needle Sets',
        description: '用于芯片注射器材的配套针头组件及独立包装形式。',
        src: asset('packaged-needles'),
        alt: '采用独立包装的芯片注射针头组件',
      },
    ],
  },
  {
    id: 'components',
    title: 'RFID 精密组件',
    products: [
      {
        title: '线圈半成品',
        en: 'Wound Coil Components',
        description: '环形绕线组件，面向 RFID 线圈设计及电子标签集成，可根据产品结构需求选型。',
        src: asset('ring-coils'),
        alt: '不同尺寸的铜线环形绕线组件',
      },
      {
        title: '磁棒半成品',
        en: 'Ferrite Rod Coil Components',
        description: '由磁芯与精密绕线组成的组件，用于微型 RFID 应答器及相关电子标签的产品集成。',
        src: asset('ferrite-rods'),
        alt: '具有铜线绕组的黑色磁棒与微型线圈半成品',
      },
    ],
  },
];

export const CN_CATTLE_BOLUS: RfidCatalogProduct = {
  title: '牛胃丸（瘤胃电子标签）',
  en: 'RFID Rumen Bolus',
  description: '面向牛只个体身份识别的柱状电子标签，为畜牧 RFID 管理提供区别于外部耳标的产品形式。',
  src: asset('cattle-bolus'),
  alt: '三种尺寸的浅灰色圆柱形牛胃丸电子标签',
};

export const CN_TEMPERATURE_GLASS: RfidCatalogProduct = {
  title: '温度传感型玻璃管',
  en: 'Temperature Sensing Glass Transponders',
  description: '微型玻璃管封装，结合电子身份识别与温度传感功能，提供多种独立玻璃管尺寸，以适配不同的产品集成需求。',
  src: asset('temperature-glass'),
  alt: '具有内部线圈与电子组件的多种尺寸温感玻璃管标签',
  specs: [
    { label: '玻璃管尺寸（外径 × 长度）', value: '2.12 × 12 mm / 3.0 × 15 mm / 3.0 × 23 mm' },
    { label: '识别协议', value: 'FDX-A / FDX-B' },
    { label: '数据标准', value: 'ISO 11784 / 11785' },
    { label: '存储容量', value: '1024 bit EEPROM' },
  ],
};
