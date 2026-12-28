import { IS_CHINA, COMPANY_NAME } from '@/config/site';

const t = (tw: string, cn: string): string =>
  IS_CHINA ? cn : tw;

// ==================================================
// PAGE CONTENT
// ==================================================

export const PET_OXY_CONTENT = {
  metadata: {
    title: t(
      '寵物高壓氧艙｜ICU 照護支援｜BDB International',
      `宠物高压氧舱｜ICU 护理支持｜${COMPANY_NAME}`,
    ),

    description: t(
      '整合寵物高壓氧、ICU 照護支援、分子篩製氧與雙艙獨立控制，提供動物醫院及專業照護場域多元設備配置。',
      '集成宠物高压氧、ICU 护理支持、分子筛制氧与双舱独立控制，为动物医院及专业护理场所提供多元化设备配置。',
    ),
  },

  pageHeader: {
    title: t(
      '寵物高壓氧艙',
      '宠物高压氧舱',
    ),

    subtitle: 'Pet Hyperbaric Oxygen Chamber',
  },

  introduction: {
    titlePrimary: t(
      '高壓氧 × ICU',
      '高压氧 × ICU',
    ),

    titleSecondary: t(
      '整合式動物氧艙系統',
      '集成式动物氧舱系统',
    ),

    description: t(
      '結合高壓氧、ICU 照護支援、分子篩自主製氧與雙艙設計，為動物醫院及專業照護場域提供更具彈性的設備配置。無須外接氧氣鋼瓶，簡化安裝與日常管理。',
      '结合高压氧、ICU 护理支持、分子筛自主制氧与双舱设计，为动物医院及专业护理场所提供更灵活的设备配置。无需外接氧气钢瓶，简化安装与日常管理。',
    ),

    inquiry: t(
      '洽詢設備資訊',
      '咨询设备信息',
    ),

    viewSpecs: t(
      '查看完整規格',
      '查看完整规格',
    ),
  },

  integratedCare: {
    title: t(
      '不同照護需求，共用整合式設備',
      '不同护理需求，共用集成式设备',
    ),
  },

  venues: {
    title: t(
      '從動物醫院到專業照護場域',
      '从动物医院到专业护理场所',
    ),

    notice: t(
      'ICU 與醫療用途須由獸醫專業團隊評估及監護；其他場域依設備適用範圍、環境與管理條件評估導入。',
      'ICU 与医疗用途须由兽医专业团队评估及监护；其他场所根据设备适用范围、环境与管理条件评估引入。',
    ),
  },

  faq: {
    title: t(
      '常見使用問題',
      '常见使用问题',
    ),

    description: t(
      '實際使用模式、壓力、供氧條件與時間應依獸醫師評估及設備操作指引決定。',
      '实际使用模式、压力、供氧条件与时间应根据兽医评估及设备操作指南决定。',
    ),

    precautions: t(
      '查看使用注意事項',
      '查看使用注意事项',
    ),

    disclaimer: t(
      '本頁為產品與一般照護資訊，不取代獸醫師診斷、治療或臨床判斷，亦不保證特定疾病療效。請參閱',
      '本页为产品与一般护理信息，不替代兽医诊断、治疗或临床判断，也不保证特定疾病疗效。请参阅',
    ),

    disclaimerLink: t(
      '免責聲明',
      '免责声明',
    ),
  },

  specifications: {
    title: t(
      '規格說明',
      '规格说明',
    ),

    categoryLabel: t(
      '規格分類',
      '规格分类',
    ),
  },
};

// ==================================================
// PRODUCT HIGHLIGHTS
// ==================================================

export const PET_OXY_HIGHLIGHTS = [
  {
    value: '2.0',

    unit: 'ATA',

    label: t(
      '最高工作壓力',
      '最高工作压力',
    ),

    en: 'Maximum Working Pressure',
  },

  IS_CHINA
    ? {
        value: '2',

        unit: '舱',

        label: '双舱独立控制',

        en: 'Independent Chambers',
      }
    : {
        value: '20+',

        unit: '',

        label: '實際落地場域',

        en: 'Installed Locations',
      },

  {
    value: t(
      '自主製氧',
      '自主制氧',
    ),

    unit: '',

    label: t(
      '內建分子篩製氧系統',
      '内置分子筛制氧系统',
    ),

    en: 'Integrated Oxygen Generation',
  },
  {
    value: 'ICU',

    unit: '',

    label: t(
      '重症照護支援',
      '重症护理支持',
    ),

    en: 'Intensive Care Support',
  },
];

// ==================================================
// CORE APPLICATIONS
// ==================================================

export const PET_OXY_APPLICATIONS = [
  {
    en: 'Hyperbaric Oxygen',

    title: t(
      '高壓氧功能',
      '高压氧功能',
    ),

    metric: '1.1–2.0 ATA',

    desc: t(
      '提供可設定壓力的富氧環境，供獸醫師依動物狀況與照護目的評估使用。',
      '提供可设定压力的富氧环境，供兽医根据动物状况与护理目的评估使用。',
    ),
  },
  {
    en: 'Intensive Care Support',

    title: t(
      'ICU 照護支援',
      'ICU 护理支持',
    ),

    metric: t(
      '供氧 × 恆溫',
      '供氧 × 恒温',
    ),

    desc: t(
      '結合設備供氧與溫度管理功能，依原廠確認的 ICU 運行條件及院方照護流程規劃使用。',
      '结合设备供氧与温度管理功能，按照原厂确认的 ICU 运行条件及院方护理流程规划使用。',
    ),
  },
];

