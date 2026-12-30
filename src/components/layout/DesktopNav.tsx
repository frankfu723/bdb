'use client';

import Link from 'next/link';
import { IS_CHINA } from '@/config/site';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';

import {
  ChevronDownIcon,
  ArrowUpRightIcon,
  ArrowRightIcon,
  CpuChipIcon,
  Squares2X2Icon,
  CubeIcon,
  MapPinIcon,
  DocumentTextIcon,
  NewspaperIcon,
  PlayCircleIcon,
} from '@heroicons/react/24/outline';

import type { PartnerRegion } from '@/types/locations';

import {
  NAV_CONTENT,
  CHIP_LINKS,
  OXY_LINKS,
  LOCATION_LINKS,
  RESOURCE_LINKS,
  type NavLink,
} from '@/data/regional/header';
import { CN_PRODUCT_MENU_GROUPS } from '@/data/regional/product-navigation';

// ==================================================
// TYPES
// ==================================================

type MenuType = 'products' | 'locations' | 'resources';

// ==================================================
// SHARED STYLES
// ==================================================

const NAV_ITEM_CLASS = `
  relative inline-flex items-center
  justify-center whitespace-nowrap
  px-2 py-5
  text-[13px] font-medium
  transition-colors duration-200
  hover:text-[#0C3028]
  focus-visible:outline
  focus-visible:outline-2
  focus-visible:outline-offset-[-2px]
  focus-visible:outline-[#557D6C]
  md:px-3 md:text-[14px]
  lg:px-4 lg:text-[15px]
  xl:px-5 xl:text-base
`;

const MENU_PANEL_CLASS = `
  overflow-hidden rounded-md
  border border-[#DCE5DF]
  bg-white
  shadow-[0_12px_40px_rgba(12,48,40,0.10)]
`;

// ==================================================
// ACTIVE INDICATOR
// ==================================================

function ActiveIndicator({
  active,
}: {
  active: boolean;
}) {
  return (
    <span
      aria-hidden="true"
      className={`
        absolute bottom-0 left-3 right-3
        h-[2px] origin-center
        bg-[#0C3028]
        transition-transform duration-200
        ${
          active
            ? 'scale-x-100'
            : 'scale-x-0 group-hover/nav:scale-x-100'
        }
      `}
    />
  );
}

// ==================================================
// PRODUCT LINK
// ==================================================

