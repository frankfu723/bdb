import type { ReactNode } from 'react';
import Link from 'next/link';

import { InformationCircleIcon } from '@heroicons/react/24/outline';

import {
  RESOURCE_AVAILABILITY,
} from '@/data/regional/resources';

type ResourceType = 'papers' | 'news' | 'videos';

export const RESOURCE_CONTAINER =
  'mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12';

const TABS = [
  { id: 'papers', label: '醫學文獻' },
  { id: 'news', label: '新聞報導' },
  { id: 'videos', label: '影音科普' },
] as const;

export default function ResourceHeader({
  current,
  title,
  description,
}: {
  current: ResourceType;
  title: string;
  description: string;
}) {
  return (
    <section className="border-b border-[#DCE5DF] bg-[#F3F6F3]">

      <div className={`${RESOURCE_CONTAINER} py-10 sm:py-12`}>

        <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#557D6C]">
          Knowledge &amp; Resources
        </p>

        <h1 className="
          mt-4 text-3xl font-semibold tracking-tight
          text-[#0C3028] sm:text-4xl lg:text-5xl
        ">
          {title}
        </h1>

        <p className="mt-4 max-w-3xl text-base leading-8 text-[#64736B]">
          {description}
        </p>

        <nav
          aria-label="相關資訊頁面"
          className="mt-7 flex flex-wrap gap-2"
        >

          {TABS.filter(
            (tab) => RESOURCE_AVAILABILITY[tab.id],
          ).map((tab) => (
            <Link
              key={tab.id}
              href={`/resources/${tab.id}`}
              aria-current={current === tab.id ? 'page' : undefined}
              className={`
                rounded-lg border px-5 py-3
                text-sm font-medium transition-colors
                ${
                  current === tab.id
                    ? 'border-[#8CA99A] bg-[#E5EEE9] text-[#0C3028]'
                    : 'border-[#DCE5DF] bg-white text-[#64736B] hover:text-[#0C3028]'
                }
              `}
            >
              {tab.label}
            </Link>
          ))}

        </nav>

      </div>

    </section>
  );
}

export function ResourceNotice({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <aside className="
      flex items-start gap-3 rounded-lg
      border border-[#DCE5DF] bg-[#F5F7F5]
      p-4 sm:p-5
    ">

      <InformationCircleIcon
        className="mt-0.5 h-5 w-5 shrink-0 text-[#557D6C]"
        aria-hidden="true"
      />

      <div className="min-w-0">

        <h2 className="text-sm font-semibold text-[#0C3028]">
          {title}
        </h2>

        <div className="mt-2 space-y-2 text-sm leading-7 text-[#64736B]">
          {children}
        </div>

        <Link
          href="/disclaimer"
          className="mt-3 inline-block text-xs font-medium text-[#557D6C] underline"
        >
          查看完整免責聲明
        </Link>

      </div>

    </aside>
  );
}
