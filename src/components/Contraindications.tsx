
import {
  ExclamationTriangleIcon,
  ShieldCheckIcon,
  InformationCircleIcon,
  ArrowUpRightIcon,
} from '@heroicons/react/24/outline';

const ABSOLUTE_CONTRAINDICATIONS = [
  {
    title: '未經治療的氣胸',
    en: 'Untreated Pneumothorax',
    desc: '加壓與減壓過程可能使氣胸惡化，造成嚴重風險。',
  },
];

const PRECAUTIONS = [
  '嚴重或尚未控制的氣喘、慢性阻塞性肺病（COPD）',
  '肺炎、急性呼吸道感染或其他肺部疾病',
  '癲癇病史或尚未控制的神經系統疾病',
  '嚴重心臟衰竭或不穩定的心血管疾病',
  '近期接受眼部、胸腔或耳部手術',
  '耳部損傷或耳咽管功能異常',
  '血糖控制不佳的糖尿病',
  '嚴重焦慮或幽閉恐懼症',
  '懷孕期間',
  '發燒或急性感染',
  '血壓尚未穩定控制',
  '正在接受特殊藥物治療或其他醫療處置',
];

export default function Contraindications() {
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
              Safety &amp; Precautions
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
            禁忌症與使用注意事項
          </h2>

          <p
            className="
              mt-5 text-base leading-[1.95]
              text-[#64736B] sm:text-[17px]
            "
          >
            使用氧艙設備前，應充分了解自身健康狀況、
            設備適用條件及相關安全限制。
            如有特殊健康狀況，請事先諮詢專業人員。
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
                  絕對禁忌症
                </h3>

                <p
                  className="
                    mt-1.5 text-[12px]
                    leading-relaxed text-[#A66B6B]
                  "
                >
                  Absolute Contraindications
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
                依人體醫療高壓氧治療相關文獻，
                以下情況屬於絕對禁忌症：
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
                  如已知或懷疑有上述情況，
                  請勿自行使用氧艙設備，
                  並應儘速尋求專業醫療評估。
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
                  須事先評估的情況
                </h3>

                <p
                  className="
                    mt-1.5 text-[12px]
                    leading-relaxed text-[#557D6C]
                  "
                >
                  Precautions &amp; Medical Assessment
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
                如有以下健康狀況或特殊使用需求，
                應先暫緩自行使用，
                並由專業人員評估是否適合使用氧艙設備。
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

          {/* Human Oxygen Chamber */}

          <div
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
              Human Oxygen Systems
            </p>

            <h3
              className="
                mt-3 text-xl font-semibold
                tracking-tight text-[#0C3028]
              "
            >
              人用微壓氧艙
            </h3>

            <p
              className="
                mt-4 text-[15px] leading-[1.95]
                text-[#64736B]
              "
            >
              本公司人用微壓氧艙定位為健康管理設備。
              使用前應確認自身健康狀況及產品適用條件。
              如有疾病、特殊病史或正在接受醫療處置，
              應先諮詢合格醫師。
            </p>

          </div>

          {/* Pet Oxygen Chamber */}

          <div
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
              Veterinary Oxygen Systems
            </p>

            <h3
              className="
                mt-3 text-xl font-semibold
                tracking-tight text-[#0C3028]
              "
            >
              寵物高壓氧艙
            </h3>

            <p
              className="
                mt-4 text-[15px] leading-[1.95]
                text-[#64736B]
              "
            >
              動物的生理條件、疾病狀況及設備適用性
              與人體有所不同，不應直接套用人體禁忌症分類。
              實際使用條件、操作參數與照護方式，
              應由獸醫師依動物個別狀況進行評估。
            </p>

          </div>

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
              重要安全提醒
            </h3>

            <p
              className="
                mt-3 text-[14px] leading-[1.95]
                text-[#64736B]
                sm:text-[15px]
              "
            >
              上述內容為一般安全資訊及人體高壓氧治療文獻參考，
              並非完整的醫療禁忌症清單，
              亦不代表本公司所有氧艙設備的正式使用規範。
              實際適用性應依個別產品操作手冊、
              設備安全要求及醫師或獸醫師的專業評估為準。
            </p>

            <p
              className="
                mt-3 text-[14px] leading-[1.95]
                text-[#64736B]
              "
            >
              如使用過程中出現明顯不適、呼吸困難
              或其他異常情況，應依設備安全程序停止使用，
              並尋求適當的專業協助。
            </p>

            <a
              href="https://www.ncbi.nlm.nih.gov/books/NBK557661/"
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
              參考資料：Hyperbaric Oxygen Therapy Contraindications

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
