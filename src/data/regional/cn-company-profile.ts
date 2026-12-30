const QUALIFICATIONS = '/images/cn/about/qualifications';

export const CN_COMPANY_PROFILE = {
  name: '上海硕电电子科技有限公司',
  englishName: 'SOARTECH ELECTRONICS INC.',
  established: '2005',
  facts: [
    { value: '2005', unit: '年', label: '公司成立' },
    { value: '3,000', unit: '㎡', label: '上海生产基地' },
    { value: '6,000+', unit: '㎡', label: '江苏泰州生产基地' },
  ],
  summary: '专注于 RFID 无线射频识别技术研究、产品开发与精密制造，拥有来自台湾的经验丰富的研发与技术支持团队，并在上海、江苏泰州设有生产基地。',
  introduction: [
    '上海硕电电子科技有限公司成立于2005年，隶属于上海睿通机器人自动化股份有限公司，是一家从事无线射频识别（Radio Frequency Identification，RFID）技术研究和发展的高新技术企业。公司以新产品研发和市场营销为主要经营方向，拥有来自台湾的经验丰富的研发与技术支持团队。',
    '公司在上海拥有约3,000平方米生产基地，在江苏泰州拥有6,000余平方米生产基地。依托集团自动化装备研发资源及自身封装制造经验，持续开展 RFID 产品技术创新、生产制造及行业应用。',
  ],
  image: '/images/cn/about/factory-exterior.webp',
  imageWidth: 1672,
  imageHeight: 941,
  imageAlt: '硕电企业厂房外观',
  manufacturingImage: '/images/cn/about/precision-manufacturing.webp',
  technologyImage: '/images/cn/about/precision-technology.png',
  industries: [
    { title: '宠物识别与温度感测', desc: '宠物电子玻璃管、温度玻璃管、温度读卡机、注射器及配套识别设备。', href: '/products/chip-series/pet' },
    { title: '畜牧业电子识别', desc: '畜牧业电子玻璃管，以及猪、牛、羊电子耳标与个体身份识别产品。', href: '/products/chip-series/livestock' },
    { title: '汽车电子', desc: '汽车多模芯片、点火芯片及其他车辆电子识别相关产品。', href: '/products/chip-series/auto' },
    { title: '半导体晶圆管理', desc: '半导体电子玻璃管、MPT17 多页 RFID 标签及 ST-700 系列读写设备，面向晶圆载具管理应用。', href: '/products/chip-series/semiconductor' },
  ],
} as const;

// The gallery contains representative certificate and report-cover images only.
// Keep product-specific conformity documents labelled with their tested model.
export const CN_QUALIFICATIONS = [
  { src: `${QUALIFICATIONS}/high-tech-enterprise.webp`, title: '高新技术企业证书' },
  { src: `${QUALIFICATIONS}/iso9001-cn.webp`, title: 'ISO 9001 质量管理体系（中文）' },
  { src: `${QUALIFICATIONS}/iso9001-en.webp`, title: 'ISO 9001 质量管理体系（英文）' },
  { src: `${QUALIFICATIONS}/patent.webp`, title: '玻璃管电子标签实用新型专利' },
  { src: `${QUALIFICATIONS}/software-copyright.webp`, title: '计算机软件著作权登记证书' },
  { src: `${QUALIFICATIONS}/ce-red.webp`, title: 'MPT17 RED 符合性文件' },
  { src: `${QUALIFICATIONS}/ce-lvd.webp`, title: 'MPT17 LVD 符合性文件' },
  { src: `${QUALIFICATIONS}/halogen-test.webp`, title: 'MPT17 卤素含量检测报告' },
] as const;
