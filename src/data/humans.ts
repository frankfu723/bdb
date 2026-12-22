// src/data/human.ts
export type Human = {
  name: string;
  address?: string;
  hours?: string;
  phone?: string;
  mapUrl?: string;  // 若未填，頁面會用 address 自動組出 Google Maps 連結
  siteUrl?: string; // 官方頁或你們站內頁
  tags?: string[];  // 例：['自由重量', '團課', '預約制']
};

export const humans: Human[] = [
  {
    name: "耕重健身工作室 Cultivate",
    address: "新北市板橋區三民路一段56號B1",
    hours: "",
    phone: "0915-322-788",
    siteUrl: "https://www.instagram.com/cultivate.fit/",
    tags: ["預約制"],
  },
  {
    name: "MYWAY Fitness",
    address: "台北市中山區復興南路一段2號B1",
    hours: "週一至週日 08:00-23:00",
    phone: "02-8772-4271",
    siteUrl: "https://www.facebook.com/MYWAY.Fitness.SC/",
    tags: ["按分鐘計費"],
  },
  {
    name: "新北高中綜合體育館",
    address: "新北市三重區富貴里三信路25號",
    hours: "週一至週日 08:00-22:00",
    phone: "02-2857-7326",
    siteUrl: "https://iplay.sports.gov.tw/gyminfo/index/9805",
    tags: ["預約制"],
  },
  {
    name: "Studio Stray",
    address: "桃園市龜山區文化里復興一路128-2號4樓",
    hours: "週一至週日 00:00-24:00",
    phone: "",
    siteUrl: "https://www.instagram.com/studio_stray_/",
    tags: ["預約制","自主訓練"],
  },
  {
    name: "舒芙壯舉Sufu Training 輔大店",
    address: "新北市新莊區三多里中正路488號",
    hours: "週一至週五 10:00-22:00、週六日 10:00-16:00",
    phone: "02-2901-0056",
    siteUrl: "https://www.instagram.com/sufu_training_fju/",
    tags: ["預約制"],
  }
];
