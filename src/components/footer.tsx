import Link from 'next/link';
import Image from 'next/image';

import {
  PhoneIcon,
  ClockIcon,
  MapPinIcon,
  EnvelopeIcon,
  ArrowUpRightIcon,
  ChevronDownIcon,
} from '@heroicons/react/24/outline';

import { IS_CHINA } from '@/config/site';

import {
  COMPANY_CONTENT,
  COMPANY_PHONE_HREF,
} from '@/data/regional/company';

import {
  CHIP_LINKS,
  OXY_LINKS,
  LOCATION_LINKS,
  RESOURCE_LINKS,
  NAV_CONTENT,
} from '@/data/regional/header';

// ==================================================
// REGIONAL CONTENT
// ==================================================

const t = (tw: string, cn: string): string =>
  IS_CHINA ? cn : tw;

const TEXT = {
  eyebrow: t(
    'Connect with BDB',
    'Connect with us',
  ),

  ctaDescription: t(
    '產品諮詢、技術支援與商業合作。',
    '产品咨询、技术支持与商务合作。',
  ),

  brandDescription1: t(
    '整合識別科技與氧艙設備，',
    '专注于 RFID 技术研发、精密制造与行业应用，',
  ),

  brandDescription2: t(
    '提供專業產品與服務。',
    '提供专业的产品及技术解决方案。',
  ),

  products: t('產品系列', '产品系列'),

  chipCategory: t('RFID 晶片', 'RFID 芯片'),

  oxyCategory: t('氧艙設備', '氧舱设备'),

  explore: t('探索 BDB', '探索硕电'),

  navigation: t(
    '網站導覽與服務據點',
    '网站导航',
  ),

  contactInfo: t('聯絡資訊', '联系信息'),

  phone: t('服務電話', '服务电话'),

  email: t('電子信箱', '电子邮箱'),

  address: t('公司地址', '公司地址'),

  businessHours: t('服務時間', '服务时间'),

  disclaimer: t('免責聲明', '免责声明'),

  statement: t('特別聲明', '特别声明'),
};

// ==================================================
// NAVIGATION DATA
// ==================================================

type FooterLink = {
  href: string;
  title: string;
};

const COMPANY_LINKS: FooterLink[] = [
  {
    href: '/',
    title: NAV_CONTENT.home,
  },
  {
    href: '/about',
    title: NAV_CONTENT.about,
  },
  {
    href: '/customer-service',
    title: NAV_CONTENT.customerService,
  },
];

// ==================================================
// SHARED STYLES
// ==================================================

const LINK_CLASS =
  'inline-block text-[15px] leading-relaxed text-[#C5D8D0] ' +
  'transition-colors duration-200 hover:text-white ' +
  'focus-visible:outline focus-visible:outline-2 ' +
  'focus-visible:outline-offset-4 focus-visible:outline-white';

const CONTACT_ICON_CLASS =
  'mt-0.5 h-[18px] w-[18px] shrink-0 text-[#91B6A7]';

// ==================================================
// SHARED COMPONENTS
// ==================================================

function FooterLinks({
  links,
}: {
  links: FooterLink[];
}) {
  return (
    <ul className="space-y-2.5">
      {links.map((item) => (
        <li key={item.href}>
          <Link
            href={item.href}
            className={LINK_CLASS}
          >
            {item.title}
          </Link>
        </li>
      ))}
    </ul>
  );
}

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

// ==================================================
// BRAND IDENTITY
// ==================================================

