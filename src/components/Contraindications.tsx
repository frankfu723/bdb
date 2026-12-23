import {
  ExclamationTriangleIcon,
  ShieldCheckIcon,
  InformationCircleIcon,
  ArrowUpRightIcon,
} from '@heroicons/react/24/outline';

import {
  CONTRAINDICATIONS_CONTENT,
  ABSOLUTE_CONTRAINDICATIONS,
  PRECAUTIONS,
} from '@/data/regional/contraindications';

export default function Contraindications() {
  const {
    heading,
    absolute,
    precautions,
    human,
    pet,
    notice,
  } = CONTRAINDICATIONS_CONTENT;

  return (
    <section className="bg-white py-16 font-sans sm:py-20 lg:py-24">

      <div className="mx-auto w-full max-w-7xl px-6 sm:px-8 lg:px-12">

        {/* ==========================================
            SECTION HEADING
        ========================================== */}

        <div className="max-w-3xl">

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
              {heading.eyebrow}
            </p>

          </div>

          <h2
            className="
              mt-5 text-[30px] font-semibold
              leading-[1.4] tracking-tight
              text-[#0C3028]
              sm:text-[36px] lg:text-[40px]
            "
          >
            {heading.title}
          </h2>

          <p
            className="
              mt-5 text-base leading-[1.95]
              text-[#64736B] sm:text-[17px]
            "
          >
            {heading.description}
          </p>

        </div>

        {/* ==========================================
            SAFETY INFORMATION CARDS
        ========================================== */}

        <div
          className="
            mt-10 grid grid-cols-1
            items-start gap-6
            lg:mt-12
            lg:grid-cols-[0.85fr_1.4fr]
            lg:gap-8
          "
        >

          {/* ======================================
              ABSOLUTE CONTRAINDICATIONS
          ====================================== */}

          <article
            className="
              overflow-hidden rounded-md
              border border-[#E8D5D5]
              bg-white
            "
          >

            {/* Card Header */}

            <div
              className="
                flex items-center gap-4
                border-b border-[#E8D5D5]
                bg-[#FCF3F3]
                px-6 py-6 sm:px-8
              "
            >

              <div
                className="
                  flex h-12 w-12 shrink-0
                  items-center justify-center
                  rounded-md border border-[#E8D5D5]
                  bg-white text-[#A34B4B]
                "
              >

                <ExclamationTriangleIcon
                  aria-hidden="true"
                  className="h-6 w-6"
                />

              </div>

              <div className="min-w-0">

                <h3
                  className="
                    text-[22px] font-semibold
                    tracking-tight text-[#963F3F]
                  "
                >
                  {absolute.title}
                </h3>

                <p
                  className="
                    mt-1.5 text-[12px]
                    leading-relaxed text-[#A66B6B]
                  "
                >
                  {absolute.en}
                </p>

              </div>

            </div>

            {/* Card Content */}

            <div className="p-6 sm:p-8">

              <p
                className="
                  text-[14px] leading-[1.9]
                  text-[#64736B]
                "
              >
                {absolute.description}
              </p>

              <div className="mt-6 space-y-5">

                {ABSOLUTE_CONTRAINDICATIONS.map((item) => (
                  <div
                    key={item.title}
                    className="
                      rounded-sm
                      border border-[#E8D5D5]
                      bg-[#FCF7F7]
                      p-5
                    "
                  >

                    <div className="flex items-start gap-3">

                      <span
                        aria-hidden="true"
                        className="
                          mt-2.5 h-1.5 w-1.5
                          shrink-0 rounded-full
                          bg-[#A34B4B]
                        "
                      />

                      <div className="min-w-0">

                        <h4
                          className="
                            text-[18px] font-semibold
                            leading-relaxed text-[#963F3F]
                          "
                        >
                          {item.title}
                        </h4>

                        <p
                          className="
                            mt-1.5 text-xs
                            leading-relaxed text-[#A66B6B]
                          "
                        >
                          {item.en}
                        </p>

                        <p
                          className="
                            mt-4 text-[14px]
                            leading-[1.9]
                            text-[#64736B]
                          "
                        >
                          {item.desc}
                        </p>

                      </div>

                    </div>

                  </div>
                ))}

              </div>

              <div
                className="
                  mt-6 border-t border-[#E8D5D5]
                  pt-5
                "
              >

                <p
                  className="
                    text-[14px] font-medium
                    leading-[1.9] text-[#963F3F]
                  "
                >
                  {absolute.notice}
                </p>

              </div>

            </div>

          </article>

          {/* ======================================
              PRECAUTIONS & MEDICAL ASSESSMENT
          ====================================== */}

          <article
            className="
              overflow-hidden rounded-md
              border border-[#DCE5DF]
              bg-white
            "
          >

            {/* Card Header */}

            <div
              className="
                flex items-center gap-4
                border-b border-[#DCE5DF]
                bg-[#F1F5F2]
                px-6 py-6 sm:px-8
              "
            >

              <div
                className="
                  flex h-12 w-12 shrink-0
                  items-center justify-center
                  rounded-md border border-[#DCE5DF]
                  bg-white text-[#557D6C]
                "
              >

                <ShieldCheckIcon
                  aria-hidden="true"
                  className="h-6 w-6"
                />

              </div>

              <div className="min-w-0">

                <h3
                  className="
                    text-[22px] font-semibold
                    tracking-tight text-[#0C3028]
                  "
                >
                  {precautions.title}
                </h3>

                <p
                  className="
                    mt-1.5 text-[12px]
                    leading-relaxed text-[#557D6C]
                  "
                >
                  {precautions.en}
                </p>

              </div>

            </div>

            {/* Card Content */}

            <div className="p-6 sm:p-8">

              <p
                className="
                  text-[14px] leading-[1.9]
                  text-[#64736B]
                "
              >
                {precautions.description}
              </p>

              {/* Precautions List */}

              <ul className="mt-6 divide-y divide-[#E8EDE9]">

                {PRECAUTIONS.map((item, index) => (
                  <li
                    key={item}
                    className="
                      flex items-start gap-4
                      py-4 first:pt-0 last:pb-0
                    "
                  >

                    <span
                      aria-hidden="true"
                      className="
                        mt-0.5 w-6 shrink-0
                        text-[11px] font-medium
                        tabular-nums text-[#71867A]
                      "
                    >
                      {String(index + 1).padStart(2, '0')}
                    </span>

                    <span
                      className="
                        text-[15px] leading-[1.8]
                        text-[#33443D]
                      "
                    >
                      {item}
                    </span>

                  </li>
                ))}

              </ul>

            </div>

          </article>

        </div>

        {/* ==========================================
            HUMAN & PET SAFETY NOTICE
        ========================================== */}

        <div
          className="
            mt-8 grid grid-cols-1
            gap-5 md:grid-cols-2
            lg:gap-8
          "
        >

          {[human, pet].map((item) => (
            <div
              key={item.en}
              className="
                rounded-md border border-[#E1E8E3]
                bg-[#F8FAF8] p-6 sm:p-7
              "
            >

              <p
                className="
                  text-[11px] font-semibold uppercase
                  tracking-[0.15em] text-[#557D6C]
                "
              >
                {item.en}
              </p>

              <h3
                className="
                  mt-3 text-xl font-semibold
                  tracking-tight text-[#0C3028]
                "
              >
                {item.title}
              </h3>

              <p
                className="
                  mt-4 text-[15px] leading-[1.95]
                  text-[#64736B]
                "
              >
                {item.description}
              </p>

            </div>
          ))}

        </div>

        {/* ==========================================
            IMPORTANT NOTICE
        ========================================== */}

        <div
          className="
            mt-8 flex items-start gap-4
            rounded-md border border-[#DCE5DF]
            bg-[#F1F5F2]
            p-5 sm:p-7
          "
        >

          <InformationCircleIcon
            aria-hidden="true"
            className="
              mt-0.5 h-6 w-6 shrink-0
              text-[#557D6C]
            "
          />

          <div className="min-w-0">

            <h3
              className="
                text-base font-semibold
                text-[#0C3028]
              "
            >
              {notice.title}
            </h3>

            {notice.paragraphs.map((paragraph, index) => (
              <p
                key={index}
                className="
                  mt-3 text-[14px] leading-[1.95]
                  text-[#64736B]
                  sm:text-[15px]
                "
              >
                {paragraph}
              </p>
            ))}

            <a
              href={notice.reference.href}
              target="_blank"
              rel="noopener noreferrer"
              className="
                group mt-5 inline-flex items-center
                gap-2 text-[13px] font-medium
                text-[#557D6C]
                transition-colors
                hover:text-[#0C3028]
              "
            >

              {notice.reference.title}

              <ArrowUpRightIcon
                aria-hidden="true"
                className="h-3.5 w-3.5 shrink-0"
              />

            </a>

          </div>

        </div>

      </div>

    </section>
  );
}