import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { ArrowRightIcon } from '@heroicons/react/24/outline';

import { COMPANY_NAME, IS_CHINA, SITE_INDEXABLE } from '@/config/site';
import { CN_RFID_CATALOG_GROUPS } from '@/data/regional/products/cn-rfid-catalog';
import { RfidCatalogGrid } from '@/components/products/RfidCatalogGrid';
import {
  RfidPageHeading,
  RfidSection,
  RfidSectionHeading,
} from '@/components/products/RfidProductShowcase';

export const metadata: Metadata = {
  title: `RFID 标签与配套组件｜${COMPANY_NAME}`,
  description: '硕电 RFID 手持读卡器、电子标签、注射器材、线圈及磁棒半成品产品系列。',
  robots: {
    index: IS_CHINA && SITE_INDEXABLE,
    follow: IS_CHINA && SITE_INDEXABLE,
  },
};

export default function RfidAccessoriesPage() {
  if (!IS_CHINA) notFound();

  return (
    <div className="w-full bg-white font-sans text-[#33443D]">
      <RfidSection>
        <nav aria-label="当前位置" className="mb-7 flex flex-wrap items-center gap-3 text-sm text-[#64736B]">
          <Link href="/" className="hover:text-[#0C3028]">首页</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page" className="font-medium text-[#0C3028]">RFID 标签与配套组件</span>
        </nav>
        <RfidPageHeading
          title="RFID 标签与配套组件"
          subtitle="RFID Tags & Components"
          description="从精密线圈、电子标签到读取设备和注射器材，提供面向 RFID 产品集成、动物识别与电子标签应用的配套选择。"
        />
        <nav aria-label="产品分类" className="mt-7 grid grid-cols-2 gap-2 sm:flex sm:flex-wrap sm:gap-3">
          {CN_RFID_CATALOG_GROUPS.map((group) => (
            <a key={group.id} href={`#${group.id}`} className="flex items-center justify-center rounded-md border border-[#DCE5DF] px-3 py-3 text-center text-sm font-medium text-[#0C3028] transition-colors hover:bg-[#F2F6F3] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2">
              {group.title}
            </a>
          ))}
        </nav>
      </RfidSection>

      {CN_RFID_CATALOG_GROUPS.map((group) => (
        <RfidSection key={group.id} id={group.id} className="border-t border-[#E1E8E3]">
          <RfidSectionHeading title={group.title} />
          <RfidCatalogGrid products={group.products} />
        </RfidSection>
      ))}

      <RfidSection className="bg-[#F2F6F3]">
        <div className="flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-xl font-semibold text-[#0C3028] sm:text-2xl">产品选型与商务合作</h2>
            <p className="mt-2 text-sm leading-7 text-[#64736B]">欢迎咨询 RFID 产品集成、配套器材与组件需求。</p>
          </div>
          <Link href="/#contact" className="inline-flex shrink-0 items-center gap-3 rounded-sm bg-[#0C3028] px-6 py-3.5 text-sm font-semibold text-white hover:bg-[#245344] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2">
            咨询产品信息 <ArrowRightIcon aria-hidden="true" className="h-4 w-4" />
          </Link>
        </div>
        <div className="mt-6 flex flex-wrap gap-x-6 gap-y-3 border-t border-[#DCE5DF] pt-5 text-sm font-medium text-[#0C3028]">
          <Link href="/products/chip-series/pet" className="hover:underline">宠物芯片</Link>
          <Link href="/products/chip-series/pet/glass-tube" className="hover:underline">宠物玻璃管</Link>
          <Link href="/products/chip-series/livestock" className="hover:underline">畜牧 RFID 识别</Link>
        </div>
      </RfidSection>
    </div>
  );
}
