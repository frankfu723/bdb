import { IS_CHINA } from '@/config/site';
import { CN_AUTO_CHIP } from '@/data/regional/products/cn-rfid';
import ChinaAutoChipPage from './ChinaAutoChipPage';

import {
  AUTO_CHIP_CONTENT,
  AUTO_CHIP_PRODUCTS,
  AUTO_CHIP_APPLICATIONS,
} from '@/data/regional/products/auto-chip';

export const metadata = IS_CHINA
  ? CN_AUTO_CHIP.metadata
  : AUTO_CHIP_CONTENT.metadata;

const CONTENT = AUTO_CHIP_CONTENT;

export default function AutoChipPage() {
  if (IS_CHINA) return <ChinaAutoChipPage />;

  return (
    <div className="w-full">

      <section className="max-w-6xl mx-auto px-6 pt-10 sm:pt-14">

        {/* HERO */}

        <h1 className="font-sans text-4xl text-green-900 text-center font-semibold tracking-wide">
          {CONTENT.hero.title}
        </h1>

        <p className="text-gray-600 text-center mt-3">
          {CONTENT.hero.description}
        </p>

        {/* PRODUCT TAGS */}

        <div className="mt-6 flex flex-wrap gap-2 justify-center">

          {CONTENT.hero.tags.map((tag) => (
            <span
              key={tag}
              className="text-xs sm:text-sm px-3 py-1 rounded-full bg-gray-50 text-gray-700 border border-gray-200"
            >
              {tag}
            </span>
          ))}

        </div>

        {/* PRODUCT COLLECTION */}

        <div className="py-10 sm:py-12">

          <h2 className="font-sans text-2xl text-green-900 font-semibold">
            {CONTENT.products.title}
          </h2>

          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">

            {AUTO_CHIP_PRODUCTS.map((product) => (
              <article
                key={product.name}
                className="border border-gray-200 p-5 bg-white hover:shadow-md transition rounded-2xl"
              >

                <h3 className="font-sans text-lg text-green-900 font-semibold">
                  {product.name}
                </h3>

                <p className="text-sm text-gray-700 mt-2 leading-relaxed">
                  {product.desc}
                </p>

                <ul className="mt-3 text-sm text-gray-600 space-y-1">

                  {product.spec.map((spec) => (
                    <li key={spec}>
                      ‧ {spec}
                    </li>
                  ))}

                </ul>

              </article>
            ))}

          </div>

        </div>

        {/* APPLICATIONS & SERVICES */}

        <div className="py-10 sm:py-12 border-t border-gray-100">

          <h2 className="font-sans text-2xl text-green-900 font-semibold">
            {CONTENT.applications.title}
          </h2>

          <ul className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3 text-gray-700 leading-relaxed">

            {AUTO_CHIP_APPLICATIONS.map((application) => (
              <li key={application}>
                ● {application}
              </li>
            ))}

          </ul>

        </div>

      </section>

    </div>
  );
}