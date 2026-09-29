'use client';

export default function MainContent() {
  /** ===== 核心亮點 ===== */
  const highlights = [
    {
      value: '2.0 ATA',
      label: '最高工作壓力',
    },
    {
      value: '20+',
      label: '實際落地場域',
    },
    {
      value: '免耗材',
      label: '環境空氣直接製氧',
    },
    {
      value: '450–1100 nm',
      label: '整合式光療波段',
    },
  ];

  /** ===== 核心優勢 ===== */
  const features = [
    {
      number: '01',
      eyebrow: 'INTEGRATED SYSTEM',
      title: '核心功能整合於單一設備',
      desc: '將製氧、加壓、溫度控制、安全管理與光療功能整合，簡化設備配置與日常操作。',
    },
    {
      number: '02',
      eyebrow: 'FLEXIBLE CHAMBER DESIGN',
      title: '雙層獨立艙體，使用更彈性',
      desc: '可依不同寵物體型、照護需求與現場排程安排使用，提高場域空間與設備運用效率。',
    },
    {
      number: '03',
      eyebrow: 'COMFORT & SAFETY',
      title: '兼顧穩定、安全與舒適',
      desc: '透過恆溫控制與多重洩壓機制，維持穩定的艙內環境，也降低日常操作負擔。',
    },
  ];

  /** ===== 適用場域 ===== */
  const venues = [
    '動物醫院／診所',
    '動物復健中心',
    '寵物照護中心',
    '寵物住宿場域',
    '犬舍／貓舍',
    '其他動物相關專業場域',
  ];

  /** ===== 波長 ===== */
  const WL_MIN = 450;
  const WL_MAX = 1100;

  const bands = [
    {
      key: 'blue',
      name: '藍光',
      start: 450,
      end: 495,
      gradient: 'from-sky-400 to-sky-600',
    },
    {
      key: 'red',
      name: '紅光',
      start: 630,
      end: 700,
      gradient: 'from-rose-400 to-rose-600',
    },
    {
      key: 'nir',
      name: '近紅外光',
      start: 700,
      end: 1100,
      gradient: 'from-amber-400 to-amber-700',
    },
  ] as const;

  const pct = (nm: number) =>
    ((nm - WL_MIN) / (WL_MAX - WL_MIN)) * 100;

  /** ===== 光療說明 ===== */
  const therapies = [
    {
      title: '藍光',
      wavelength: '450–495 nm',
      desc: '作為整合式光源的一部分，可依實際使用情境與照護流程進行設定。',
    },
    {
      title: '紅光',
      wavelength: '630–700 nm',
      desc: '常見於光生物調節相關應用，可依專業評估搭配既有照護流程使用。',
    },
    {
      title: '近紅外光',
      wavelength: '700–1,100 nm',
      desc: '較長波長可作為光療系統的延伸功能，依實際需求設定照射方式與時間。',
    },
  ];

  /** ===== 使用情況 FAQ ===== */
  const suitability = [
    {
      question: '術後、創傷或傷口恢復期間可以評估使用嗎？',
      answer:
        '高壓氧可依動物的傷口、組織狀況與既有治療計畫，作為輔助照護方式之一。若涉及手術後或創傷治療，應由獸醫師依個別病況評估適用性、壓力與療程安排。',
    },
    {
      question: '神經系統或缺氧相關狀況可以評估嗎？',
      answer:
        '部分涉及神經系統、組織缺氧或循環狀況的個案，臨床上可能評估高壓氧作為整體治療計畫中的輔助方式。實際使用須由獸醫師依病因與臨床狀況判斷。',
    },
    {
      question: '高齡動物或復健期間適合嗎？',
      answer:
        '高齡、恢復期或正在進行復健的動物，可依身體狀況與照護目的評估是否適合使用。若動物本身具有慢性疾病或其他健康問題，應先由獸醫師進行評估。',
    },
    {
      question: '一般健康寵物也可以使用嗎？',
      answer:
        '設備亦可依場域與照護需求規劃使用，但高壓環境並非所有動物都適合。若涉及健康狀況、疾病或特定生理條件，仍應先由獸醫師確認是否適合。',
    },
    {
      question: '每隻動物的壓力與使用時間都一樣嗎？',
      answer:
        '不一定。實際壓力、時間與使用頻率應依動物體型、狀況、使用目的及專業評估進行設定，不建議以固定療程套用所有動物。',
    },
  ];

  return (
    <section className="mt-10 md:mt-16 mb-14 md:mb-20">

      {/* ===== Intro ===== */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 text-center">
        <h2 className="text-3xl md:text-5xl font-serif font-semibold text-green-900 leading-tight mb-5">
          超越氧氣供給，
          <br className="hidden md:block" />
          為毛孩打造全方位的專業高壓氧療護方案
        </h2>

        <p className="text-gray-600 text-base md:text-lg leading-relaxed max-w-3xl mx-auto">
          將加壓、製氧、溫度控制、安全管理與光療整合於單一設備，
          為不同動物相關場域提供更完整且易於導入的氧療解決方案。
        </p>
      </div>

      {/* ===== Highlights ===== */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 mt-10 md:mt-14">
        <div className="grid grid-cols-2 md:grid-cols-4 border-y border-gray-200">
          {highlights.map((item) => (
            <div
              key={item.label}
              className="text-center px-3 py-6 md:py-8 border-gray-200
                         odd:border-r md:border-r
                         md:last:border-r-0"
            >
              <div className="text-xl md:text-3xl font-semibold text-green-900">
                {item.value}
              </div>

              <div className="text-xs md:text-sm text-gray-500 mt-2">
                {item.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ===== 核心產品價值 ===== */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 mt-16 md:mt-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">

          {/* ===== 左側品牌主張 ===== */}
          <div className="lg:col-span-5">
            <p className="text-sm font-semibold tracking-[0.14em] text-green-700 mb-3">
              WHY BDB
            </p>

            <h3 className="text-3xl md:text-4xl font-serif font-semibold text-green-900 leading-tight mb-6">
              從單一設備，
              <br className="hidden lg:block" />
              到完整的動物氧艙系統
            </h3>

            <p className="text-gray-600 text-sm md:text-base leading-relaxed max-w-md">
              BDB 將高壓氧所需的核心機能整合於單一設備，
              減少額外設備配置與複雜操作，
              讓不同動物相關場域都能更容易評估與導入。
            </p>
          </div>

          {/* ===== 右側三大價值 ===== */}
          <div className="lg:col-span-7 border-t border-gray-200">
            {features.map((item) => (
              <div
                key={item.title}
                className="grid grid-cols-[48px_1fr] md:grid-cols-[64px_1fr] gap-3 md:gap-5 py-7 md:py-9 border-b border-gray-200"
              >
                <div>
                  <span className="text-xs md:text-sm font-medium text-green-700">
                    {item.number}
                  </span>
                </div>

                <div>
                  <p className="text-[10px] md:text-xs font-semibold tracking-[0.14em] text-gray-400 mb-2">
                    {item.eyebrow}
                  </p>

                  <h4 className="text-xl md:text-2xl font-serif font-semibold text-green-900 mb-3">
                    {item.title}
                  </h4>

                  <p className="text-gray-600 text-sm md:text-base leading-relaxed max-w-xl">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>

      {/* ===== 適用場域 ===== */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 mt-16 md:mt-24">
        <div className="bg-green-50/70 rounded-2xl px-6 py-8 md:px-10 md:py-10">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold tracking-[0.14em] text-green-700 mb-3">
              BUILT FOR ANIMAL CARE
            </p>

            <h3 className="text-2xl md:text-3xl font-serif font-semibold text-green-900 mb-4">
              不侷限於單一場域
            </h3>

            <p className="text-gray-600 leading-relaxed mb-7">
              只要具備適合的設備空間、電力與操作管理條件，
              即可依不同服務模式評估設備配置與導入方式。
              涉及疾病治療或醫療用途時，仍應由獸醫專業人員進行評估。
            </p>
          </div>

          <div className="flex flex-wrap gap-2.5">
            {venues.map((venue) => (
              <span
                key={venue}
                className="bg-white border border-green-100 text-green-900 text-sm px-4 py-2 rounded-full"
              >
                {venue}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* ===== 光療 ===== */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 mt-16 md:mt-24">
        <div className="text-center max-w-3xl mx-auto mb-8">
          <p className="text-sm font-semibold tracking-[0.14em] text-green-700 mb-3">
            INTEGRATED PHOTOTHERAPY
          </p>

          <h3 className="text-2xl md:text-4xl font-serif font-semibold text-green-900 mb-3">
            不只高壓氧，也整合光療系統
          </h3>

          <p className="text-gray-500 text-sm md:text-base leading-relaxed">
            將不同波段光源整合於設備中，
            可依實際場域與照護需求搭配使用。
          </p>
        </div>

        {/* ===== 光療波長示意圖：手機 ===== */}
        <div className="block sm:hidden">
          <div className="mx-auto w-full max-w-[360px] rounded-xl bg-white p-3">
            <div className="flex flex-col overflow-hidden rounded-lg bg-gray-100">
              {bands.map((b) => (
                <div
                  key={b.key}
                  className={`h-16 flex items-center justify-center bg-gradient-to-r ${b.gradient}`}
                >
                  <div className="text-white font-semibold leading-tight text-[11px] text-center">
                    <div>{b.name}</div>
                    <div className="opacity-95 text-[10px]">
                      {b.start}–{b.end} nm
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-2 text-center text-xs text-gray-500">
              波長 Wavelength (nm)
            </div>
          </div>
        </div>

        {/* ===== 光療波長示意圖：桌機 ===== */}
        <div className="hidden sm:block overflow-x-auto">
          <div className="relative sm:min-w-[720px] md:min-w-[880px] w-full bg-white p-4 md:p-8">

            <div className="relative h-16 md:h-24 rounded-lg bg-gray-100 overflow-hidden">
              {bands.map((b) => {
                const left = pct(b.start);
                const width = pct(b.end) - pct(b.start);

                return (
                  <div
                    key={b.key}
                    className="absolute top-0 h-full select-none"
                    style={{
                      left: `${left}%`,
                      width: `${width}%`,
                    }}
                  >
                    <div
                      className={`h-full w-full bg-gradient-to-r ${b.gradient} opacity-90`}
                    />

                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="text-center text-white font-semibold text-xs md:text-sm">
                        <div>{b.name}</div>
                        <div className="opacity-90 text-[10px] md:text-xs">
                          {b.start}–{b.end} nm
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-4 relative h-12">
              {[450, 500, 600, 700, 900, 1100].map((t) => (
                <div
                  key={t}
                  className="absolute -translate-x-1/2"
                  style={{ left: `${pct(t)}%` }}
                >
                  <div className="w-px h-4 bg-gray-300 mx-auto" />
                  <div className="text-xs md:text-sm text-gray-500 mt-1">
                    {t}
                  </div>
                </div>
              ))}
            </div>

            <div className="text-center text-sm text-gray-500">
              波長 Wavelength (nm)
            </div>
          </div>
        </div>

        {/* ===== 波段說明 ===== */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 mt-5">
          {therapies.map((item) => (
            <div
              key={item.title}
              className="border-t border-gray-200 pt-5"
            >
              <div className="flex items-baseline justify-between gap-3 mb-3">
                <h4 className="font-serif text-xl font-semibold text-green-900">
                  {item.title}
                </h4>

                <span className="text-xs font-medium text-green-700">
                  {item.wavelength}
                </span>
              </div>

              <p className="text-gray-600 text-sm leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* ===== 是否適合 ===== */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 mt-16 md:mt-24">
        <div className="text-center mb-8 md:mb-10">
          <p className="text-sm font-semibold tracking-[0.14em] text-green-700 mb-3">
            SUITABILITY
          </p>

          <h3 className="text-2xl md:text-4xl font-serif font-semibold text-green-900 mb-3">
            我的貓狗適合高壓氧嗎？
          </h3>

          <p className="text-gray-500 text-sm md:text-base leading-relaxed max-w-2xl mx-auto">
            每隻動物的身體狀況與使用目的不同。
            以下整理常見評估情況，涉及醫療用途時，
            應由獸醫師依個別狀況判斷。
          </p>
        </div>

        <div className="border-t border-gray-200">
          {suitability.map((item) => (
            <details
              key={item.question}
              className="group border-b border-gray-200"
            >
              <summary className="flex items-center justify-between gap-4 cursor-pointer list-none py-5 md:py-6">
                <span className="font-serif text-base md:text-xl font-semibold text-green-900">
                  {item.question}
                </span>

                <span className="relative w-5 h-5 shrink-0">
                  <span className="absolute left-0 top-1/2 w-5 h-px bg-green-800" />
                  <span className="absolute left-1/2 top-0 h-5 w-px bg-green-800 transition-transform group-open:rotate-90 group-open:opacity-0" />
                </span>
              </summary>

              <div className="pb-5 md:pb-6 pr-8 md:pr-12">
                <p className="text-gray-600 text-sm md:text-base leading-relaxed">
                  {item.answer}
                </p>
              </div>
            </details>
          ))}
        </div>

        <p className="text-xs md:text-sm text-gray-400 mt-6 text-center leading-relaxed">
          本頁內容為一般性產品與照護資訊，
          不取代獸醫師之診斷、治療或臨床判斷。
        </p>
      </div>
    </section>
  );
}