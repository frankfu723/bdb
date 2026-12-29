type Category =
  | '醫療與健康'
  | '運動與恢復'
  | '健康管理';

export type NewsItem = {
  displayTitle?: string;
  title: string;
  source: string;
  category: Category;
  type: 'article' | 'video';
  url: string;
};

// ==================================================
// NEWS DATA
// ==================================================

export const NEWS_LIST: NewsItem[] = [
  {
    title: '醫療科技再升級！錢薇娟、江宏傑力挺「預防醫學」',
    displayTitle: '預防醫學與健康科技相關報導',
    source: 'Yahoo 奇摩新聞',
    category: '健康管理',
    type: 'article',
    url: 'https://tw.news.yahoo.com/%E9%86%AB%E7%99%82%E7%A7%91%E6%8A%80%E5%86%8D%E5%8D%87%E7%B4%9A-%E9%8C%A2%E8%96%87%E5%A8%9F-%E6%B1%9F%E5%AE%8F%E5%82%91%E5%8A%9B%E6%8C%BA-%E9%A0%90%E9%98%B2%E9%86%AB%E5%AD%B8-101618751.html',
  },
  {
    title: '女力「逆天」發威！頂尖「逆齡」抗老技術，讓女人連年齡也能自己做主',
    displayTitle: '健康管理與抗老化議題的媒體觀點',
    source: '商業周刊',
    category: '健康管理',
    type: 'article',
    url: 'https://www.businessweekly.com.tw/style/indep/1004282',
  },
  {
    title: '腦中風、腦霧、突發性失聰⋯都適用？吸純氧就能抗老回春？高壓氧治療解密',
    displayTitle: '醫療高壓氧治療與臨床應用介紹',
    source: '今周刊',
    category: '醫療與健康',
    type: 'article',
    url: 'https://www.businesstoday.com.tw/article/category/183029/post/202401240048/',
  },
  {
    title: '確診後腦霧好不了，高壓氧治療協助改善',
    displayTitle: '長新冠與腦霧相關醫療報導',
    source: '自由健康網',
    category: '醫療與健康',
    type: 'article',
    url: 'https://health.ltn.com.tw/article/breakingnews/4305390',
  },
  {
    title: '中風後只能歪嘴坐輪椅嗎？可以在缺氧的腦內打「高壓氧」治療',
    displayTitle: '腦中風後照護與高壓氧醫療研究',
    source: 'Heho 健康',
    category: '醫療與健康',
    type: 'article',
    url: 'https://heho.com.tw/archives/26901',
  },
  {
    title: '高壓氧能治療「慢性傷口」嗎？什麼情況使用、治療狀況一次明白',
    displayTitle: '慢性傷口與醫療高壓氧應用',
    source: 'Heho 健康',
    category: '醫療與健康',
    type: 'article',
    url: 'https://heho.com.tw/archives/213369',
  },
  {
    title: '物理治療師腦出血左癱，高壓氧治療讓他可以「讚」起來',
    displayTitle: '腦出血後康復的個別臨床案例',
    source: 'Heho 健康',
    category: '醫療與健康',
    type: 'article',
    url: 'https://heho.com.tw/archives/236313',
  },
  {
    title: 'C 羅花 55 萬台幣購入高科技治療艙！為膝蓋舊疾砸錢、友人爆料：全是為了賽場上最佳體態！',
    displayTitle: '職業運動員使用氧艙設備的媒體報導',
    source: 'JUKSY',
    category: '運動與恢復',
    type: 'article',
    url: 'https://www.juksy.com/article/113233',
  },
  {
    title: '高壓氧治療手，意外戒掉菸癮',
    displayTitle: '高壓氧治療的個別媒體案例',
    source: '華視新聞',
    category: '醫療與健康',
    type: 'video',
    url: 'https://www.youtube.com/watch?v=RecVbQAL1T4&list=PLAXce9Vv6F9IBq__Kc-ltLLFqnsTGM_WP',
  },
  {
    title: '傷口潰爛 20 年，高壓氧治療助痊癒',
    displayTitle: '慢性傷口照護的個別臨床案例',
    source: '健康 2.0',
    category: '醫療與健康',
    type: 'article',
    url: 'https://health.tvbs.com.tw/medical/310138',
  },
  {
    title: '缺氧易衰老？淺談高壓氧',
    displayTitle: '氧氣與老化相關科學議題',
    source: '健康醫療網',
    category: '健康管理',
    type: 'article',
    url: 'https://www.healthnews.com.tw/article/35416',
  },
  {
    title: '高壓氧（HBOT）與認知障礙症、腦退化症及阿茲海默症相關探討',
    displayTitle: '高壓氧與認知功能研究探討',
    source: 'Dr. SAM 心理教室',
    category: '醫療與健康',
    type: 'video',
    url: 'https://www.youtube.com/watch?v=EsZtmpFDk5A&ab_channel=Dr.SamBrain%26Psychology%E5%A4%A7%E8%85%A6%E5%8F%8A%E5%BF%83%E7%90%86%E6%95%99%E5%AE%A4',
  },
  {
    title: '靠高壓氧逆轉失智症，減緩「老番顛」症頭',
    displayTitle: '高壓氧與失智症相關研究報導',
    source: '健康醫療網',
    category: '醫療與健康',
    type: 'article',
    url: 'https://www.healthnews.com.tw/article/54880',
  },
  {
    title: '研究：高壓氧減少腦部致病斑塊，有助減緩、逆轉失智症',
    displayTitle: '高壓氧與神經退化相關研究',
    source: '自由時報',
    category: '醫療與健康',
    type: 'article',
    url: 'https://news.ltn.com.tw/news/world/breakingnews/3668125',
  },
  {
    title: '高壓氧吸 3 個月，細胞年輕 25 歲！科學家首次在人體試驗中「逆轉衰老」',
    displayTitle: '高壓氧與細胞老化研究的媒體報導',
    source: 'Heho 健康',
    category: '健康管理',
    type: 'article',
    url: 'https://heho.com.tw/archives/148869',
  },
  {
    title: '名人瘋高壓氧、光療，抗老回春',
    displayTitle: '名人保養方式與相關設備報導',
    source: '台視樂活',
    category: '健康管理',
    type: 'article',
    url: 'https://www.ttv.com.tw/lohas/view/27814/554',
  },
  {
    title: '新冠後遺症「腦霧」增多，醫師：高壓氧治療協助舒緩',
    displayTitle: '新冠後持續性症狀的醫療報導',
    source: 'TVBS 新聞',
    category: '醫療與健康',
    type: 'video',
    url: 'https://www.youtube.com/watch?v=rg5MYX5bQ58&t=2s&ab_channel=TVBSNEWS',
  },
  {
    title: '詹姆士高壓氧艙內自拍，網友：要變身超級賽亞人了嗎？',
    displayTitle: '職業籃球運動員的氧艙使用報導',
    source: 'Yahoo 奇摩運動',
    category: '運動與恢復',
    type: 'article',
    url: 'https://tw.stock.yahoo.com/news/%E8%A9%B9%E5%A7%86%E5%A3%AB%E9%AB%98%E5%A3%93%E6%B0%A7%E8%89%99%E5%85%A7%E8%87%AA%E6%8B%8D-%E7%B6%B2%E5%8F%8B%EF%BC%9A%E8%A6%81%E8%AE%8A%E8%BA%AB%E8%B6%85%E7%B4%9A%E8%B3%BD%E4%BA%9E%E4%BA%BA%E4%BA%86-022553934.html',
  },
  {
    title: '長新冠疲倦、失眠怎麼辦？高壓氧成治療新解方之一',
    displayTitle: '長新冠、疲倦與睡眠相關醫療議題',
    source: 'Heho 健康',
    category: '醫療與健康',
    type: 'article',
    url: 'https://heho.com.tw/archives/247400',
  },
];

// ==================================================
// FILTERS
// ==================================================

