import { IS_CHINA } from '@/config/site';
import type { PartnerRegion } from '@/types/locations';

const TW_PARTNER_REGIONS: PartnerRegion[] = [
  { region: "北部", items: [
    { name: "安達寵物美容", url: "" },
  ] },
  {
    region: "中部",
    items: [
      { name: "東南動物醫院", url: "https://donanvet.tw" },
      { name: "BoneBone蹦蹦寵物", url: "" },
      { name: "毛貓寵動物醫院", url: "https://www.maomeowpet.bdb.com.tw" },
      { name: "鈞懋動物醫院", url: "https://www.junmao.bdb.com.tw" },
      { name: "羅大宇動物醫院", url: "https://www.luodayu.bdb.com.tw" },
      { name: "文志動物醫院", url: "https://www.wenzhi.bdb.com.tw" },
      { name: "人人動物醫院", url: "" },
      { name: "仁心動物醫院", url: "" },
      { name: "冠生動物醫院", url: "" },
      { name: "大森林動物醫院", url: "" },
      { name: "佳群動物醫院", url: "" },
      { name: "何康動物醫院", url: "" },
    ],
  },
  {
    region: "南部",
    items: [
      { name: "名仁動物醫院", url: "https://www.mingren.bdb.com.tw" },
      { name: "佰成動物醫院", url: "https://www.baicheng.bdb.com.tw" },
      { name: "宏愛動物醫院", url: "https://www.hongai.bdb.com.tw" },
      { name: "亞幸動物醫院", url: "" },
      // { name: "登羣動物醫院", url: "" },
      { name: "史密斯動物醫院", url: "" },
      { name: "佳愛動物醫院", url: "" },
      { name: "我的動物醫院", url: "" },
      { name: "希安動物醫院", url: "" },
      { name: "帝大寵物美容", url: "" },
    ],
  },
];

const CN_PARTNER_REGIONS: PartnerRegion[] = [];

export const partnerRegions = IS_CHINA
  ? CN_PARTNER_REGIONS
  : TW_PARTNER_REGIONS;