function ProductLink({
  item,
  onClose,
  active,
  compact = false,
}: {
  item: NavLink;
  onClose: () => void;
  active: boolean;
  compact?: boolean;
}) {
  return (
    <Link
      href={item.href}
      onClick={onClose}
      aria-current={active ? 'page' : undefined}
      className={`
        group/product flex items-start
        justify-between rounded-sm
        transition-colors duration-200
        ${compact ? 'gap-2 px-2.5 py-2.5 lg:gap-3 lg:px-3' : 'gap-4 px-4 py-4'}
        ${active ? 'bg-[#EDF3EF]' : 'hover:bg-[#F1F5F2]'}
      `}
    >
      <div className="min-w-0">
        <p className={`${compact ? 'text-[13px] leading-snug lg:text-[14px]' : 'text-[15px]'} font-semibold text-[#0C3028]`}>
          {item.title}
        </p>

        <p className={`${compact ? 'mt-1 hidden md:block' : 'mt-1.5'} text-[12px] font-normal leading-relaxed text-[#64736B]`}>
          {item.description}
        </p>
      </div>

      <ArrowUpRightIcon
        aria-hidden="true"
        className="
          mt-1 h-4 w-4 shrink-0
          text-[#557D6C]
          transition-transform duration-200
          group-hover/product:-translate-y-0.5
          group-hover/product:translate-x-0.5
          motion-reduce:transition-none
        "
      />
    </Link>
  );
}

// ==================================================
// DESKTOP NAVIGATION
// ==================================================

export default function DesktopNav(
  _props: { partnerRegions: PartnerRegion[] }
) {
  const pathname = usePathname() ?? '';

  const [openMenu, setOpenMenu] =
    useState<MenuType | null>(null);

  const navRef = useRef<HTMLElement>(null);

  const triggerRefs = useRef<
    Partial<Record<MenuType, HTMLButtonElement | null>>
  >({});

  const pointerOpenedMenu =
    useRef<MenuType | null>(null);

  // 切換頁面時關閉選單
  useEffect(() => {
    setOpenMenu(null);
    pointerOpenedMenu.current = null;
  }, [pathname]);

  // 點擊外部及 ESC 關閉選單
  useEffect(() => {
    function handlePointerDown(event: PointerEvent) {
      if (
        navRef.current &&
        !navRef.current.contains(event.target as Node)
      ) {
        setOpenMenu(null);
        pointerOpenedMenu.current = null;
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape' && openMenu) {
        triggerRefs.current[openMenu]?.focus();
        setOpenMenu(null);
        pointerOpenedMenu.current = null;
      }
    }

    document.addEventListener(
      'pointerdown',
      handlePointerDown,
    );

    document.addEventListener(
      'keydown',
      handleKeyDown,
    );

    return () => {
      document.removeEventListener(
        'pointerdown',
        handlePointerDown,
      );

      document.removeEventListener(
        'keydown',
        handleKeyDown,
      );
    };
  }, [openMenu]);

  function closeMenu() {
    setOpenMenu(null);
    pointerOpenedMenu.current = null;
  }

  function toggleMenu(menu: MenuType) {
    if (pointerOpenedMenu.current === menu) {
      pointerOpenedMenu.current = null;
      setOpenMenu(menu);
      return;
    }

    setOpenMenu((current) =>
      current === menu ? null : menu,
    );
  }

  function handleMouseEnter(
    menu: MenuType,
    pointerType: string,
  ) {
    if (pointerType !== 'mouse') return;

    pointerOpenedMenu.current = menu;
    setOpenMenu(menu);
  }

  function handleMouseLeave(
    menu: MenuType,
    pointerType: string,
  ) {
    if (pointerType !== 'mouse') return;

    pointerOpenedMenu.current = null;

    setOpenMenu((current) =>
      current === menu ? null : current,
    );
  }

  function isActive(href: string) {
    // 專業寵物氧艙與家用寵物氧艙為獨立產品頁
    if (href === '/products/oxy-series/pet') {
      return pathname === href;
    }

    if (href === '/') return pathname === '/';

    return (
      pathname === href ||
      pathname.startsWith(`${href}/`)
    );
  }

  function isMenuActive(menu: MenuType) {
    switch (menu) {
      case 'products':
        return pathname.startsWith('/products');

      case 'locations':
        return pathname.startsWith('/locations');

      case 'resources':
        return pathname.startsWith('/resources');

      default:
        return false;
    }
  }

  function menuVisibility(menu: MenuType) {
    return openMenu === menu
      ? 'visible translate-y-0 opacity-100'
      : 'invisible translate-y-2 opacity-0 pointer-events-none';
  }

  // ==================================================
  // STANDARD NAV LINK
  // ==================================================

  function renderNavLink(
    href: string,
    label: string,
  ) {
    const active = isActive(href);

    return (
      <li>
        <Link
          href={href}
          onClick={closeMenu}
          aria-current={active ? 'page' : undefined}
          className={`
            ${NAV_ITEM_CLASS}
            group/nav
            ${active ? 'text-[#0C3028]' : 'text-[#33443D]'}
          `}
        >
          {label}
          <ActiveIndicator active={active} />
        </Link>
      </li>
    );
  }

  // ==================================================
  // DROPDOWN BUTTON
  // ==================================================

  function renderMenuButton(
    menu: MenuType,
    label: string,
  ) {
    const expanded = openMenu === menu;
    const active = expanded || isMenuActive(menu);

    return (
      <button
        ref={(element) => {
          triggerRefs.current[menu] = element;
        }}
        type="button"
        onClick={() => toggleMenu(menu)}
        aria-expanded={expanded}
        aria-controls={`desktop-${menu}-menu`}
        className={`
          ${NAV_ITEM_CLASS}
          group/nav cursor-pointer gap-1.5
          ${active ? 'text-[#0C3028]' : 'text-[#33443D]'}
        `}
      >
        {label}

        <ChevronDownIcon
          aria-hidden="true"
          className={`
            h-3 w-3 shrink-0
            text-[#557D6C]
            transition-transform duration-200
            motion-reduce:transition-none
            ${expanded ? 'rotate-180' : 'rotate-0'}
          `}
        />

        <ActiveIndicator active={active} />
      </button>
    );
  }

  // ==================================================
  // PRODUCT COLUMN
  // ==================================================

  function renderProductColumn(
    title: string,
    subtitle: string,
    Icon: typeof CpuChipIcon,
    links: NavLink[],
  ) {
    const compact = IS_CHINA;

    return (
      <div className={compact ? 'min-w-0 p-3 lg:p-4' : 'min-w-0 p-4'}>

        <div className={compact
          ? 'mb-2 flex min-h-[58px] items-center gap-2 border-b border-[#E1E8E3] px-2.5 pb-3 lg:gap-3 lg:px-3'
          : 'mb-2 flex items-center gap-3 px-4 pb-4 pt-2'}>

          <span
            className={`
              flex shrink-0 items-center justify-center
              rounded-sm bg-[#EDF3EF] text-[#557D6C]
              ${compact ? 'h-8 w-8 md:h-9 md:w-9' : 'h-10 w-10'}
            `}
          >
            <Icon
              aria-hidden="true"
              className="h-5 w-5"
            />
          </span>

          <div className={compact ? 'min-w-0' : undefined}>
            <p className={`${compact ? 'text-[13px] leading-snug lg:text-[15px]' : 'text-[15px]'} font-semibold text-[#0C3028]`}>
              {title}
            </p>

            <p className={`${compact ? 'mt-1 hidden md:block' : 'mt-1'} text-[10px] tracking-wide text-[#64736B]`}>
              {subtitle}
            </p>
          </div>

        </div>

        <div className="space-y-1">
          {links.map((item) => (
            <ProductLink
              key={item.href}
              item={item}
              active={isActive(item.href)}
              onClose={closeMenu}
              compact={compact}
            />
          ))}
        </div>

      </div>
    );
  }

  // ==================================================
  // LOCATION & RESOURCE DROPDOWNS
  // ==================================================

  function renderSimpleMenu(
    menu: 'locations' | 'resources',
    label: string,
    eyebrow: string,
    heading: string,
    links: NavLink[],
  ) {
    return (
      <li
        className="relative"
        onPointerEnter={(event) =>
          handleMouseEnter(menu, event.pointerType)
        }
        onPointerLeave={(event) =>
          handleMouseLeave(menu, event.pointerType)
        }
      >
        {renderMenuButton(menu, label)}

        <div
          id={`desktop-${menu}-menu`}
          className={`
            absolute right-0 top-full z-50
            pt-3 transition-all duration-200
            motion-reduce:transition-none
            ${menu === 'locations' ? 'w-[290px]' : 'w-[280px]'}
            ${menuVisibility(menu)}
          `}
        >
          <div className={MENU_PANEL_CLASS}>

            <div className="border-b border-[#E1E8E3] bg-[#F8FAF8] px-5 py-4">

              <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#557D6C]">
                {eyebrow}
              </p>

              <p className="mt-2 text-base font-semibold text-[#0C3028]">
                {heading}
              </p>

            </div>

            <div className="space-y-1 p-2">

              {links.map((item) => {
                const Icon =
                  menu === 'locations'
                    ? MapPinIcon
                    : item.href === '/resources/papers'
                      ? DocumentTextIcon
                      : item.href === '/resources/news'
                        ? NewspaperIcon
                        : PlayCircleIcon;

                const active = isActive(item.href);

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={closeMenu}
                    aria-current={active ? 'page' : undefined}
                    className={`
                      group/item flex items-start
                      gap-3 rounded-sm px-4 py-4
                      transition-colors duration-200
                      ${
                        active
                          ? 'bg-[#EDF3EF]'
                          : 'hover:bg-[#F1F5F2]'
                      }
                    `}
                  >
                    <Icon
                      aria-hidden="true"
                      className="
                        mt-0.5 h-5 w-5
                        shrink-0 text-[#557D6C]
                      "
                    />

                    <div className="min-w-0 flex-1">

                      <p className="text-[14px] font-semibold text-[#0C3028]">
                        {item.title}
                      </p>

                      <p className="mt-1.5 text-[12px] leading-relaxed text-[#64736B]">
                        {item.description}
                      </p>

                    </div>

                    <ArrowUpRightIcon
                      aria-hidden="true"
                      className="
                        mt-1 h-4 w-4 shrink-0
                        text-[#557D6C]
                        transition-transform duration-200
                        group-hover/item:-translate-y-0.5
                        group-hover/item:translate-x-0.5
                        motion-reduce:transition-none
                      "
                    />

                  </Link>
                );
              })}

            </div>

          </div>
        </div>
      </li>
    );
  }

  // ==================================================
  // MAIN NAVIGATION
  // ==================================================

  return (
    <nav
      ref={navRef}
      aria-label={NAV_CONTENT.ariaLabel}
      className={`
        hidden flex-1 justify-end font-sans
        ${IS_CHINA ? 'relative sm:flex' : 'xl:flex'}
      `}
      onBlur={(event) => {
        if (
          !event.currentTarget.contains(
            event.relatedTarget as Node | null,
          )
        ) {
          closeMenu();
        }
      }}
    >
      <ul className="flex items-center">

        {/* 01. HOME */}
        {renderNavLink('/', NAV_CONTENT.home)}

        {/* 02. ABOUT */}
        {renderNavLink('/about', NAV_CONTENT.about)}

        {/* 03. PRODUCTS */}
        <li
          className={IS_CHINA ? 'static' : 'relative'}
          onPointerEnter={(event) =>
            handleMouseEnter(
              'products',
              event.pointerType,
            )
          }
          onPointerLeave={(event) =>
            handleMouseLeave(
              'products',
              event.pointerType,
            )
          }
        >
          {renderMenuButton(
            'products',
            NAV_CONTENT.products,
          )}

          <div
            id="desktop-products-menu"
            className={`
              absolute top-full z-50 pt-3
              ${IS_CHINA
                ? 'right-0 w-[min(872px,calc(100vw_-_48px))]'
                : 'left-1/2 w-[min(560px,calc(100vw_-_32px))] -translate-x-1/2'}
              transition-all duration-200
              motion-reduce:transition-none
              ${menuVisibility('products')}
            `}
          >
            <div className={MENU_PANEL_CLASS}>

              {/* Mega Menu Header */}
              <div className={`border-b border-[#E1E8E3] bg-[#F8FAF8] px-6 ${IS_CHINA ? 'py-3' : 'py-5'}`}>

                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#557D6C]">
                  {NAV_CONTENT.productEyebrow}
                </p>

                <p className={`${IS_CHINA ? 'mt-1 text-base' : 'mt-2 text-lg'} font-semibold text-[#0C3028]`}>
                  {NAV_CONTENT.exploreProducts}
                </p>

              </div>

              {/* Product Columns */}
              <div className={`grid divide-x divide-[#E1E8E3] ${IS_CHINA ? 'max-h-[55dvh] grid-cols-3 overflow-y-auto overscroll-contain' : 'grid-cols-2'}`}>
                {IS_CHINA ? (
                  CN_PRODUCT_MENU_GROUPS.map((group) => (
                    <div key={group.id} className="min-w-0">
                      {renderProductColumn(
                        group.title,
                        group.subtitle,
                        group.id === 'applications'
                          ? CpuChipIcon
                          : group.id === 'components'
                            ? Squares2X2Icon
                            : CubeIcon,
                        group.links,
                      )}
                    </div>
                  ))
                ) : (
                  <>
                    {renderProductColumn(
                      NAV_CONTENT.chipSeries,
                      'RFID Technology',
                      CpuChipIcon,
                      CHIP_LINKS,
                    )}
                    {renderProductColumn(
                      NAV_CONTENT.oxySeries,
                      'Oxygen Systems',
                      CubeIcon,
                      OXY_LINKS,
                    )}
                  </>
                )}
              </div>

              {/* Mega Menu Footer */}
              <div
                className={`
                  flex items-center justify-between
                  gap-4 border-t border-[#E1E8E3]
                  bg-[#F8FAF8] px-6 ${IS_CHINA ? 'py-3' : 'py-4'}
                `}
              >
                <p className="text-xs text-[#64736B]">
                  {NAV_CONTENT.productCooperation}
                </p>

                <Link
                  href="/customer-service#contact"
                  onClick={closeMenu}
                  className="
                    group/cta inline-flex items-center
                    gap-2 whitespace-nowrap
                    text-xs font-semibold
                    text-[#0C3028]
                    transition-colors
                    hover:text-[#557D6C]
                  "
                >
                  {NAV_CONTENT.productInquiry}

                  <ArrowRightIcon
                    aria-hidden="true"
                    className="
                      h-4 w-4
                      transition-transform duration-200
                      group-hover/cta:translate-x-1
                      motion-reduce:transition-none
                    "
                  />
                </Link>

              </div>

            </div>
          </div>

        </li>

        {/* 04. SERVICE LOCATIONS */}
        {NAV_CONTENT.showLocations &&
          renderSimpleMenu(
            'locations',
            NAV_CONTENT.locations,
            'Service Locations',
            NAV_CONTENT.findLocations,
            LOCATION_LINKS,
          )}

        {/* 05. KNOWLEDGE & RESOURCES */}
        {renderSimpleMenu(
          'resources',
          NAV_CONTENT.resources,
          'Knowledge & Resources',
          NAV_CONTENT.resourceHeading,
          RESOURCE_LINKS,
        )}

        {/* 06. CUSTOMER SERVICE */}
        {renderNavLink(
          '/customer-service',
          NAV_CONTENT.customerService,
        )}

        {/* 07. CONTACT */}
        <li className="ml-2 lg:ml-4 xl:ml-6">

          <Link
            href={NAV_CONTENT.contactHref}
            target={
              NAV_CONTENT.contactExternal
                ? '_blank'
                : undefined
            }
            rel={
              NAV_CONTENT.contactExternal
                ? 'noopener noreferrer'
                : undefined
            }
            onClick={closeMenu}
            className="
              group/contact inline-flex shrink-0
              items-center justify-center
              gap-2 whitespace-nowrap
              rounded-sm border border-[#0C3028]
              bg-[#0C3028]
              px-3.5 py-2.5
              text-[13px] font-medium text-white
              transition-colors duration-200
              hover:border-[#245344]
              hover:bg-[#245344]
              md:px-4 md:text-[14px]
              lg:gap-3 lg:px-5 lg:py-3
              lg:text-[15px]
            "
          >
            {NAV_CONTENT.contact}

            <ArrowUpRightIcon
              aria-hidden="true"
              className="
                h-3.5 w-3.5 shrink-0
                transition-transform duration-200
                group-hover/contact:-translate-y-0.5
                group-hover/contact:translate-x-0.5
                motion-reduce:transition-none
              "
            />

          </Link>

        </li>

      </ul>
    </nav>
  );
}