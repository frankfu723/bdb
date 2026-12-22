import ContactSection from '@/components/ContactSection';
import ProductCarousel from '@/components/ProductCarousel';
import ProductImage from './ProductImage';

export const metadata = {
  title: '寵物芯片｜RFID 識別與溫感晶片｜BDB International',
  description:
    'BDB 寵物晶片識別系列，涵蓋一般 RFID 晶片注射器、溫感晶片注射器及兩種功能規格的手持式讀卡機，提供完整動物識別與資訊管理方案。',
};

const PRODUCTS = [
  {
    number: '01',
    name: '一般晶片注射器',
    en: 'RFID Microchip Syringe',
    images: [
      '/images/products/pet/standard.png',
      '/images/products/pet/standard_close.png',
      '/images/products/pet/package_back.png',
    ],
    desc: '整合 RFID 身分識別晶片與一次性注射器，提供兩種晶片尺寸，適用於寵物登記、動物醫療與日常身分管理。',
    specifications: [
      {
        size: '1.4 × 10 mm',
        application: '適用於家寵及特寵',
      },
      {
        size: '2.12 × 12 mm',
        application: '適用於大型寵物',
      },
    ],
    features: [
      'RFID 動物身分識別',
      '20 支／盒標準包裝',
    ],
  },
  {
    number: '02',
    name: '溫感晶片注射器',
    en: 'Temperature Sensing Microchip',
    images: [
      '/images/products/pet/temperature.png',
      '/images/products/pet/temperature_close.png',
      '/images/products/pet/package_back.png',
    ],
    desc: '結合 RFID 身分識別與溫度感測功能，搭配識別溫感型讀卡機可取得晶片識別碼與溫度資訊，搭配溫度偵測型讀卡機則可單獨讀取溫度資訊。',
    specifications: [
      {
        size: '1.4 × 10 mm',
        application: '僅提供此尺寸規格',
      },
    ],
    features: [
      'RFID 識別與溫度感測',
      '搭配相容溫感讀卡機',
      '20 支／盒標準包裝',
    ],
  },
];

const READER_IMAGES = [
  '/images/products/pet/reader.png',
  '/images/products/pet/reader_package_front.png',
  '/images/products/pet/reader_package_back.png',
];

const READER_MODELS = [
  {
    name: '識別溫感型',
    en: 'RFID & Temperature Reader',
    id: true,
    temperature: true,
    desc: '同步讀取識別碼與溫度資訊',
  },
  {
    name: '溫度偵測型',
    en: 'Temperature Reader',
    id: false,
    temperature: true,
    desc: '僅讀取溫感晶片的溫度資訊',
  },
];

const APPLICATIONS = [
  {
    number: '01',
    title: '動物醫療',
    en: 'Veterinary Care',
    desc: '晶片識別、個體核對與診療管理。',
  },
  {
    number: '02',
    title: '寵物登記',
    en: 'Pet Identification',
    desc: '建立專屬識別資訊與身分管理。',
  },
  {
    number: '03',
    title: '收容與照護',
    en: 'Animal Management',
    desc: '動物識別、日常照護與紀錄管理。',
  },
  {
    number: '04',
    title: '溫度資訊管理',
    en: 'Temperature Monitoring',
    desc: '透過相容設備讀取溫感晶片資訊。',
  },
];

function SectionHeading({
  eyebrow,
  title,
  desc,
}: {
  eyebrow: string;
  title: string;
  desc?: string;
}) {
  return (
    <div className="max-w-4xl">
      <p className="font-sans text-xs font-medium uppercase tracking-[0.18em] text-gray-500">
        {eyebrow}
      </p>

      <h2 className="mt-4 font-sans text-2xl font-semibold tracking-wide text-green-900 sm:text-3xl">
        {title}
      </h2>

      {desc && (
        <p className="mt-5 text-pretty text-base leading-8 text-gray-600 sm:text-lg">
          {desc}
        </p>
      )}
    </div>
  );
}

