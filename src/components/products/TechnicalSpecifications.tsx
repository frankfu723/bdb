import type { ReactNode } from 'react';

import { IS_CHINA } from '@/config/site';

import type {
  SpecificationGroup,
} from '@/data/regional/products/oxygen-specifications';

// ==================================================
// REGIONAL TEXT
// ==================================================

const TEXT = {
  title: IS_CHINA ? '技术规格' : '技術規格',

  pending: IS_CHINA ? '待确认' : '待確認',
};

// ==================================================
// PROPS
// ==================================================

type Props = {
  groups: SpecificationGroup[];

  id?: string;

  className?: string;

  overview?: ReactNode;
};

// ==================================================
// SHARED TECHNICAL SPECIFICATIONS
// ==================================================

export default function TechnicalSpecifications({
  groups,

  id = 'specifications',

  className = '',

  overview,
}: Props) {

  const validGroups = groups.filter(
    (group) => group.items.length > 0,
  );

  if (validGroups.length === 0) {
    return null;
  }

  return (
    <section
      id={id}
      className={`
        mx-auto w-full max-w-6xl
        scroll-mt-36
        py-10 font-sans sm:py-12

        ${className}
      `}
    >

      {/* ==========================================
          SECTION HEADING
      ========================================== */}

      <div className="mb-7 md:mb-9">

        <div className="flex items-center gap-3">

          <span
            aria-hidden="true"
            className="h-px w-7 shrink-0 bg-[#557D6C]"
          />

          <p className="
            text-xs font-semibold uppercase
            tracking-[0.2em] text-[#557D6C]
          ">
            Technical Specifications
          </p>

        </div>

        <h2 className="
          mt-4 text-3xl font-semibold
          leading-tight tracking-tight
          text-[#0C3028] md:text-4xl
        ">
          {TEXT.title}
        </h2>

      </div>

      {overview && <div className="mb-5 md:mb-6">{overview}</div>}

      {/* ==========================================
          SPECIFICATION GRID
      ========================================== */}

      <div className="
        grid grid-cols-1 items-start
        gap-4

        md:grid-cols-2 md:gap-5
        xl:gap-6
      ">

        {validGroups.map((group) => (

          <section
            key={group.id}
            className="
              min-w-0 overflow-hidden
              rounded-xl
              border border-[#DCE5DF]
              bg-white
            "
          >

            {/* ====================================
                GROUP HEADING
            ==================================== */}

            <div className="
              flex items-center gap-3
              border-b border-[#D6E3DA]
              bg-[#E5EEE9]
              px-5 py-4
              sm:px-6
            ">

              <span
                aria-hidden="true"
                className="
                  h-4 w-[3px] shrink-0
                  rounded-full bg-[#557D6C]
                "
              />

              <h3 className="
                text-base font-semibold
                leading-6 text-[#0C3028]
                sm:text-lg
              ">
                {group.title}
              </h3>

            </div>

            {/* ====================================
                SPECIFICATION ITEMS
            ==================================== */}

            <dl className="divide-y divide-[#E1E8E3]">

              {group.items.map((item, rowIndex) => {

                const modelValues = Array.isArray(item.value)
                  ? item.value
                  : null;

                const hasMultipleModels =
                  modelValues !== null &&
                  modelValues.length > 1;

                const valueClassName = `
                  whitespace-pre-line
                  break-words
                  text-sm leading-6
                  tabular-nums

                  ${
                    item.highlight
                      ? 'font-semibold text-[#0C3028]'
                      : 'text-[#64736B]'
                  }
                `;

                return (

                  <div
                    key={`${item.label}-${rowIndex}`}
                    className={`
                      px-5 py-3.5
                      sm:px-6 sm:py-4

                      ${
                        hasMultipleModels
                          ? 'space-y-3'
                          : `
                            grid
                            grid-cols-[minmax(0,2fr)_minmax(0,3fr)]
                            items-start gap-3
                            sm:gap-4
                          `
                      }
                    `}
                  >

                    {/* SPECIFICATION LABEL */}

                    <dt className="
                      min-w-0 break-words
                      text-sm font-medium
                      leading-6 text-[#0C3028]
                    ">
                      {item.label}
                    </dt>

                    {/* SPECIFICATION VALUE */}

                    <dd className="min-w-0">

                      {modelValues !== null ? (

                        modelValues.length > 0 ? (

                          <div
                            className={`
                              grid gap-x-4 gap-y-3

                              ${
                                modelValues.length === 1
                                  ? 'grid-cols-1'

                                  : modelValues.length === 2
                                    ? 'grid-cols-2'

                                    : 'grid-cols-2 sm:grid-cols-3'
                              }
                            `}
                          >

                            {modelValues.map((model) => (

                              <div
                                key={model.model}
                                className="
                                  min-w-0
                                  border-l-2
                                  border-[#D6E3DA]
                                  pl-3
                                "
                              >

                                {/* MODEL NAME */}

                                <p className="
                                  mb-1 break-words
                                  text-xs font-semibold
                                  leading-5
                                  text-[#557D6C]
                                ">
                                  {model.model}
                                </p>

                                {/* MODEL VALUE */}

                                <p className={valueClassName}>
                                  {model.value ?? TEXT.pending}
                                </p>

                              </div>

                            ))}

                          </div>

                        ) : (

                          <p className={valueClassName}>
                            {TEXT.pending}
                          </p>

                        )

                      ) : (

                        <p className={valueClassName}>
                        {typeof item.value === 'string'
                            ? item.value
                            : TEXT.pending}
                        </p>

                      )}

                    </dd>

                  </div>

                );
              })}

            </dl>

          </section>

        ))}

      </div>

    </section>
  );
}