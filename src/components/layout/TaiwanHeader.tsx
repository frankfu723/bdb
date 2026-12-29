'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';

import {
  Bars3Icon,
  XMarkIcon,
  ChevronDownIcon,
  ArrowUpRightIcon,
  PhoneIcon,
} from '@heroicons/react/24/outline';

import DesktopNav from './DesktopNav';

import {
  HEADER_CONTENT,
  NAV_CONTENT,
  CHIP_LINKS,
  OXY_LINKS,
  LOCATION_LINKS,
  RESOURCE_LINKS,
  type NavLink,
} from '@/data/regional/header';

import {
  COMPANY_CONTENT,
  COMPANY_PHONE_HREF,
} from '@/data/regional/company';

type Group = 'products' | 'locations' | 'resources';

const CONTAINER =
  'mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12';

export default function TaiwanHeader() {
  const pathname = usePathname() ?? '/';

  const [menuOpen, setMenuOpen] = useState(false);
  const [openGroup, setOpenGroup] = useState<Group | null>(null);

  const menuButton = useRef<HTMLButtonElement>(null);

  function closeMenu() {
    setMenuOpen(false);
    setOpenGroup(null);
  }

  useEffect(() => {
    setMenuOpen(false);
    setOpenGroup(null);
  }, [pathname]);

  useEffect(() => {
    const media = window.matchMedia('(min-width: 1280px)');

    function handleResize() {
      if (media.matches) {
        setMenuOpen(false);
        setOpenGroup(null);
      }
    }

    media.addEventListener('change', handleResize);

    return () => {
      media.removeEventListener('change', handleResize);
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) return;

    function handleEscape(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        setOpenGroup(null);
        menuButton.current?.focus();
      }
    }

    document.addEventListener('keydown', handleEscape);

    return () => {
      document.removeEventListener('keydown', handleEscape);
    };
  }, [menuOpen]);

  function isActive(href: string) {
    // 專業寵物氧艙與家用寵物氧艙為獨立產品頁
    if (href === '/products/oxy-series/pet') {
      return pathname === href;
    }

    return href === '/'
      ? pathname === '/'
      : pathname === href || pathname.startsWith(href + '/');
  }

  function mobileLink(href: string, title: string) {
    const active = isActive(href);

    return (
      <Link
        href={href}
        onClick={closeMenu}
        aria-current={active ? 'page' : undefined}
        className={`
          block rounded-md px-3 py-3.5
          text-sm font-medium transition-colors
          ${
            active
              ? 'bg-[#E5EEE9] text-[#0C3028]'
              : 'text-[#33443D] hover:bg-[#F5F7F5]'
          }
        `}
      >
        {title}
      </Link>
    );
  }

  function childLinks(items: NavLink[]) {
    return items.map((item) => (
      <Link
        key={item.href}
        href={item.href}
        onClick={closeMenu}
        aria-current={isActive(item.href) ? 'page' : undefined}
        className={`
          block rounded-md px-3 py-3
          text-sm leading-6 transition-colors

          ${
            isActive(item.href)
              ? 'bg-[#E5EEE9] font-medium text-[#0C3028]'
              : 'text-[#64736B] hover:bg-[#F1F5F2] hover:text-[#0C3028]'
          }
        `}
      >
        {item.title}
      </Link>
    ));
  }

  function groupButton(group: Group, title: string) {
    const expanded = openGroup === group;

    return (
      <button
        type="button"
        aria-expanded={expanded}
        aria-controls={`tw-mobile-${group}`}
        onClick={() =>
          setOpenGroup(expanded ? null : group)
        }
        className="
          flex w-full items-center justify-between gap-4
          rounded-md px-3 py-3.5
          text-left text-sm font-medium
          text-[#0C3028] hover:bg-[#F5F7F5]
        "
      >
        {title}

        <ChevronDownIcon
          aria-hidden="true"
          className={`
            h-4 w-4 shrink-0 text-[#557D6C]
            transition-transform duration-200
            motion-reduce:transition-none
            ${expanded ? 'rotate-180' : ''}
          `}
        />
      </button>
    );
  }

  return (
    <header className="
      sticky top-0 z-50 w-full
      border-b border-[#DCE5DF]
      bg-white font-sans
      shadow-[0_2px_12px_rgba(12,48,40,0.035)]
    ">

      {/* COMPACT TOP BAR */}

      <div className="border-b border-[#E1E8E3] bg-[#F3F6F3]">

        <div className={`
          ${CONTAINER}
          flex h-[34px] items-center justify-between gap-3
        `}>

          <div className="flex items-center gap-3">

            {COMPANY_CONTENT.socialLinks.map((social) => (
              <a
                key={social.name}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.name}
                className="transition-opacity hover:opacity-70"
              >
                <Image
                  src={social.icon}
                  alt=""
                  width={17}
                  height={17}
                />
              </a>
            ))}

          </div>

          <div className="flex items-center gap-4">

            <span className="hidden text-xs text-[#64736B] md:block">
              {COMPANY_CONTENT.businessHours}
            </span>

            {COMPANY_CONTENT.phone && (
              <a
                href={COMPANY_PHONE_HREF}
                className="
                  flex items-center gap-2
                  whitespace-nowrap text-xs font-medium
                  tabular-nums text-[#0C3028]
                  hover:text-[#557D6C]
                "
              >
                <PhoneIcon
                  className="h-3.5 w-3.5"
                  aria-hidden="true"
                />

                {COMPANY_CONTENT.phone}
              </a>
            )}

          </div>

        </div>

      </div>

      {/* MAIN HEADER */}

      <div className={`
        ${CONTAINER}
        flex h-20 items-center justify-between gap-5
      `}>

        <Link
          href="/"
          onClick={closeMenu}
          aria-label={HEADER_CONTENT.homeLabel}
          className="
            flex h-full w-[204px] shrink-0
            items-center overflow-hidden
            sm:w-[270px] xl:w-[285px]
          "
        >
          <Image
            src={HEADER_CONTENT.logo}
            alt={HEADER_CONTENT.logoAlt}
            width={400}
            height={400}
            priority
            quality={90}
            sizes="(max-width: 639px) 204px, 285px"
            className="
              h-[104px] w-full shrink-0
              object-contain object-left
              sm:h-[120px]
            "
          />
        </Link>

        <DesktopNav
          partnerRegions={HEADER_CONTENT.partnerRegions}
        />

        <button
          ref={menuButton}
          type="button"
          aria-label={menuOpen ? '關閉選單' : '開啟選單'}
          aria-expanded={menuOpen}
          aria-controls="taiwan-mobile-navigation"
          onClick={() => {
            if (menuOpen) {
              closeMenu();
            } else {
              setMenuOpen(true);
            }
          }}
          className="
            flex h-11 w-11 shrink-0 items-center
            justify-center rounded-md text-[#0C3028]
            transition-colors hover:bg-[#F1F5F2]
            xl:hidden
          "
        >
          {menuOpen ? (
            <XMarkIcon className="h-6 w-6" aria-hidden="true" />
          ) : (
            <Bars3Icon className="h-6 w-6" aria-hidden="true" />
          )}
        </button>

      </div>

      {/* MOBILE & TABLET NAVIGATION */}

      <nav
        id="taiwan-mobile-navigation"
        aria-label={NAV_CONTENT.ariaLabel}
        hidden={!menuOpen}
        className="
          max-h-[calc(100dvh_-_114px)]
          overflow-y-auto overscroll-contain
          border-t border-[#E1E8E3]
          bg-white xl:hidden
        "
      >

        <div className={`${CONTAINER} space-y-1 py-4`}>

          {mobileLink('/', NAV_CONTENT.home)}
          {mobileLink('/about', NAV_CONTENT.about)}

          <div>

            {groupButton('products', NAV_CONTENT.products)}

            <div
              id="tw-mobile-products"
              hidden={openGroup !== 'products'}
              className="ml-3 border-l border-[#DCE5DF] pl-3"
            >

              <p className="
                px-3 pb-1 pt-3 text-xs
                font-semibold text-[#557D6C]
              ">
                {NAV_CONTENT.chipSeries}
              </p>

              {childLinks(CHIP_LINKS)}

              <p className="
                px-3 pb-1 pt-3 text-xs
                font-semibold text-[#557D6C]
              ">
                {NAV_CONTENT.oxySeries}
              </p>

              {childLinks(OXY_LINKS)}

            </div>

          </div>

          {NAV_CONTENT.showLocations && (
            <div>

              {groupButton('locations', NAV_CONTENT.locations)}

              <div
                id="tw-mobile-locations"
                hidden={openGroup !== 'locations'}
                className="ml-3 border-l border-[#DCE5DF] pl-3"
              >
                {childLinks(LOCATION_LINKS)}
              </div>

            </div>
          )}

          {RESOURCE_LINKS.length > 0 && (
            <div>

              {groupButton('resources', NAV_CONTENT.resources)}

              <div
                id="tw-mobile-resources"
                hidden={openGroup !== 'resources'}
                className="ml-3 border-l border-[#DCE5DF] pl-3"
              >
                {childLinks(RESOURCE_LINKS)}
              </div>

            </div>
          )}

          {mobileLink(
            '/customer-service',
            NAV_CONTENT.customerService,
          )}

          <div className="pt-3">

            <Link
              href={NAV_CONTENT.contactHref}
              target={NAV_CONTENT.contactExternal ? '_blank' : undefined}
              rel={NAV_CONTENT.contactExternal ? 'noopener noreferrer' : undefined}
              onClick={closeMenu}
              className="
                flex items-center justify-between gap-3
                rounded-md bg-[#0C3028] px-4 py-3
                text-sm font-medium text-white
                hover:bg-[#21483C]
              "
            >
              {NAV_CONTENT.contact}

              <ArrowUpRightIcon
                className="h-4 w-4"
                aria-hidden="true"
              />
            </Link>

          </div>

        </div>

      </nav>

    </header>
  );
}
