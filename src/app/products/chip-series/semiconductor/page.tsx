import { IS_CHINA } from '@/config/site';
import { CN_SEMICONDUCTOR } from '@/data/regional/products/cn-rfid';
import ChinaSemiconductorPage from './ChinaSemiconductorPage';

import type { Metadata } from 'next';

import {
  SEMICONDUCTOR_CONTENT,
  SEMICONDUCTOR_SOLUTIONS,
} from '@/data/regional/products/semiconductor';

export const metadata: Metadata = IS_CHINA
  ? CN_SEMICONDUCTOR.metadata
  : SEMICONDUCTOR_CONTENT.metadata;

export default function SemiChipPage() {
  if (IS_CHINA) return <ChinaSemiconductorPage />;

  const {
    hero,
    solutions,
    performance,
  } = SEMICONDUCTOR_CONTENT;

  return (
    <div className="w-full">

      <section className="max-w-6xl mx-auto px-6 pt-10 sm:pt-14">

        {/* ==========================================
            PAGE HEADER
        ========================================== */}

        <h1 className="font-sans text-4xl text-green-900 text-center font-semibold tracking-wide">
          {hero.title}
        </h1>

        <p className="text-gray-600 text-center mt-3">
          {hero.description}
        </p>

        {/* ==========================================
            FEATURE TAGS
        ========================================== */}

        <div className="mt-6 flex flex-wrap gap-2 justify-center">

          {hero.tags.map((tag) => (
            <span
              key={tag}
              className="text-xs sm:text-sm px-3 py-1 rounded-full bg-gray-50 text-gray-700 border border-gray-200"
            >
              {tag}
            </span>
          ))}

        </div>

        {/* ==========================================
            SOLUTION MODULES
        ========================================== */}

        <div className="py-10 sm:py-12">

          <h2 className="font-sans text-2xl text-green-900 font-semibold">
            {solutions.title}
          </h2>

          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8">

            {SEMICONDUCTOR_SOLUTIONS.map((product) => (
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

          {/* ==========================================
              PERFORMANCE HIGHLIGHTS
          ========================================== */}

          <div className="mt-10 border border-gray-200 rounded-2xl p-6 bg-gray-50">

            <h3 className="font-sans text-xl text-green-900 font-semibold">
              {performance.title}
            </h3>

            <ul className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-3 text-gray-700 leading-relaxed">

              {performance.items.map((item) => (
                <li key={item}>
                  ● {item}
                </li>
              ))}

            </ul>

          </div>

        </div>

      </section>

    </div>
  );
}