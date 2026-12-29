import { CN_AUTO_CHIP } from '@/data/regional/products/cn-rfid';
import {
  RfidPageHeading,
  RfidProductPhoto,
  RfidSection,
  RfidSectionHeading,
} from '@/components/products/RfidProductShowcase';

export default function ChinaAutoChipPage() {
  const content = CN_AUTO_CHIP;

  return (
    <div className="w-full bg-white font-sans text-[#33443D]">
      <RfidSection className="!pb-5">
        <RfidPageHeading {...content} />
      </RfidSection>

      <RfidSection className="!pt-5">
        <RfidSectionHeading title="产品系列" />
        <div className="grid items-stretch gap-6 lg:grid-cols-2 lg:gap-8">
          {content.groups.map((group, index) => (
            <article
              key={group.title}
              className="flex min-w-0 flex-col overflow-hidden rounded-2xl border border-[#DCE5DF] bg-white"
            >
              <RfidProductPhoto
                photo={group}
                sizes="(max-width: 1023px) 90vw, (max-width: 1279px) 44vw, 600px"
                preload={index === 0}
              />
              <div className="flex-1 border-t border-[#E8EDE9] p-5 sm:p-7">
                <p className="text-sm text-[#557D6C]">{group.en}</p>
                <h3 className="mt-2 text-2xl font-semibold text-[#0C3028]">
                  {group.title}
                </h3>
                <dl className="mt-5 divide-y divide-[#E1E8E3]">
                  {group.products.map((product) => (
                    <div key={product.title} className="py-4 first:pt-0 last:pb-0">
                      <dt className="font-semibold text-[#0C3028]">{product.title}</dt>
                      <dd className="mt-2 text-sm leading-7 text-[#64736B]">
                        {product.description}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </article>
          ))}
        </div>
      </RfidSection>

      <RfidSection className="border-t border-[#E1E8E3] bg-[#F5F8F6]">
        <RfidSectionHeading title="应用领域" />
        <div className="grid gap-5 sm:grid-cols-3">
          {content.applications.map((item) => (
            <article key={item.title} className="min-w-0 border-t border-[#B8CDC2] pt-4">
              <h3 className="text-lg font-semibold text-[#0C3028]">{item.title}</h3>
              <p className="mt-2 text-sm leading-7 text-[#64736B]">{item.description}</p>
            </article>
          ))}
        </div>
      </RfidSection>
    </div>
  );
}
