export type Video = {
  displayTitle?: string;
  summary?: string;
  featured?: boolean;
  thumbnail?: string;
  title: string;
  description: string;
  category: string;
  audience: '寵物氧艙' | '人體氧艙';
  url: string;
};

// ==================================================
// VIDEO DATA
// ==================================================

export const VIDEOS: Video[] = [
  {
    title: '毛孩術後恢復快慢差在哪？',
    displayTitle: '毛孩術後照護知識',
    summary: '認識術後照護與氧氣支持相關概念。',
    featured: true,
    description:
      '從氧氣支持、術後修復環境與恢復黃金期的角度，帶飼主了解毛孩術後照護可以關注哪些重點。',
    category: '寵物術後照護',
    audience: '寵物氧艙',
    url: 'https://www.instagram.com/reel/DX5irJDO2Qs/',
  },
  {
    title: '狗狗皮膚病，一直好不了？',
    displayTitle: '寵物皮膚照護與氧氣科普',
    summary: '介紹寵物皮膚照護相關的氧氣科學概念。',
    featured: true,
    description:
      '以科普角度說明氧氣、循環與皮膚修復環境之間的關係，幫助飼主建立正確照護觀念。',
    category: '寵物皮膚照護',
    audience: '寵物氧艙',
    url: 'https://www.instagram.com/reel/DX5kLrYJ8BD/',
  },
  {
    title: '毛孩也需要深呼吸！',
    displayTitle: '認識寵物氧氣支持',
    summary: '了解氧氣與動物生理活動的基本概念。',
    description:
      '用簡單方式說明毛孩在恢復、疲勞或壓力狀態下，為什麼氧氣支持是值得理解的照護概念。',
    category: '寵物氧氣科普',
    audience: '寵物氧艙',
    url: 'https://www.instagram.com/reel/DX5logpNJZd/',
  },
  {
    title: '毛孩術後康復，錯過黃金72小時會怎樣？',
    displayTitle: '認識毛孩術後照護',
    summary: '介紹術後照護與恢復環境相關議題。',
    description:
      '以術後黃金72小時為主題，說明早期照護、氧氣支持與恢復環境的重要性。',
    category: '寵物術後照護',
    audience: '寵物氧艙',
    url: 'https://www.instagram.com/reel/DX6l45Uys6f/',
  },
  {
    title: '寵物也會有高原反應？',
    displayTitle: '寵物與氧氣環境科普',
    summary: '從氧氣環境認識呼吸相關的基本概念。',
    description:
      '用「高原反應」作為比喻，讓飼主更容易理解缺氧感、呼吸負擔與氧氣環境的概念。',
    category: '寵物氧氣科普',
    audience: '寵物氧艙',
    url: 'https://www.instagram.com/reel/DX6mNawN6e0/',
  },
  {
    title: '貓咪看診 vs. 進艙療癒，有什麼差別？',
    displayTitle: '寵物看診與氧艙使用情境',
    summary: '介紹一般看診及氧艙使用的不同情境。',
    description:
      '說明一般看診與氧艙體驗在目的、情境與照護感受上的差異，降低飼主對氧艙的陌生感。',
    category: '寵物使用情境',
    audience: '寵物氧艙',
    url: 'https://www.instagram.com/reel/DX6mpiasKy2/',
  },
  {
    title: '同樣練腿，別人隔天照跑，你卻走不動？',
    displayTitle: '運動後疲勞與恢復知識',
    summary: '認識運動後疲勞及氧氣相關的科普議題。',
    description:
      '從運動後疲勞、肌肉修復與氧氣供應的角度，認識氧艙在恢復保養上的應用。',
    category: '運動恢復',
    audience: '人體氧艙',
    url: 'https://www.instagram.com/reel/DX6nTUnNmb6/',
  },
  {
    title: '失眠，可能和缺氧有關？',
    displayTitle: '睡眠與氧氣相關知識',
    summary: '介紹睡眠與氧氣相關的科普議題。',
    description:
      '以日常保養角度說明睡眠品質、身體壓力與氧氣狀態之間可能存在的關聯。',
    category: '日常保養',
    audience: '人體氧艙',
    url: 'https://www.instagram.com/reel/DX6ni3MsX42/',
  },
  {
    title: '專注力與運動表現的秘密',
    displayTitle: '氧氣與運動生理',
    summary: '認識氧氣、人體活動與運動生理的基本概念。',
    description:
      '介紹氧氣與大腦專注、體能輸出、恢復效率之間的基本概念，適合運動族群快速理解。',
    category: '人體氧氣科普',
    audience: '人體氧艙',
    url: 'https://www.instagram.com/reel/DX6oE6sPRKy/',
  },
  {
    title: '運動補蛋白質很正常，但你補過氧氣嗎？',
    displayTitle: '運動恢復與氧氣科普',
    summary: '從運動與日常保養切入，介紹氧氣相關知識。',
    featured: true,
    description:
      '用健身族熟悉的補充觀念切入，說明氧氣在運動恢復與身體保養中的角色。',
    category: '運動恢復',
    audience: '人體氧艙',
    url: 'https://www.instagram.com/reel/DX6oQqEPPxb/',
  },
];

