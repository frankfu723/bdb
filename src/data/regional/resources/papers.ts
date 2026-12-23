import { IS_CHINA, COMPANY_NAME } from '@/config/site';

const t = (tw: string, cn: string): string =>
  IS_CHINA ? cn : tw;

// ==================================================
// PAGE CONTENT
// ==================================================

export const PAPERS_CONTENT = {
  metadata: {
    title: t(
      '醫學文獻｜BDB International 寶的寶',
      `医学文献｜${COMPANY_NAME}`,
    ),

    description: t(
      '寶的寶 BDB International 醫學文獻專區，整理高壓氧相關學術研究、臨床試驗及公開文獻，提供氧氣科學與相關技術的知識參考。',
      `${COMPANY_NAME}医学文献专区，整理高压氧相关学术研究、临床试验及公开文献，提供氧气科学与相关技术的知识参考。`,
    ),
  },

  // ==================================================
  // BREADCRUMB
  // ==================================================

  breadcrumb: {
    ariaLabel: t(
      '目前頁面位置',
      '当前位置',
    ),

    home: t(
      '首頁',
      '首页',
    ),

    current: t(
      '醫學文獻',
      '医学文献',
    ),
  },

  // ==================================================
  // HERO
  // ==================================================

  hero: {
    eyebrow: 'Knowledge & Resources',

    title: t(
      '醫學文獻',
      '医学文献',
    ),

    subtitle: 'Medical Literature & Research',

    description: t(
      '彙整國際學術期刊及公開研究文獻，從氧氣科學、組織修復、神經認知與睡眠研究等方向，提供理解高壓氧相關研究的知識參考。',
      '汇总国际学术期刊及公开研究文献，从氧气科学、组织修复、神经认知与睡眠研究等方向，提供理解高压氧相关研究的知识参考。',
    ),

    countLabel: t(
      '篇精選文獻',
      '篇精选文献',
    ),
  },

  // ==================================================
  // EDUCATIONAL NOTICE
  // ==================================================

  notice: {
    title: t(
      '學術與衛教資訊說明',
      '学术与健康科普信息说明',
    ),

    paragraphs: [
      t(
        '本專區整理公開發表之學術研究，旨在協助讀者了解高壓氧相關科學原理、研究方法與臨床研究背景，不作為醫療診斷或治療建議。',
        '本专区整理公开发表的学术研究，旨在协助读者了解高压氧相关科学原理、研究方法与临床研究背景，不作为医疗诊断或治疗建议。',
      ),

      t(
        '不同研究的設備規格、氧氣濃度、運行壓力、受試對象及研究條件可能有所差異。相關研究結果不得直接視為本公司產品之功能、適應症或療效證明。',
        '不同研究的设备规格、氧气浓度、运行压力、受试对象及研究条件可能存在差异。相关研究结果不得直接视为本公司产品的功能、适应症或疗效证明。',
      ),

      t(
        '如涉及疾病、健康狀況或醫療處置，請諮詢合格醫師或相關專業醫療人員。',
        '如涉及疾病、健康状况或医疗处置，请咨询具备相应资质的医生或相关专业医疗人员。',
      ),
    ],

    disclaimerButton: t(
      '查看完整免責聲明',
      '查看完整免责声明',
    ),
  },

  // ==================================================
  // RESEARCH LIBRARY
  // ==================================================

  library: {
    eyebrow: 'Selected Research',

    title: t(
      '精選學術文獻',
      '精选学术文献',
    ),

    description: t(
      '依發表年份排列，提供研究主題、作者、期刊資訊及原始文獻連結。',
      '按发表年份排列，提供研究主题、作者、期刊信息及原始文献链接。',
    ),

    countLabel: t(
      '篇文獻',
      '篇文献',
    ),

    note: t(
      '註：文獻標題之中文內容為研究主題摘要，正式研究名稱、研究方法及結論以原始出版文獻為準。部分文獻全文可能需要透過出版社或學術機構取得。',
      '注：文献标题的中文内容为研究主题摘要，正式研究名称、研究方法及结论以原始出版文献为准。部分文献全文可能需要通过出版社或学术机构获取。',
    ),
  },

  // ==================================================
  // PAPER CARD
  // ==================================================

  card: {
    authors: t(
      '作者',
      '作者',
    ),

    journal: t(
      '期刊',
      '期刊',
    ),

    readMore: t(
      '閱讀原始文獻',
      '阅读原始文献',
    ),

    newWindow: t(
      '另開視窗',
      '在新窗口打开',
    ),
  },

  // ==================================================
  // EXPLORE MORE
  // ==================================================

  explore: {
    eyebrow: 'Explore More',

    title: t(
      '探索更多氧艙相關知識',
      '探索更多氧舱相关知识',
    ),

    description: t(
      '除學術研究外，亦可透過科普影音與客戶服務中心，了解氧艙原理、產品資訊及使用注意事項。',
      '除学术研究外，还可通过客户服务中心，了解氧舱原理、产品信息及使用注意事项。',
    ),

    videosButton: t(
      '科普影音',
      '科普视频',
    ),

    serviceButton: t(
      '客戶服務',
      '客户服务',
    ),
  },
};

