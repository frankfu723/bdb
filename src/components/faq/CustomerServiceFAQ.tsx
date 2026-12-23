'use client';

import { useState } from 'react';
import { PlusIcon } from '@heroicons/react/24/outline';

import {
  FAQ_CONTENT,
  FAQ_CATEGORIES,
} from '@/data/regional/faq';

export default function CustomerServiceFAQ() {
  const [activeCategory, setActiveCategory] =
    useState(FAQ_CATEGORIES[0].id);

  const [openIndex, setOpenIndex] =
    useState<number | null>(null);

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

      {/* ==========================================
          FAQ CATEGORY NAVIGATION
      ========================================== */}

      <div
        role="group"
        aria-label={FAQ_CONTENT.categoryLabel}
        className="
          grid grid-cols-2
          divide-x divide-y divide-[#DCE5DF]
          border-b border-[#DCE5DF]
          md:grid-cols-4 md:divide-y-0
        "
      >

        {FAQ_CATEGORIES.map((category) => {
          const isActive =
            category.id === activeCategory;

          return (
            <button
              key={category.id}
              type="button"
              aria-pressed={isActive}
              onClick={() =>
                handleCategoryChange(category.id)
              }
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

      {/* ==========================================
          FAQ CONTENT
      ========================================== */}

      <div
        key={currentCategory.id}
        className="px-5 sm:px-8 lg:px-10"
      >

        {currentCategory.items.map((item, index) => {
          const isOpen = openIndex === index;

          const questionId =
            `faq-${currentCategory.id}-${index}`;

          const answerId =
            `${questionId}-answer`;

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