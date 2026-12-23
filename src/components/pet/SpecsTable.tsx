'use client';

import { useState } from 'react';

import {
  PET_OXY_CONTENT,
  PET_OXY_SPEC_GROUPS,
  PET_OXY_SPEC_CATEGORIES,
  type SpecGroup,
} from '@/data/regional/products/pet-oxy';

// ==================================================
// REGIONAL DATA
// ==================================================

const SPEC_GROUPS = PET_OXY_SPEC_GROUPS;

const CATEGORY_LABELS = PET_OXY_SPEC_CATEGORIES;

const CONTENT = PET_OXY_CONTENT.specifications;

// ==================================================
// SHARED STYLES
// ==================================================

const CONTAINER =
  'mx-auto w-full max-w-7xl px-6 sm:px-8 lg:px-12';

// 桌面版左右欄位配置
const COLUMNS = [
  [0, 2],
  [1, 3],
];

// ==================================================
// SPECIFICATION GROUP
// ==================================================

function SpecificationGroup({
  group,
  index,
}: {
  group: SpecGroup;
  index: number;
}) {
  return (
    <div id={`spec-group-${index}`}>

      {/* Group Heading */}

      <div
        className="
          border-b border-[#DCE5DF]
          bg-[#EDF3EF] px-4 py-3.5
          sm:px-5
        "
      >

        <h3
          id={`spec-heading-${index}`}
          className="
            text-[15px] font-semibold
            text-[#0C3028] sm:text-base
          "
        >
          {group.title}
        </h3>

        <p className="mt-1 text-xs text-[#64736B]">
          {group.en}
        </p>

      </div>

      {/* Specification Table */}

      <table
        aria-labelledby={`spec-heading-${index}`}
        className="
          w-full table-fixed
          border-collapse text-left
        "
      >

        <colgroup>
          <col className="w-[39%]" />
          <col />
        </colgroup>

        <tbody>

          {group.items.map((item) => (
            <tr
              key={item.label}
              className="
                border-b border-[#E1E8E3]
                last:border-b-0
                transition-colors
                hover:bg-[#F5F8F6]
              "
            >

              <th
                scope="row"
                className="
                  break-words
                  border-r border-[#E1E8E3]
                  px-4 py-3.5 align-middle
                  text-[14px] font-medium
                  leading-[1.65] text-[#33443D]
                  sm:px-5 sm:text-[15px]
                "
              >
                {item.label}
              </th>

              <td
                className={`
                  break-words
                  px-4 py-3.5 align-middle
                  text-[14px] leading-[1.65]
                  tabular-nums
                  sm:px-5 sm:text-[15px]
                  ${
                    item.highlight
                      ? 'font-semibold text-[#0C3028]'
                      : 'font-normal text-[#64736B]'
                  }
                `}
              >
                {item.value}
              </td>

            </tr>
          ))}

        </tbody>

      </table>

    </div>
  );
}

// ==================================================
// MAIN COMPONENT
// ==================================================

export default function SpecsTable() {
  const [activeGroup, setActiveGroup] = useState(0);

  return (
    <section
      id="specifications"
      className="
        scroll-mt-28
        border-y border-[#E1E8E3]
        bg-[#F5F7F5] py-12
        font-sans sm:py-14 lg:py-16
      "
    >

      <div className={CONTAINER}>

        {/* Section Heading */}

        <div className="flex items-center gap-3">

          <span
            aria-hidden="true"
            className="h-px w-7 shrink-0 bg-[#557D6C]"
          />

          <p
            className="
              text-[11px] font-semibold uppercase
              tracking-[0.2em] text-[#557D6C]
              sm:text-xs
            "
          >
            Technical Specifications
          </p>

        </div>

        <h2
          className="
            mt-4 text-[30px] font-semibold
            leading-[1.4] tracking-tight
            text-[#0C3028]
            sm:text-[36px] lg:text-[40px]
          "
        >
          {CONTENT.title}
        </h2>

        {/* ==========================================
            MOBILE CATEGORY NAVIGATION
        ========================================== */}

        <div
          role="group"
          aria-label={CONTENT.categoryLabel}
          className="
            mt-6 grid grid-cols-2 gap-2
            sm:grid-cols-4 lg:hidden
          "
        >

          {CATEGORY_LABELS.map((label, index) => (
            <button
              key={label}
              type="button"
              aria-pressed={activeGroup === index}
              aria-controls={`spec-group-${index}`}
              onClick={() => setActiveGroup(index)}
              className={`
                rounded-sm border px-3 py-2.5
                text-sm font-medium
                transition-colors
                focus-visible:outline
                focus-visible:outline-2
                focus-visible:outline-offset-2
                focus-visible:outline-[#557D6C]
                ${
                  activeGroup === index
                    ? 'border-[#0C3028] bg-[#0C3028] text-white'
                    : 'border-[#DCE5DF] bg-white text-[#557D6C] hover:bg-[#EDF3EF]'
                }
              `}
            >
              {label}
            </button>
          ))}

        </div>

        {/* ==========================================
            TWO-COLUMN SPECIFICATIONS
        ========================================== */}

        <div
          className="
            mt-4 overflow-hidden rounded-md
            border border-[#DCE5DF] bg-white
            lg:mt-8 lg:grid lg:grid-cols-2
          "
        >

          {COLUMNS.map((column, columnIndex) => (
            <div
              key={columnIndex}
              className={`
                min-w-0 lg:block
                ${
                  column.includes(activeGroup)
                    ? 'block'
                    : 'hidden'
                }
                ${
                  columnIndex === 1
                    ? 'lg:border-l lg:border-[#DCE5DF]'
                    : ''
                }
              `}
            >

              {column.map((index, position) => (
                <div
                  key={index}
                  className={`
                    lg:block
                    ${
                      activeGroup === index
                        ? 'block'
                        : 'hidden'
                    }
                    ${
                      position > 0
                        ? 'lg:border-t lg:border-[#DCE5DF]'
                        : ''
                    }
                  `}
                >

                  <SpecificationGroup
                    group={SPEC_GROUPS[index]}
                    index={index}
                  />

                </div>
              ))}

            </div>
          ))}

        </div>

      </div>

    </section>
  );
}