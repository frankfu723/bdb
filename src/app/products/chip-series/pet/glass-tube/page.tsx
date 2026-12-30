import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { ArrowLeftIcon } from '@heroicons/react/24/outline';

import { COMPANY_NAME } from '@/config/site';
import { CN_PET_GLASS } from '@/data/regional/products/cn-rfid';
import { CN_RFID_ACCESSORIES_HREF, CN_TEMPERATURE_GLASS } from '@/data/regional/products/cn-rfid-catalog';
import { RfidCatalogFeature } from '@/components/products/RfidCatalogGrid';
import { PET_GLASS_TUBE } from '@/data/regional/products/pet-chip';
import {
  RfidCardGrid,
  RfidPageHeading,
  RfidProductPhoto,
  RfidSection,
  RfidSectionHeading,
} from '@/components/products/RfidProductShowcase';

export const metadata: Metadata = {
  title: `宠物玻璃管｜RFID Glass Transponder｜${COMPANY_NAME}`,
  description: '宠物 RFID 玻璃管芯片、温度传感型玻璃管、精密线圈组件、封装及包装形式。',
  // 保留原有索引策略；确认完整规格后再决定是否开放索引。
  robots: {
    index: false,
    follow: true,
  },
};

export default function GlassTubePage() {
  if (!PET_GLASS_TUBE) notFound();

  const product = PET_GLASS_TUBE;

  return (
    <div className="w-full bg-white font-sans text-[#33443D]">
      <RfidSection>
        <nav aria-label="当前位置" className="mb-7 flex flex-wrap items-center gap-3 text-sm text-[#64736B]">
          <Link href="/" className="hover:text-[#0C3028]">首页</Link>
          <span aria-hidden="true">/</span>
          <Link href="/products/chip-series/pet" className="hover:text-[#0C3028]">宠物芯片</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page" className="font-medium text-[#0C3028]">{product.name}</span>
        </nav>

        <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
          <RfidProductPhoto
            photo={CN_PET_GLASS.photos[0]}
            sizes="(max-width: 1023px) 90vw, (max-width: 1279px) 44vw, 600px"
            preload
            className="rounded-2xl border border-[#E1E8E3]"
          />

          <div>
            <RfidPageHeading
              title={product.name}
              subtitle={product.en}
              description={product.detailDescription || product.description}
            />
            <dl className="mt-7 divide-y divide-[#E1E8E3] rounded-xl border border-[#DCE5DF] bg-[#F5F8F6] px-5 sm:px-6">
              {product.specifications.map((spec) => (
                <div key={spec.label} className="grid grid-cols-[minmax(0,2fr)_minmax(0,3fr)] gap-4 py-3.5 text-sm leading-6">
                  <dt className="font-medium text-[#0C3028]">{spec.label}</dt>
                  <dd className="min-w-0 break-words text-[#64736B]">{spec.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </RfidSection>

      <RfidSection id="temperature-glass" className="border-t border-[#E1E8E3]">
        <RfidSectionHeading title="温感玻璃管系列" />
        <RfidCatalogFeature product={CN_TEMPERATURE_GLASS} />
        <Link
          href={`${CN_RFID_ACCESSORIES_HREF}#injection`}
          className="mt-6 inline-flex font-medium text-[#0C3028] underline decoration-[#91B6A7] underline-offset-4 hover:decoration-[#0C3028]"
        >
          查看相关注射器材与配件
        </Link>
      </RfidSection>

      <RfidSection className="border-t border-[#E1E8E3]">
        <RfidSectionHeading
          title="芯片结构与包装"
          description="了解 RFID 芯片线圈组件、玻璃封装及相关独立包装形式。"
        />
        <RfidCardGrid items={CN_PET_GLASS.details} columns="two" />
      </RfidSection>

      <RfidSection className="border-t border-[#E1E8E3] bg-[#F5F8F6]">
        <RfidSectionHeading title="相关自动化生产设备" />
        <RfidCardGrid items={CN_PET_GLASS.equipment} columns="two" />
      </RfidSection>

      <RfidSection className="!py-7">
        <Link
          href="/products/chip-series/pet#glass-tube"
          className="group inline-flex items-center gap-3 text-sm font-medium text-[#0C3028] hover:text-[#557D6C] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4"
        >
          <ArrowLeftIcon aria-hidden="true" className="h-4 w-4 transition-transform group-hover:-translate-x-1 motion-reduce:transition-none" />
          返回宠物芯片产品系列
        </Link>
      </RfidSection>
    </div>
  );
}