export default function PetChipPage() {
  return (
    <main className="w-full overflow-hidden bg-white font-sans">

      {/* HERO */}
      <section className="mx-auto max-w-7xl px-6 pb-12 pt-14 sm:px-8 sm:pb-16 sm:pt-20 lg:px-12">
        <div className="mx-auto max-w-4xl text-center">
          <p className="font-sans text-xs font-medium uppercase tracking-[0.22em] text-gray-500 sm:text-sm">
            BDB / RFID SOLUTIONS
          </p>

          <h1 className="mt-5 font-sans text-4xl font-semibold tracking-wide text-green-900 sm:text-5xl">
            寵物芯片
          </h1>

          <p className="mt-5 font-sans text-lg font-medium tracking-wide text-gray-700 sm:text-xl">
            RFID 晶片與讀取設備
          </p>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-gray-600 sm:text-lg">
            從動物身分識別到溫度資訊讀取，
            整合晶片注射器與手持式設備，
            提供完整且便利的動物識別方案。
          </p>
        </div>

        <div className="mt-10 flex flex-wrap justify-center gap-x-8 gap-y-3 border-y border-gray-100 py-5 text-sm font-medium text-gray-600 sm:text-base">
          <span>RFID 身分識別</span>
          <span className="hidden text-gray-300 sm:inline">/</span>
          <span>溫度感測</span>
          <span className="hidden text-gray-300 sm:inline">/</span>
          <span>手持式讀取設備</span>
        </div>
      </section>

      {/* PRODUCT SHOWCASE */}
      <section
        id="products"
        className="mx-auto max-w-7xl px-6 pb-20 sm:px-8 lg:px-12"
      >
        <div className="mb-10 sm:mb-14">
          <SectionHeading
            eyebrow="PRODUCT COLLECTION"
            title="產品系列"
            desc="一般與溫感晶片注射器，搭配兩種功能規格的手持式讀卡機，滿足動物識別與溫度資訊管理需求。"
          />
        </div>

        <div className="space-y-16 sm:space-y-24 lg:space-y-32">
          {PRODUCTS.map((product, index) => (
            <article
              key={product.number}
              className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12"
            >
              <div
                className={`lg:col-span-7 ${
                  index % 2 === 1 ? 'lg:order-2' : ''
                }`}
              >
                <ProductCarousel
                  images={product.images}
                  title={product.name}
                  sizes="(max-width: 1024px) 100vw, 60vw"
                  className="aspect-[5/4] sm:aspect-[6/4] lg:aspect-[5/4]"
                  priority={index === 0}
                />
              </div>

              <div
                className={`lg:col-span-5 ${
                  index % 2 === 1 ? 'lg:order-1' : ''
                }`}
              >
                <div className="max-w-lg">
                  <span className="font-sans text-sm font-medium tracking-[0.15em] text-gray-500">
                    {product.number} / RFID SERIES
                  </span>

                  <h3 className="mt-5 font-sans text-2xl font-semibold tracking-wide text-green-900 sm:text-3xl">
                    {product.name}
                  </h3>

                  <p className="mt-3 font-sans text-sm text-gray-500 sm:text-base">
                    {product.en}
                  </p>

                  <div className="my-7 h-px w-14 bg-green-800/40" />

                  <p className="text-base leading-8 text-gray-700 sm:text-lg">
                    {product.desc}
                  </p>

                  {/* MICROCHIP SPECIFICATIONS */}
                  {product.specifications && (
                    <div className="mt-8">
                      <p className="mb-4 text-sm font-medium tracking-wide text-gray-500">
                        晶片規格 / SPECIFICATIONS
                      </p>

                      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                        {product.specifications.map((spec) => (
                          <div
                            key={spec.size}
                            className="rounded-xl border border-green-900/10 bg-[#F7F9F7] px-4 py-5"
                          >
                            <p className="text-lg font-semibold text-green-900 sm:text-xl">
                              {spec.size}
                            </p>

                            <p className="mt-2 text-sm leading-6 text-gray-600">
                              {spec.application}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="mt-8 space-y-4">
                    {product.features.map((feature) => (
                      <div
                        key={feature}
                        className="flex items-center gap-3 text-base text-gray-700"
                      >
                        <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-green-800" />
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </article>
          ))}

          {/* RFID READER */}
          <article className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-7">
              <ProductCarousel
                images={READER_IMAGES}
                title="BDB 手持式 RFID 讀卡機"
                sizes="(max-width: 1024px) 100vw, 60vw"
                className="aspect-[5/4] sm:aspect-[6/4] lg:aspect-[5/4]"
              />
            </div>

            <div className="lg:col-span-5">
              <div className="max-w-lg">
                <span className="font-sans text-sm font-medium tracking-[0.15em] text-gray-500">
                  03 / RFID READER
                </span>

                <h3 className="mt-5 font-sans text-2xl font-semibold tracking-wide text-green-900 sm:text-3xl">
                  手持式讀卡機
                </h3>

                <p className="mt-3 font-sans text-sm text-gray-500 sm:text-base">
                  Handheld RFID Reader
                </p>

                <div className="my-7 h-px w-14 bg-green-800/40" />

                <p className="text-base leading-8 text-gray-700 sm:text-lg">
                  提供識別溫感型與溫度偵測型兩種規格，
                  分別支援識別碼與溫度讀取，以及單獨溫度讀取。
                  搭配相容晶片，靈活應用於不同識別與管理情境。
                </p>

                <div className="mt-8 space-y-4">
                  {[
                    '兩種功能規格：識別溫感型／溫度偵測型',
                    '內建可充電電池',
                    'USB 充電與資料傳輸',
                  ].map((feature) => (
                    <div
                      key={feature}
                      className="flex items-center gap-3 text-base text-gray-700"
                    >
                      <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-green-800" />
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </article>
        </div>
      </section>

      {/* READER COMPARISON */}
      <section className="bg-[#F7F9F7] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
          <SectionHeading
            eyebrow="READER CONFIGURATIONS"
            title="讀卡機功能比較"
            desc="依照識別碼與溫度資訊的讀取需求，選擇合適的設備規格。"
          />

          <div className="mt-10 overflow-hidden rounded-2xl border border-gray-200 bg-white">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] border-collapse text-left">
                <thead>
                  <tr className="border-b border-gray-200 bg-gray-50">
                    <th className="w-[48%] px-6 py-6 font-sans text-base font-semibold text-green-900 sm:px-8">
                      讀卡機規格
                    </th>

                    <th className="px-5 py-6 text-center font-sans text-base font-semibold text-green-900">
                      識別碼
                    </th>

                    <th className="px-5 py-6 text-center font-sans text-base font-semibold text-green-900">
                      溫度資訊
                    </th>
                  </tr>
                </thead>

                <tbody>
                  {READER_MODELS.map((model) => (
                    <tr
                      key={model.name}
                      className="border-b border-gray-100 last:border-b-0"
                    >
                      <td className="px-6 py-6 sm:px-8">
                        <p className="font-sans text-lg font-semibold text-green-900">
                          {model.name}
                        </p>

                        <p className="mt-1 text-sm text-gray-500">
                          {model.en}
                        </p>

                        <p className="mt-2 text-base leading-7 text-gray-600">
                          {model.desc}
                        </p>
                      </td>

                      <td className="px-5 py-6 text-center">
                        <span
                          className={`text-xl font-semibold ${
                            model.id
                              ? 'text-green-800'
                              : 'text-gray-300'
                          }`}
                        >
                          {model.id ? '✓' : '—'}
                        </span>
                      </td>

                      <td className="px-5 py-6 text-center">
                        <span
                          className={`text-xl font-semibold ${
                            model.temperature
                              ? 'text-green-800'
                              : 'text-gray-300'
                          }`}
                        >
                          {model.temperature ? '✓' : '—'}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <p className="mt-5 text-sm leading-7 text-gray-500">
            溫度讀取功能須搭配相容的溫感晶片。
            兩款讀卡機均支援 USB 充電與資料傳輸。
          </p>
        </div>
      </section>

      {/* PACKAGING */}
      <section className="mx-auto max-w-7xl px-6 py-20 sm:px-8 sm:py-24 lg:px-12">
        <div className="grid items-center gap-9 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-7">
            <ProductImage
              src="/images/products/pet/packaging.png"
              alt="BDB 寵物晶片注射器標準出貨包裝"
              sizes="(max-width: 1024px) 100vw, 60vw"
              className="aspect-[5/4] sm:aspect-[6/4]"
            />
          </div>

          <div className="lg:col-span-5">
            <p className="font-sans text-xs font-medium uppercase tracking-[0.18em] text-gray-500">
              STANDARD PACKAGING
            </p>

            <h2 className="mt-5 font-sans text-2xl font-semibold tracking-wide text-green-900 sm:text-3xl">
              標準化產品包裝
            </h2>

            <p className="mt-6 text-base leading-8 text-gray-700 sm:text-lg">
              一般晶片與溫感晶片注射器均採標準盒裝，
              方便產品清點、庫存管理與批量採購。
            </p>

            <div className="mt-9 flex items-end gap-3">
              <span className="font-sans text-5xl font-semibold leading-none text-green-900 sm:text-6xl">
                20
              </span>

              <span className="pb-1 font-sans text-lg font-medium text-green-900">
                支／盒
              </span>
            </div>

            <div className="mt-8 h-px w-full bg-gray-100" />

            <p className="mt-5 text-sm leading-7 text-gray-500">
              一般晶片與溫感晶片注射器每盒均為 20 支。
            </p>
          </div>
        </div>
      </section>

      {/* TECHNICAL OVERVIEW */}
<section className="border-y border-gray-100 py-14 sm:py-16">
  <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
    <p className="mb-8 font-sans text-xs font-medium uppercase tracking-[0.18em] text-gray-500">
      PRODUCT OVERVIEW
    </p>

    <div className="grid grid-cols-2 gap-x-7 gap-y-9 lg:grid-cols-4 lg:gap-10">
      {[
        {
          label: '識別技術',
          value: 'RFID',
        },
        {
          label: '一般晶片規格',
          value: '2 種尺寸',
        },
        {
          label: '溫感晶片規格',
          value: '1 種尺寸',
        },
        {
          label: '讀卡設備',
          value: '2 種功能規格',
        },
      ].map((item) => (
        <div key={item.label}>
          <p className="font-sans text-base text-gray-600">
            {item.label}
          </p>

          <p className="mt-3 font-sans text-xl font-semibold text-green-900 sm:text-2xl">
            {item.value}
          </p>
        </div>
      ))}
    </div>

    <p className="mt-8 text-sm leading-7 text-gray-500">
      一般晶片提供 1.4 × 10 mm（適用於家寵及特寵）與
      2.12 × 12 mm（適用於大型寵物）兩種規格；
      溫感晶片僅提供 1.4 × 10 mm 規格。
    </p>
  </div>
</section>

      {/* APPLICATIONS */}
      <section className="mx-auto max-w-7xl px-6 py-20 sm:px-8 sm:py-24 lg:px-12">
        <SectionHeading
          eyebrow="APPLICATIONS"
          title="應用領域"
          desc="從動物醫療到日常識別管理，提供多元場域所需的晶片與讀取設備。"
        />

        <div className="mt-12 grid gap-x-8 gap-y-9 sm:grid-cols-2 lg:grid-cols-4">
          {APPLICATIONS.map((item) => (
            <div
              key={item.number}
              className="min-w-0 border-t border-gray-200 pt-6"
            >
              <span className="font-sans text-sm font-medium text-gray-500">
                {item.number}
              </span>

              <h3 className="mt-5 font-sans text-xl font-semibold tracking-wide text-green-900">
                {item.title}
              </h3>

              <p className="mt-2 text-sm text-gray-500">
                {item.en}
              </p>

              <p className="mt-5 text-balance text-base leading-8 text-gray-600">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* CONTACT */}
      <ContactSection />
    </main>
  );
}