// ==================================================
// CORE FEATURES
// ==================================================

export const PET_OXY_FEATURES = [
  {
    icon: 'oxygen' as const,

    en: 'Plug-and-Play',

    title: t(
      '分子篩製氧，即插即用',
      '分子筛制氧，即插即用',
    ),

    desc: t(
      '直接從環境空氣中分離並濃縮氧氣，不需外接氧氣鋼瓶或定期補充氧氣。完成安裝及安全確認後，接上符合規格的電源即可啟用。',
      '直接从环境空气中分离并浓缩氧气，无需外接氧气钢瓶或定期补充氧气。完成安装及安全确认后，接入符合规格的电源即可启用。',
    ),
  },
  {
    icon: 'chambers' as const,

    en: 'Independent Chambers',

    title: t(
      '雙層艙體，獨立控制',
      '双层舱体，独立控制',
    ),

    desc: t(
      '上艙適合中小型動物，下艙提供大型動物較充裕的空間。兩艙可獨立控制並同時使用，實際運行模式組合依設備設定為準。',
      '上舱适合中小型动物，下舱为大型动物提供更充裕的空间。两舱可独立控制并同时使用，实际运行模式组合以设备设定为准。',
    ),
  },
  {
    icon: 'safety' as const,

    en: 'Environment & Safety',

    title: t(
      '環境控制與操作管理',
      '环境控制与操作管理',
    ),

    desc: t(
      '整合可設定艙溫、多重洩壓機制、緊急按鈕及藍光、紅光、紅外線光源，兼顧設備管理與不同照護需求。',
      '集成可设定舱温、多重泄压机制、紧急按钮及蓝光、红光、红外线光源，兼顾设备管理与不同护理需求。',
    ),
  },
];

// ==================================================
// APPLICATION VENUES
// ==================================================

export const PET_OXY_VENUES = [
  {
    icon: 'clinic' as const,
    title: t('動物醫院／診所', '动物医院／诊所'),
    en: 'Veterinary Clinics',
  },
  {
    icon: 'rehabilitation' as const,
    title: t('動物復健中心', '动物康复中心'),
    en: 'Animal Rehabilitation',
  },
  {
    icon: 'care' as const,
    title: t('寵物照護中心', '宠物护理中心'),
    en: 'Pet Care Centers',
  },
  {
    icon: 'boarding' as const,
    title: t('寵物住宿場域', '宠物寄养场所'),
    en: 'Pet Boarding',
  },
  {
    icon: 'kennels' as const,
    title: t('犬舍／貓舍', '犬舍／猫舍'),
    en: 'Kennels & Catteries',
  },
  {
    icon: 'professional' as const,
    title: t('其他專業場域', '其他专业场所'),
    en: 'Professional Facilities',
  },
];

// ==================================================
// FAQ
// ==================================================

export const PET_OXY_FAQ = [
  {
    question: t(
      '高壓氧與 ICU 照護有什麼不同？',
      '高压氧与 ICU 护理有什么不同？',
    ),

    answer: t(
      '高壓氧功能著重加壓下的氧氣支持；ICU 照護著重個別動物的氧氣需求、環境管理及臨床監護。兩者的運行條件與使用目的不同，不能直接將高壓氧的壓力、氧濃度或使用時程套用於 ICU。',
      '高压氧功能侧重加压条件下的氧气支持；ICU 护理侧重个体动物的氧气需求、环境管理及临床监护。两者的运行条件与使用目的不同，不能直接将高压氧的压力、氧浓度或使用时长套用于 ICU。',
    ),
  },
  {
    question: t(
      'ICU 可以長時間使用嗎？',
      'ICU 可以长时间使用吗？',
    ),

    answer: t(
      '須先確認設備 ICU 運行條件、連續使用限制、氧氣與二氧化碳管理、通風及必要監測配置，並由獸醫師依病況評估，不宜僅依高壓氧功能的規格判定長時間使用是否適合。',
      '须先确认设备 ICU 运行条件、连续使用限制、氧气与二氧化碳管理、通风及必要监测配置，并由兽医根据病情评估，不宜仅依据高压氧功能的规格判断是否适合长时间使用。',
    ),
  },
  {
    question: t(
      '術後、創傷或神經系統相關個案適合嗎？',
      '术后、创伤或神经系统相关病例适合使用吗？',
    ),

    answer: t(
      '是否使用高壓氧或 ICU 照護支援，應依動物病況、臨床需求及既有治療計畫，由獸醫師個別評估。',
      '是否使用高压氧或 ICU 护理支持，应根据动物病情、临床需求及现有治疗计划，由兽医进行个体评估。',
    ),
  },
  {
    question: t(
      '一般健康寵物、高齡動物或復健期間可以使用嗎？',
      '一般健康宠物、高龄动物或康复期间可以使用吗？',
    ),

    answer: t(
      '不同動物的身體狀況與照護目標不盡相同，並非所有動物均適合高壓環境。建議先由獸醫師確認適用性。',
      '不同动物的身体状况与护理目标各不相同，并非所有动物均适合高压环境。建议先由兽医确认适用性。',
    ),
  },
  {
    question: t(
      '每隻動物的設定與使用時間都一樣嗎？',
      '每只动物的设备设定与使用时间都一样吗？',
    ),

    answer: t(
      '不一定。壓力、供氧條件、使用時間與頻率應依動物狀況、使用目的、原廠操作指引及獸醫師專業評估設定。',
      '不一定。压力、供氧条件、使用时间与频率应根据动物状况、使用目的、原厂操作指南及兽医专业评估设定。',
    ),
  },
];