// ==================================================
// PAPER TYPE
// ==================================================

export type Paper = {
  title: string;
  originalTitle: string;
  authors: string;
  journal: string;
  year: number;
  category: string;
  studyType: string;
  description: string;
  doi: string;
  url: string;
};

// ==================================================
// RESEARCH PAPERS
// ==================================================

export const PAPERS: Paper[] = [
  {
    title: t(
      '高海拔環境下的慢性失眠與高壓氧治療研究',
      '高海拔环境下的慢性失眠与高压氧治疗研究',
    ),

    originalTitle:
      'Hyperbaric oxygen treatment for chronic insomnia at high altitude: A prospective, randomized, open-label, parallel-group trial',

    authors:
      'Sun B., He J., Chen H., et al.',

    journal:
      'Travel Medicine and Infectious Disease',

    year: 2025,

    category: t(
      '睡眠研究',
      '睡眠研究',
    ),

    studyType: t(
      '隨機開放標籤試驗',
      '随机开放标签试验',
    ),

    description: t(
      '以高海拔地區慢性失眠患者為研究對象，探討高壓氧介入與睡眠品質、失眠程度之間的關係。',
      '以高海拔地区慢性失眠患者为研究对象，探讨高压氧干预与睡眠质量、失眠程度之间的关系。',
    ),

    doi: '10.1016/j.tmaid.2025.102834',

    url: 'https://doi.org/10.1016/j.tmaid.2025.102834',
  },

  {
    title: t(
      '長新冠相關症狀與神經認知功能研究',
      '新冠感染后持续症状与神经认知功能研究',
    ),

    originalTitle:
      'Hyperbaric oxygen therapy improves neurocognitive functions and symptoms of post-COVID condition: randomized controlled trial',

    authors:
      'Zilberman-Itskovich S., Catalogna M., Sasson E., et al.',

    journal: 'Scientific Reports',

    year: 2022,

    category: t(
      '神經認知',
      '神经认知',
    ),

    studyType: t(
      '隨機對照試驗',
      '随机对照试验',
    ),

    description: t(
      '探討高壓氧治療在新冠感染後持續性症狀中的應用，以及神經認知功能與相關症狀的變化。',
      '探讨高压氧治疗在新冠感染后持续性症状中的应用，以及神经认知功能与相关症状的变化。',
    ),

    doi: '10.1038/s41598-022-15565-0',

    url: 'https://doi.org/10.1038/s41598-022-15565-0',
  },

  {
    title: t(
      '高壓氧治療與組織再生機制',
      '高压氧治疗与组织再生机制',
    ),

    originalTitle:
      'Hyperbaric Oxygen Therapy and Tissue Regeneration: A Literature Survey',

    authors:
      'Lindenmann J., Kamolz L., Graier W., Smolle J., Smolle-Juettner F.',

    journal: 'Biomedicines',

    year: 2022,

    category: t(
      '組織修復',
      '组织修复',
    ),

    studyType: t(
      '文獻回顧',
      '文献综述',
    ),

    description: t(
      '整理高壓氧與組織再生相關研究，探討細胞訊號、生理反應及組織修復可能涉及的作用機制。',
      '整理高压氧与组织再生相关研究，探讨细胞信号、生理反应及组织修复可能涉及的作用机制。',
    ),

    doi: '10.3390/biomedicines10123145',

    url: 'https://doi.org/10.3390/biomedicines10123145',
  },

  {
    title: t(
      '高壓氧與阿茲海默症及輕度認知障礙研究',
      '高压氧与阿尔茨海默病及轻度认知障碍研究',
    ),

    originalTitle:
      "Hyperbaric oxygen ameliorates cognitive impairment in patients with Alzheimer's disease and amnestic mild cognitive impairment",

    authors:
      'Chen J., Zhang F., Zhao L., et al.',

    journal:
      "Alzheimer's & Dementia: Translational Research & Clinical Interventions",

    year: 2020,

    category: t(
      '認知功能',
      '认知功能',
    ),

    studyType: t(
      '臨床研究',
      '临床研究',
    ),

    description: t(
      '探討高壓氧介入與阿茲海默症及失憶型輕度認知障礙患者的認知功能變化。',
      '探讨高压氧干预与阿尔茨海默病及遗忘型轻度认知障碍患者的认知功能变化。',
    ),

    doi: '10.1002/trc2.12030',

    url: 'https://doi.org/10.1002/trc2.12030',
  },

  {
    title: t(
      '高壓氧與腦中風後神經可塑性研究',
      '高压氧与脑卒中后神经可塑性研究',
    ),

    originalTitle:
      'Hyperbaric Oxygen Induces Late Neuroplasticity in Post Stroke Patients - Randomized, Prospective Trial',

    authors:
      'Efrati S., Fishlev G., Bechor Y., et al.',

    journal: 'PLOS ONE',

    year: 2013,

    category: t(
      '神經可塑性',
      '神经可塑性',
    ),

    studyType: t(
      '隨機前瞻性試驗',
      '随机前瞻性试验',
    ),

    description: t(
      '針對具有慢性神經功能缺損的中風患者，研究高壓氧介入與神經功能及神經可塑性之間的關係。',
      '针对具有慢性神经功能缺损的脑卒中患者，研究高压氧干预与神经功能及神经可塑性之间的关系。',
    ),

    doi: '10.1371/journal.pone.0053716',

    url: 'https://doi.org/10.1371/journal.pone.0053716',
  },

  {
    title: t(
      '高壓氧治療與慢性傷口之文獻回顧',
      '高压氧治疗与慢性伤口的文献综述',
    ),

    originalTitle:
      'The use of hyperbaric oxygen therapy to treat chronic wounds: A review',

    authors:
      'Thackham J., McElwain D., Long R.',

    journal: 'Wound Repair and Regeneration',

    year: 2008,

    category: t(
      '傷口修復',
      '伤口修复',
    ),

    studyType: t(
      '文獻回顧',
      '文献综述',
    ),

    description: t(
      '回顧高壓氧治療於慢性傷口照護中的相關研究，整理氧氣供應、組織修復與臨床應用的研究背景。',
      '回顾高压氧治疗在慢性伤口护理中的相关研究，整理氧气供应、组织修复与临床应用的研究背景。',
    ),

    doi: '10.1111/j.1524-475X.2008.00372.x',

    url: 'https://doi.org/10.1111/j.1524-475X.2008.00372.x',
  },
];