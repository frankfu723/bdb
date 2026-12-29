'use client';

import Image from 'next/image';
import { useId, useState } from 'react';

import {
  PET_OXY_PRODUCT_IMAGES,
  PET_OXY_CONTROL_CONTENT,
  PET_OXY_CONTROL_GROUPS,
} from '@/data/regional/products/pet-oxy';

// ==================================================
// INTELLIGENT DUAL-CHAMBER CONTROL
// ==================================================

export default function ControlInterface() {
  const [activeIndex, setActiveIndex] = useState(0);

  const panelId = useId();

  const content = PET_OXY_CONTROL_CONTENT;

  const activeGroup = PET_OXY_CONTROL_GROUPS[activeIndex];

  return (
    <section className="w-full font-sans">

      {/* ==========================================
          SECTION HEADER
      ========================================== */}

      <div className="mx-auto mb-8 max-w-3xl text-center">

        <p className="
          mb-3 text-xs font-semibold
          tracking-[0.14em] text-green-700
          sm:text-sm
        ">
          {content.eyebrow}
        </p>

        <h2 className="
          text-3xl font-semibold
          leading-tight text-[#0C3028]
          md:text-4xl
        ">
          {content.title}
        </h2>

        <p className="
          mt-4 text-sm leading-7
          text-gray-600 md:text-base
        ">
          {content.description}
        </p>

      </div>

      {/* ==========================================
          LAYER 1
          CONTROL INTERFACE IMAGE
      ========================================== */}

      <div className="mx-auto w-full max-w-4xl">

        <div className="
          relative aspect-video w-full
          overflow-hidden rounded-2xl
          bg-[#F5F6F5]
        ">

          <Image
            src={PET_OXY_PRODUCT_IMAGES.control}
            alt={content.title}
            fill
            unoptimized
            sizes="(max-width: 1023px) 100vw, 896px"
            className="object-contain"
          />

        </div>

      </div>

      {/* ==========================================
          LAYER 2
          INTERACTIVE FUNCTION DESCRIPTION
      ========================================== */}

      <div className="
        mx-auto mt-7 w-full max-w-5xl
        md:mt-10
      ">

        {/* ========================================
            FUNCTION NAVIGATION
        ======================================== */}

        <div
          role="group"
          aria-label={content.navigationLabel}
          className="
            mb-5 grid grid-cols-2 gap-2
            md:grid-cols-5 md:gap-3
          "
        >

          {PET_OXY_CONTROL_GROUPS.map((group, index) => {
            const isActive = activeIndex === index;

            return (
              <button
                key={group.id}
                type="button"
                aria-pressed={isActive}
                aria-controls={panelId}
                onClick={() => setActiveIndex(index)}
                className={`
                  rounded-xl border
                  px-3 py-3.5

                  text-center text-sm
                  font-medium leading-6

                  transition-colors duration-200
                  md:px-4 md:py-4 md:text-base

                  focus-visible:outline
                  focus-visible:outline-2
                  focus-visible:outline-offset-2
                  focus-visible:outline-[#557D6C]

                  ${
                    index === PET_OXY_CONTROL_GROUPS.length - 1
                      ? 'col-span-2 md:col-span-1'
                      : ''
                  }

                  ${
                    isActive
                      ? 'border-[#557D6C] bg-[#E8F1EB] text-[#0C3028]'
                      : 'border-[#DCE5DF] bg-white text-gray-500 hover:border-[#A5BBAE] hover:bg-[#F7F9F7] hover:text-[#0C3028]'
                  }
                `}
              >
                {group.tab}
              </button>
            );
          })}

        </div>

        {/* ========================================
            STABLE HEIGHT CONTENT AREA
        ======================================== */}

        <div
          id={panelId}
          role="region"
          aria-label={activeGroup.title}
          aria-live="polite"
          className="grid grid-cols-1"
        >

          {PET_OXY_CONTROL_GROUPS.map((group, index) => {
            const isActive = activeIndex === index;

            return (
              <div
                key={group.id}
                aria-hidden={!isActive}
                className={`
                  col-start-1 row-start-1
                  min-w-0

                  ${
                    isActive
                      ? 'visible'
                      : 'invisible pointer-events-none'
                  }
                `}
              >

                {/* CATEGORY TITLE */}

                <h3 className="
                  mb-4 text-xl font-semibold
                  leading-snug text-[#0C3028]
                  md:mb-5 md:text-2xl
                ">
                  {group.title}
                </h3>

                {/* ==================================
                    FUNCTION CARDS
                ================================== */}

                <dl className="
                  grid grid-cols-1 gap-3
                  md:grid-cols-2 md:gap-4
                ">

                  {group.items.map((item, itemIndex) => {

                    const isLastOddItem =
                      group.items.length % 2 !== 0 &&
                      itemIndex === group.items.length - 1;

                    return (
                      <div
                        key={item.title}
                        className={`
                          min-w-0 rounded-xl
                          border border-[#DCE5DF]
                          bg-white
                          p-5 md:p-6

                          ${
                            isLastOddItem
                              ? 'md:col-span-2'
                              : ''
                          }
                        `}
                      >

                        <dt className="
                          flex items-start gap-3
                          text-base font-semibold
                          leading-6 text-[#0C3028]
                          md:text-[17px]
                        ">

                          <span
                            aria-hidden="true"
                            className="
                              mt-[9px] h-1.5 w-1.5
                              shrink-0 rounded-full
                              bg-[#557D6C]
                            "
                          />

                          <span>
                            {item.title}
                          </span>

                        </dt>

                        <dd className="
                          mt-3 text-sm leading-7
                          text-[#64736B]
                          md:text-[15px]
                        ">
                          {item.desc}
                        </dd>

                      </div>
                    );
                  })}

                </dl>

              </div>
            );
          })}

        </div>

      </div>

    </section>
  );
}