// ==================================================
// SPECIFICATION TYPES
// ==================================================

export type SpecRow = {
  label: string;
  value: string;
  highlight?: boolean;
};

export type SpecGroup = {
  title: string;
  en: string;
  items: SpecRow[];
};

// ==================================================
// TECHNICAL SPECIFICATIONS
// ==================================================

export const PET_OXY_SPEC_GROUPS: SpecGroup[] = [
  {
    title: t(
      '設備基本規格',
      '设备基本规格',
    ),

    en: 'General Specifications',

    items: [
      {
        label: t('主機尺寸', '主机尺寸'),
        value: 'L 120 × W 79 × H 162 cm',
      },
      {
        label: t('電源', '电源'),
        value: t(
          '110V AC',
          '110V AC（台湾版，中国版待确认）',
        ),
      },
      {
        label: t('功率', '功率'),
        value: '最高 2000W，正常 1200W',
      },
    ],
  },
  {
    title: t(
      '壓力與製氧系統',
      '压力与制氧系统',
    ),

    en: 'Pressure & Oxygen System',

    items: [
      {
        label: t('艙體結構耐壓', '舱体结构耐压'),

        value: t(
          '最大保壓 8 ATA',
          '最大保压 8 ATA',
        ),
      },
      {
        label: t('艙內工作壓力', '舱内工作压力'),

        value: t(
          '1.1–2.0 ATA（可設定）',
          '1.1–2.0 ATA（可设定）',
        ),

        highlight: true,
      },
      {
        label: t('製氧方式', '制氧方式'),

        value: t(
          '2 組 10L 鋰離子製氧分離篩',
          '2 组 10L 锂离子制氧分离筛',
        ),
      },
      {
        label: t('出氧濃度', '出氧浓度'),

        value: '96%',

        highlight: true,
      },
      {
        label: t('艙體內氧濃度', '舱体内氧浓度'),

        value: '≥ 50%',

        highlight: true,
      },
    ],
  },
  {
    title: t(
      '整合功能與環境控制',
      '集成功能与环境控制',
    ),

    en: 'Integrated Functions & Environment',

    items: [
      {
        label: t('光療系統', '光疗系统'),

        value: t(
          '藍光、紅光、紅外線光療',
          '蓝光、红光、红外线光疗',
        ),
      },
      {
        label: t('恆溫空調系統', '恒温空调系统'),

        value: t(
          '20°C–35°C（艙內溫度，可設定）',
          '20°C–35°C（舱内温度，可设定）',
        ),

        highlight: true,
      },
      {
        label: t('抗菌自潔', '抗菌自洁'),

        value: t(
          '負離子、紫外線滅菌',
          '负离子、紫外线灭菌',
        ),
      },
    ],
  },
  {
    title: t(
      '安全與操作設計',
      '安全与操作设计',
    ),

    en: 'Safety & Operation',

    items: [
      {
        label: t('應急系統', '应急系统'),

        value: t(
          '主機上緊急按鈕',
          '主机上紧急按钮',
        ),
      },
      {
        label: t('下艙滑軌', '下舱滑轨'),

        value: t(
          '抽屜式滑軌設計，方便進出',
          '抽屉式滑轨设计，方便进出',
        ),
      },
    ],
  },
];

// ==================================================
// MOBILE SPECIFICATION CATEGORY LABELS
// ==================================================

export const PET_OXY_SPEC_CATEGORIES = [
  t('基本規格', '基本规格'),
  t('壓力與製氧', '压力与制氧'),
  t('整合功能', '集成功能'),
  t('安全操作', '安全操作'),
];

const PET_OXY_IMAGE_ROOT = '/images/products/pet/oxygen';

export const PET_OXY_PRODUCT_IMAGES = {
  cover: `${PET_OXY_IMAGE_ROOT}/hero.png`,

  gallery: [
    `${PET_OXY_IMAGE_ROOT}/hero.png`,
    `${PET_OXY_IMAGE_ROOT}/front.png`,
    `${PET_OXY_IMAGE_ROOT}/side.png`,
  ],

  control: t(
    `${PET_OXY_IMAGE_ROOT}/control.png`,
    `${PET_OXY_IMAGE_ROOT}/control-cn.png`,
  ),
};