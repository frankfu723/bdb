'use client';

import { useState } from 'react';
import { PlusIcon } from '@heroicons/react/24/outline';

type FAQItem = {
  question: string;
  answer: string;
};

type FAQCategory = {
  id: string;
  title: string;
  items: FAQItem[];
};

const FAQ_CATEGORIES: FAQCategory[] = [
  {
    id: 'human',
    title: '人用微壓氧艙',
    items: [
      {
        question: '氧艙的操作壓力及氧濃度為何？',
        answer:
          '設備正常操作壓力為 10–13 kPa（相對環境壓力），採先加壓、後供氧的運行方式，啟動後約 15 分鐘可達艙內 30% 氧濃度。實際數值依設備設定及使用條件而異。',
      },
      {
        question: '單人與雙人主機有什麼不同？',
        answer:
          '單人主機（1V1）搭配一個艙體；雙人主機（1V2）搭配兩個艙體，並配置兩組獨立製氧系統，可依場域需求選擇。',
      },
      {
        question: '艙內是否配置空調系統？',
        answer:
          '設備搭載專利水冷空調與空氣循環系統，無須額外配置外接冷氣管線，提升使用期間的舒適度。',
      },
      {
        question: '艙內沙發如何清潔與維護？',
        answer:
          '沙發採用耐磨、抗抓皮革材質，並附有兩組防潑水沙發套，便於日常替換與清潔。清潔及消毒方式請依原廠操作指引。',
      },
    ],
  },
  {
    id: 'pet',
    title: '寵物高壓氧艙',
    items: [
      {
        question: '寵物氧艙具備哪些主要功能？',
        answer:
          '整合高壓氧、ICU 照護支援、分子篩自主製氧、恆溫控制及多波段光療功能，工作壓力可於 1.1–2.0 ATA 範圍內設定。',
      },
      {
        question: '高壓氧與 ICU 照護功能有什麼不同？',
        answer:
          '高壓氧著重於加壓環境下的氧氣支持；ICU 則著重於供氧與環境管理。使用模式、參數及時間應依設備操作規範與獸醫師評估安排。',
      },
      {
        question: '上下兩個艙體可以同時使用嗎？',
        answer:
          '雙層艙體採獨立控制設計，可依不同動物體型及照護需求安排使用，實際同步運行模式依設備設定為準。',
      },
    ],
  },
  {
    id: 'rfid',
    title: 'RFID 晶片與讀卡機',
    items: [
      {
        question: '一般晶片與溫感晶片有什麼不同？',
        answer:
          '一般晶片提供動物身分識別功能；溫感晶片則額外整合溫度感測功能，須搭配相容讀卡機使用。',
      },
      {
        question: '讀卡機是否支援充電與資料傳輸？',
        answer:
          '手持式讀卡機內建可充電電池，支援 USB 充電及資料傳輸，並依型號提供識別碼與溫度資訊讀取功能。',
      },
    ],
  },
  {
    id: 'service',
    title: '安裝與售後服務',
    items: [
      {
        question: '氧艙安裝需要準備哪些條件？',
        answer:
          '人用氧艙須準備適當的安裝空間、獨立 110V 電源及穩定網路，無須額外配置外部供氧管線。寵物氧艙的安裝條件依設備型號及現場配置確認。設備安裝完成後，將提供操作教育訓練。',
      },
      {
        question: '為什麼設備需要連接網路？',
        answer:
          '人用氧艙的網路連線主要用於設備管理、運行狀態掌握、訂閱方案管理及遠端故障排查，協助提升售後服務效率。',
      },
      {
        question: '氧艙需要定期更換耗材或保養嗎？',
        answer:
          '氧艙採用內建分子篩製氧系統，無須定期補充氧氣鋼瓶或購買供氧耗材。日常清潔、設備檢查及必要維護依原廠指引執行，並提供保固與售後技術支援。',
      },
      {
        question: '是否提供租賃、買斷及客製化服務？',
        answer:
          '提供設備買斷及租賃合作方案，亦可依場域需求評估企業識別（CI）客製化服務，相關條件及最低訂購量請洽客服。',
      },
      {
        question: '是否可以參觀或體驗實際設備？',
        answer:
          '歡迎聯繫客服，我們可依產品類型及合作場域安排設備參觀、操作展示或體驗。',
      },
    ],
  },
];

export default function CustomerServiceFAQ() {
  const [activeCategory, setActiveCategory] = useState('human');
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const currentCategory =
    FAQ_CATEGORIES.find(
      (category) => category.id === activeCategory
    ) ?? FAQ_CATEGORIES[0];

  const handleCategoryChange = (id: string) => {
    setActiveCategory(id);
    setOpenIndex(null);
  };

  return (
    <div className="overflow-hidden rounded-md border border-[#DCE5DF] bg-white">

      {/* FAQ category navigation */}
      <div
        aria-label="常見問題分類"
        className="
          grid grid-cols-2
          divide-x divide-y divide-[#DCE5DF]
          border-b border-[#DCE5DF]
          md:grid-cols-4 md:divide-y-0
        "
      >
        {FAQ_CATEGORIES.map((category) => {
          const isActive = category.id === activeCategory;

          return (
            <button
              key={category.id}
              type="button"
              aria-pressed={isActive}
              onClick={() => handleCategoryChange(category.id)}
              className={`
                relative px-3 py-4
                text-[14px] font-medium leading-relaxed
                transition-colors duration-200
                sm:px-5 sm:py-5 sm:text-[15px]
                ${
                  isActive
                    ? 'bg-[#EDF3EF] text-[#0C3028]'
                    : 'bg-white text-[#64736B] hover:bg-[#F5F7F5] hover:text-[#0C3028]'
                }
              `}
            >
              {category.title}

              {isActive && (
                <span
                  aria-hidden="true"
                  className="
                    absolute inset-x-0 bottom-0
                    h-[2px] bg-[#557D6C]
                  "
                />
              )}
            </button>
          );
        })}
      </div>

      {/* FAQ content */}
      <div
        key={currentCategory.id}
        className="px-5 sm:px-8 lg:px-10"
      >
        {currentCategory.items.map((item, index) => {
          const isOpen = openIndex === index;

          const questionId =
            `faq-${currentCategory.id}-${index}`;

          const answerId = `${questionId}-answer`;

          return (
            <div
              key={item.question}
              className="
                border-b border-[#E1E8E3]
                last:border-b-0
              "
            >
              <h3>
                <button
                  id={questionId}
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={answerId}
                  onClick={() =>
                    setOpenIndex(isOpen ? null : index)
                  }
                  className="
                    group flex w-full items-center
                    justify-between gap-5
                    py-5 text-left
                    sm:py-6
                  "
                >
                  <span
                    className={`
                      text-[15px] font-medium
                      leading-[1.7] sm:text-base
                      ${
                        isOpen
                          ? 'text-[#0C3028]'
                          : 'text-[#33443D] group-hover:text-[#557D6C]'
                      }
                    `}
                  >
                    {item.question}
                  </span>

                  <PlusIcon
                    aria-hidden="true"
                    className={`
                      h-5 w-5 shrink-0
                      text-[#557D6C]
                      transition-transform duration-200
                      motion-reduce:transition-none
                      ${isOpen ? 'rotate-45' : ''}
                    `}
                  />
                </button>
              </h3>

              <div
                id={answerId}
                aria-labelledby={questionId}
                hidden={!isOpen}
                className="pb-6 pr-6 sm:pr-10"
              >
                <p
                  className="
                    max-w-5xl text-[14px]
                    leading-[1.95] text-[#64736B]
                    sm:text-[15px]
                  "
                >
                  {item.answer}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}