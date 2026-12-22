
import Link from 'next/link';
import {
  PhoneIcon,
  ClockIcon,
  MapPinIcon,
  EnvelopeIcon,
  ArrowUpRightIcon,
  ChevronDownIcon,
} from '@heroicons/react/24/outline';

type FooterLink = {
  href: string;
  label: string;
};

// 晶片系列
const CHIP_LINKS: FooterLink[] = [
  {
    href: '/products/chip-series/pet',
    label: '寵物晶片',
  },
  {
    href: '/products/chip-series/auto',
    label: '汽車晶片',
  },
];

// 氧艙系列
const OXY_LINKS: FooterLink[] = [
  {
    href: '/products/oxy-series/pet',
    label: '寵物高壓氧艙',
  },
  {
    href: '/products/oxy-series/human/soft',
    label: '人用微壓氧艙',
  },
];

// 公司導覽
const COMPANY_LINKS: FooterLink[] = [
  {
    href: '/',
    label: '首頁',
  },
  {
    href: '/about',
    label: '關於寶的寶',
  },
  {
    href: '/customer-service',
    label: '客戶服務',
  },
];

// 服務據點
const LOCATION_LINKS: FooterLink[] = [
  {
    href: '/locations/pet',
    label: '寵物高壓氧艙據點',
  },
  {
    href: '/locations/human',
    label: '人用微壓氧艙據點',
  },
];

const LINE_URL = 'https://lin.ee/99Ad6LH';

const MAP_URL =
  'https://www.google.com/maps/search/?api=1&query=' +
  encodeURIComponent('桃園市中壢區青商路59號2樓');

const LINK_CLASS =
  'inline-block text-[15px] leading-relaxed text-[#C5D8D0] ' +
  'transition-colors duration-200 hover:text-white ' +
  'focus-visible:outline focus-visible:outline-2 ' +
  'focus-visible:outline-offset-4 focus-visible:outline-white';

// 通用導覽連結
function FooterLinks({ links }: { links: FooterLink[] }) {
  return (
    <ul className="space-y-2.5">
      {links.map((item) => (
        <li key={item.href}>
          <Link href={item.href} className={LINK_CLASS}>
            {item.label}
          </Link>
        </li>
      ))}
    </ul>
  );
}

// 次級分類標題
function CategoryTitle({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <h4 className="mb-3 text-[12px] font-medium tracking-wider text-[#91B6A7]">
      {children}
    </h4>
  );
}

// 桌面版欄位標題
function ColumnTitle({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <h3 className="mb-6 text-[16px] font-semibold tracking-wide text-white">
      {children}
    </h3>
  );
}

// 產品系列
function ProductLinks() {
  return (
    <div className="space-y-6">
      <div>
        <CategoryTitle>RFID 晶片</CategoryTitle>
        <FooterLinks links={CHIP_LINKS} />
      </div>

      <div>
        <CategoryTitle>氧艙設備</CategoryTitle>
        <FooterLinks links={OXY_LINKS} />
      </div>
    </div>
  );
}

// 公司導覽與服務據點
function NavigationLinks() {
  return (
    <div className="space-y-6">
      <FooterLinks links={COMPANY_LINKS} />

      <div>
        <CategoryTitle>服務據點</CategoryTitle>
        <FooterLinks links={LOCATION_LINKS} />
      </div>
    </div>
  );
}

