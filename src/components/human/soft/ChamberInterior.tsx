import Image from 'next/image';

import {
  HUMAN_SOFT_INTERIOR,
} from '@/data/regional/products/human-soft';

export default function ChamberInterior() {
  return (
    <section
      id="chamber-interior"
      aria-labelledby="chamber-interior-title"
      className="scroll-mt-32"
    >
      {/* SECTION HEADER */}

      <div className="mb-8 md:mb-12">

        <h2
          id="chamber-interior-title"
          className="
            text-2xl
            font-semibold
            tracking-tight
            text-[#0C3028]
            md:text-3xl
          "
        >
          {HUMAN_SOFT_INTERIOR.title}
        </h2>

      </div>

      {/* INTERIOR FEATURES */}

      <div
        className="
          grid
          grid-cols-1
          gap-x-7
          gap-y-10
          sm:grid-cols-2
          lg:grid-cols-3
          lg:gap-x-8
          lg:gap-y-12
        "
      >
        {HUMAN_SOFT_INTERIOR.features.map(
          (feature) => (
            <article
              key={feature.image}
              className="min-w-0"
            >
              {/* PRODUCT IMAGE */}

              <div
                className="
                  relative
                  aspect-[4/3]
                  w-full
                  overflow-hidden
                  rounded-lg
                  bg-[#F4F5F4]
                "
              >
                <Image
                  src={feature.image}
                  alt={feature.alt}
                  fill
                  sizes="
                    (max-width: 639px) 100vw,
                    (max-width: 1023px) 50vw,
                    360px
                  "
                  className="object-contain"
                />
              </div>

              {/* PRODUCT TITLE */}

              <h3
                className="
                  mt-5
                  text-lg
                  font-semibold
                  tracking-tight
                  text-[#0C3028]
                  md:text-xl
                "
              >
                {feature.title}
              </h3>

              {/* PRODUCT DESCRIPTION */}

              <p
                className="
                  mt-3
                  text-sm
                  leading-relaxed
                  text-neutral-600
                  md:text-base
                  md:leading-7
                "
              >
                {feature.desc}
              </p>

            </article>
          ),
        )}
      </div>
    </section>
  );
}