function FooterBrand() {
  const {
    name,
    logo,

  } = COMPANY_CONTENT;

  return (
    <div className="min-w-0">

      {/* ==========================================
          CHINA BRAND
      ========================================== */}

      {IS_CHINA ? (
        <>
          {/* OFFICIAL SOARTECH LOGO */}

          <Link
            href="/"
            aria-label={`${name} ${NAV_CONTENT.home}`}
            className="inline-block"
          >
            <Image
              src={logo}
              alt={`${name} Logo`}
              width={1050}
              height={425}
              sizes="180px"
              className="
                block h-auto w-[160px]
                object-contain object-left
                brightness-0 invert
                sm:w-[180px]
              "
            />
          </Link>

          {/* COMPANY LEGAL NAME */}

          <h3
            className="
              mt-4 text-base font-semibold
              leading-relaxed tracking-normal
              text-white
            "
          >
            {name}
          </h3>

          {/* COMPANY DESCRIPTION */}

          <p
            className="
              mt-4 max-w-[320px]
              text-[14px] leading-[1.95]
              text-[#C5D8D0]
            "
          >
            {TEXT.brandDescription1}
            {TEXT.brandDescription2}
          </p>
        </>
      ) : (

        /* ==========================================
           TAIWAN BRAND — ORIGINAL DESIGN
        ========================================== */

        <>
          <Link
            href="/"
            aria-label={`${name} ${NAV_CONTENT.home}`}
            className="
              flex h-[84px] w-[275px] max-w-full
              items-center overflow-hidden
            "
          >
            <Image
              src={logo}
              alt={`${name} Logo`}
              width={400}
              height={400}
              quality={90}
              sizes="275px"
              className="
                block h-[116px] w-full shrink-0
                object-contain object-left
                brightness-0 invert
              "
            />
          </Link>

          <h3 className="mt-4 text-base font-semibold tracking-wide">
            {name}
          </h3>

          <p
            className="
              mt-3 max-w-[280px]
              text-[14px] leading-[1.9]
              text-[#C5D8D0]
            "
          >
            {TEXT.brandDescription1}

            <br className="hidden lg:block" />

            {TEXT.brandDescription2}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-4">

            {COMPANY_CONTENT.socialLinks.map((social) => (
              <a
                key={social.name}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="
                  text-xs font-medium text-[#C5D8D0]
                  transition-colors hover:text-white
                "
              >
                {social.name}
              </a>
            ))}

          </div>
        </>
      )}

    </div>
  );
}

// ==================================================
// PRODUCT LINKS
// ==================================================

function ProductLinks() {
  return (
    <div className="space-y-6">

      <div>
        <CategoryTitle>
          {TEXT.chipCategory}
        </CategoryTitle>

        <FooterLinks links={CHIP_LINKS} />
      </div>

      <div>
        <CategoryTitle>
          {TEXT.oxyCategory}
        </CategoryTitle>

        <FooterLinks links={OXY_LINKS} />
      </div>

    </div>
  );
}

// ==================================================
// COMPANY & LOCATION LINKS
// ==================================================

function NavigationLinks() {
  return (
    <div className="space-y-6">

      <FooterLinks links={COMPANY_LINKS} />

      {!IS_CHINA && RESOURCE_LINKS.length > 0 && (
        <div>
          <CategoryTitle>
            {NAV_CONTENT.resources}
          </CategoryTitle>

          <FooterLinks links={RESOURCE_LINKS} />
        </div>
      )}

      {NAV_CONTENT.showLocations && (
        <div>
          <CategoryTitle>
            {NAV_CONTENT.locations}
          </CategoryTitle>

          <FooterLinks links={LOCATION_LINKS} />
        </div>
      )}

    </div>
  );
}

// ==================================================
// CONTACT ITEM
// ==================================================

function ContactItem({
  Icon,
  label,
  children,
  href,
  external = false,
}: {
  Icon: typeof PhoneIcon;
  label: string;
  children: React.ReactNode;
  href?: string;
  external?: boolean;
}) {
  const content = (
    <>
      <Icon
        className={CONTACT_ICON_CLASS}
        aria-hidden="true"
      />

      <div className="min-w-0">
        <span className="mb-1 block text-xs text-[#91B6A7]">
          {label}
        </span>

        {children}
      </div>
    </>
  );

  return (
    <li>
      {href ? (
        <a
          href={href}
          target={external ? '_blank' : undefined}
          rel={
            external
              ? 'noopener noreferrer'
              : undefined
          }
          className="group flex items-start gap-3 transition-colors hover:text-white"
        >
          {content}
        </a>
      ) : (
        <div className="flex items-start gap-3">
          {content}
        </div>
      )}
    </li>
  );
}

// ==================================================
// CONTACT INFORMATION
// ==================================================

function ContactInfo() {
  const {
    phone,
    email,
    addressLines,
    mapHref,
    businessHours,
    businessHoursNote,
  } = COMPANY_CONTENT;

  return (
    <address className="not-italic">

      <ul className="space-y-5 text-[14px] leading-relaxed text-[#C5D8D0]">

        {/* 電話 */}

        {phone && (
          <ContactItem
            Icon={PhoneIcon}
            label={TEXT.phone}
            href={COMPANY_PHONE_HREF}
          >
            <span className="tabular-nums">
              {phone}
            </span>
          </ContactItem>
        )}

        {/* 電子信箱 */}

        {email && (
          <ContactItem
            Icon={EnvelopeIcon}
            label={TEXT.email}
            href={`mailto:${email}`}
          >
            <span className="break-all">
              {email}
            </span>
          </ContactItem>
        )}

        {/* 公司地址 */}

        {addressLines.length > 0 && (
          <ContactItem
            Icon={MapPinIcon}
            label={TEXT.address}
            href={mapHref || undefined}
            external={Boolean(mapHref)}
          >
            {addressLines.map((line, index) => (
              <span
                key={index}
                className="block"
              >
                {line}
              </span>
            ))}
          </ContactItem>
        )}

        {/* 服務時間 */}

        {businessHours && (
          <ContactItem
            Icon={ClockIcon}
            label={TEXT.businessHours}
          >
            <span className="block">
              {businessHours}
            </span>

            {businessHoursNote && (
              <span className="mt-0.5 block text-xs text-[#91B6A7]">
                {businessHoursNote}
              </span>
            )}
          </ContactItem>
        )}

      </ul>
    </address>
  );
}

// ==================================================
// MOBILE ACCORDION
// ==================================================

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

// ==================================================
// FOOTER
// ==================================================

export default function Footer() {
  const year = new Date().getFullYear();

  const {
    name,
    copyrightName,
    contactHref,
    contactExternal,
    icpNumber,
  } = COMPANY_CONTENT;

  const hasContactInfo = Boolean(
    COMPANY_CONTENT.phone ||
    COMPANY_CONTENT.email ||
    COMPANY_CONTENT.addressLines.length ||
    COMPANY_CONTENT.businessHours
  );

  return (
    <footer className="bg-[#0C3028] text-white">

      <div
        className={
          IS_CHINA
            ? 'mx-auto max-w-7xl px-6 sm:px-8 lg:px-12'
            : 'mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12'
        }
      >

        {/* ==================================================
            CTA / 品牌洽詢區
        ================================================== */}

        <section
          className={`
            flex flex-col items-start justify-between
            gap-6 border-b border-white/15
            md:flex-row md:items-center
            ${
              IS_CHINA
                ? 'gap-8 py-12 sm:py-14 lg:py-16'
                : 'py-8 sm:py-10'
            }
          `}
        >
          <div>

            <span className="mb-3 block text-[11px] font-medium uppercase tracking-[0.25em] text-[#91B6A7]">
              {TEXT.eyebrow}
            </span>

            <h2
              className={`
                font-semibold leading-tight
                tracking-tight text-white
                ${
                  IS_CHINA
                    ? 'text-4xl sm:text-5xl'
                    : 'text-2xl sm:text-3xl'
                }
              `}
            >
              {IS_CHINA ? "Let's connect." : '產品諮詢與合作'}
            </h2>

            <p className="mt-4 text-[15px] leading-relaxed text-[#C5D8D0] sm:text-base">
              {TEXT.ctaDescription}
            </p>

          </div>

          <Link
            href={contactHref}
            target={
              contactExternal ? '_blank' : undefined
            }
            rel={
              contactExternal
                ? 'noopener noreferrer'
                : undefined
            }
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
            <span>{NAV_CONTENT.contact}</span>

            <ArrowUpRightIcon
              aria-hidden="true"
              className="
                h-4 w-4 transition-transform duration-300
                group-hover:-translate-y-0.5
                group-hover:translate-x-0.5
                motion-reduce:transition-none
              "
            />

          </Link>

        </section>

        {/* ==================================================
            主要 Footer 資訊區
        ================================================== */}

        <div
          className={`
            grid grid-cols-1 gap-8 py-10
            md:grid-cols-2 md:gap-x-12 md:gap-y-12
            md:py-12 lg:gap-10 lg:py-16
            ${
              hasContactInfo
                ? 'lg:grid-cols-[1.25fr_0.85fr_0.9fr_1.15fr]'
                : 'lg:grid-cols-[1.25fr_0.85fr_0.9fr]'
            }
          `}
        >

          {/* 第一欄：品牌識別 */}

          <FooterBrand />

          {/* 第二欄：產品系列 */}

          <nav
            aria-label={TEXT.products}
            className="hidden md:block"
          >
            <ColumnTitle>
              {TEXT.products}
            </ColumnTitle>

            <ProductLinks />
          </nav>

          {/* 第三欄：公司導覽 */}

          <nav
            aria-label={TEXT.navigation}
            className="hidden md:block"
          >
            <ColumnTitle>
              {TEXT.explore}
            </ColumnTitle>

            <NavigationLinks />
          </nav>

          {/* 第四欄：聯絡資訊 */}

          {hasContactInfo && (
            <div className="hidden md:block">

              <ColumnTitle>
                {TEXT.contactInfo}
              </ColumnTitle>

              <ContactInfo />

            </div>
          )}

          {/* 手機版 Accordion */}

          <div className="border-t border-white/15 md:hidden">

            <MobileAccordion title={TEXT.products}>
              <ProductLinks />
            </MobileAccordion>

            <MobileAccordion title={TEXT.explore}>
              <NavigationLinks />
            </MobileAccordion>

            {hasContactInfo && (
              <MobileAccordion title={TEXT.contactInfo}>
                <ContactInfo />
              </MobileAccordion>
            )}

          </div>

        </div>

        {/* ==================================================
            COPYRIGHT & LEGAL
        ================================================== */}

        <div
          className="
            flex flex-col items-start justify-between
            gap-5 border-t border-white/15
            py-6
            text-[12px] leading-relaxed text-[#91B6A7]
            sm:flex-row sm:items-center
          "
        >

          <div>
            <p>
              &copy; {year} {copyrightName}

              {copyrightName !== name && (
                <span className="mt-1 block sm:ml-3 sm:mt-0 sm:inline-block">
                  {name}
                </span>
              )}
            </p>

            {/* 中國 ICP 備案資訊 */}

            {IS_CHINA && icpNumber && (
              <a
                href="https://beian.miit.gov.cn/"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1 block transition-colors hover:text-white"
              >
                {icpNumber}
              </a>
            )}

          </div>

          <div className="flex shrink-0 items-center gap-4">

            <Link
              href="/disclaimer"
              className="whitespace-nowrap transition-colors hover:text-white"
            >
              {TEXT.disclaimer}
            </Link>

            <span
              aria-hidden="true"
              className="h-3 w-px bg-white/20"
            />

            <Link
              href="/statement"
              className="whitespace-nowrap transition-colors hover:text-white"
            >
              {TEXT.statement}
            </Link>

          </div>

        </div>

      </div>

    </footer>
  );
}