// 聯絡資訊
function ContactInfo() {
  const iconClass =
    'mt-0.5 h-[18px] w-[18px] shrink-0 text-[#91B6A7]';

  return (
    <address className="not-italic">
      <ul className="space-y-5 text-[14px] leading-relaxed text-[#C5D8D0]">

        {/* 電話 */}
        <li>
          <a
            href="tel:032871723"
            className="group flex items-start gap-3 transition-colors hover:text-white"
          >
            <PhoneIcon
              className={iconClass}
              aria-hidden="true"
            />

            <div>
              <span className="mb-1 block text-xs text-[#91B6A7]">
                服務電話
              </span>

              <span className="tabular-nums">
                03-2871723
              </span>
            </div>
          </a>
        </li>

        {/* 電子信箱 */}
        <li>
          <a
            href="mailto:frank.fu@bdb.com.tw"
            className="group flex items-start gap-3 transition-colors hover:text-white"
          >
            <EnvelopeIcon
              className={iconClass}
              aria-hidden="true"
            />

            <div className="min-w-0">
              <span className="mb-1 block text-xs text-[#91B6A7]">
                電子信箱
              </span>

              <span className="break-all">
                frank.fu@bdb.com.tw
              </span>
            </div>
          </a>
        </li>

        {/* 公司地址 */}
        <li>
          <a
            href={MAP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-start gap-3 transition-colors hover:text-white"
          >
            <MapPinIcon
              className={iconClass}
              aria-hidden="true"
            />

            <div>
              <span className="mb-1 block text-xs text-[#91B6A7]">
                公司地址
              </span>

              <span className="block">
                桃園市中壢區
              </span>

              <span className="block">
                青商路59號2樓
              </span>
            </div>
          </a>
        </li>

        {/* 服務時間 */}
        <li className="flex items-start gap-3">
          <ClockIcon
            className={iconClass}
            aria-hidden="true"
          />

          <div>
            <span className="mb-1 block text-xs text-[#91B6A7]">
              服務時間
            </span>

            <span className="block">
              週一至週五 09:00–17:00
            </span>

            <span className="mt-0.5 block text-xs text-[#91B6A7]">
              例假日休息
            </span>
          </div>
        </li>

      </ul>
    </address>
  );
}

// 手機版 Accordion
function MobileAccordion({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <details className="group border-b border-white/15">
      <summary
        className="
          flex cursor-pointer list-none items-center
          justify-between gap-4 py-5
          text-[15px] font-semibold text-white
          [&::-webkit-details-marker]:hidden
        "
      >
        <span>{title}</span>

        <ChevronDownIcon
          aria-hidden="true"
          className="
            h-4 w-4 text-[#91B6A7]
            transition-transform duration-300
            group-open:rotate-180
            motion-reduce:transition-none
          "
        />
      </summary>

      <div className="pb-6">
        {children}
      </div>
    </details>
  );
}

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#0C3028] text-white">
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">

        {/* ====================================== */}
        {/* 頂部 CTA / 品牌洽詢區                    */}
        {/* ====================================== */}

        <section
          className="
            flex flex-col items-start justify-between
            gap-8 border-b border-white/15
            py-12 sm:py-14
            md:flex-row md:items-center
            lg:py-16
          "
        >
          <div>
            <span className="mb-3 block text-[11px] font-medium uppercase tracking-[0.25em] text-[#91B6A7]">
              Connect with BDB
            </span>

            <h2
              className="
                text-4xl font-semibold leading-tight
                tracking-tight text-white
                sm:text-5xl
              "
            >
              Let&apos;s connect.
            </h2>

            <p className="mt-4 text-[15px] leading-relaxed text-[#C5D8D0] sm:text-base">
              產品諮詢、技術支援與商業合作。
            </p>
          </div>

          <a
            href={LINE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="
              group inline-flex w-full shrink-0
              items-center justify-between gap-12
              rounded-sm border border-white
              bg-white px-6 py-4
              text-[15px] font-semibold
              text-[#0C3028]
              transition-colors duration-300
              hover:bg-transparent hover:text-white
              sm:w-auto sm:min-w-[200px]
            "
          >
            <span>聯絡我們</span>

            <ArrowUpRightIcon
              aria-hidden="true"
              className="
                h-4 w-4 transition-transform duration-300
                group-hover:-translate-y-0.5
                group-hover:translate-x-0.5
                motion-reduce:transition-none
              "
            />
          </a>
        </section>

        {/* ====================================== */}
        {/* 主要 Footer 資訊區                       */}
        {/* ====================================== */}

        <div
          className="
            grid grid-cols-1 gap-8 py-10
            md:grid-cols-2 md:gap-x-12 md:gap-y-12
            md:py-12
            lg:grid-cols-[1.25fr_0.85fr_0.9fr_1.15fr]
            lg:gap-10 lg:py-16
          "
        >

          {/* 第一欄：品牌識別 */}

          <div className="min-w-0">
            <Link
              href="/"
              aria-label="BDB International 首頁"
              className="inline-block"
            >
              <div
                className="
                  text-[48px] font-bold leading-none
                  tracking-[-0.06em] text-white
                  sm:text-[54px]
                "
              >
                BDB<span className="text-[#91B6A7]">.</span>
              </div>

              <div className="mt-3 text-[11px] font-medium uppercase tracking-[0.24em] text-[#91B6A7]">
                BDB International
              </div>
            </Link>

            <h3 className="mt-7 text-base font-semibold tracking-wide">
              寶的寶有限公司
            </h3>

            <p
              className="
                mt-3 max-w-[280px]
                text-[14px] leading-[1.9]
                text-[#C5D8D0]
              "
            >
              整合識別科技與氧艙設備，
              <br className="hidden lg:block" />
              提供專業產品與服務。
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-2">
              <span className="text-[10px] font-medium uppercase tracking-[0.15em] text-[#91B6A7]">
                RFID Technology
              </span>

              <span className="h-1 w-1 rounded-full bg-[#91B6A7]" />

              <span className="text-[10px] font-medium uppercase tracking-[0.15em] text-[#91B6A7]">
                Oxygen Systems
              </span>
            </div>
          </div>

          {/* 第二欄：產品系列 / 桌面與平板 */}

          <nav
            aria-label="產品系列"
            className="hidden md:block"
          >
            <ColumnTitle>產品系列</ColumnTitle>

            <ProductLinks />
          </nav>

          {/* 第三欄：探索 BDB / 桌面與平板 */}

          <nav
            aria-label="網站導覽與服務據點"
            className="hidden md:block"
          >
            <ColumnTitle>探索 BDB</ColumnTitle>

            <NavigationLinks />
          </nav>

          {/* 第四欄：聯絡資訊 / 桌面與平板 */}

          <div className="hidden md:block">
            <ColumnTitle>聯絡資訊</ColumnTitle>

            <ContactInfo />
          </div>

          {/* 手機版專用導覽 */}

          <div className="border-t border-white/15 md:hidden">

            <MobileAccordion title="產品系列">
              <ProductLinks />
            </MobileAccordion>

            <MobileAccordion title="探索 BDB">
              <NavigationLinks />
            </MobileAccordion>

            <MobileAccordion title="聯絡資訊">
              <ContactInfo />
            </MobileAccordion>

          </div>
        </div>

        {/* ====================================== */}
        {/* 底部版權及聲明                           */}
        {/* ====================================== */}

        <div
          className="
            flex flex-col items-start justify-between
            gap-5 border-t border-white/15
            py-6
            text-[12px] leading-relaxed text-[#91B6A7]
            sm:flex-row sm:items-center
          "
        >
          <p>
            &copy; {year} BDB International Co., Ltd.
            <span className="mt-1 block sm:ml-3 sm:mt-0 sm:inline-block">
              寶的寶有限公司
            </span>
          </p>

          <div className="flex shrink-0 items-center gap-4">

            <Link
              href="/disclaimer"
              className="whitespace-nowrap transition-colors hover:text-white"
            >
              免責聲明
            </Link>

            <span
              aria-hidden="true"
              className="h-3 w-px bg-white/20"
            />

            <Link
              href="/statement"
              className="whitespace-nowrap transition-colors hover:text-white"
            >
              特別聲明
            </Link>

          </div>
        </div>

      </div>
    </footer>
  );
}
