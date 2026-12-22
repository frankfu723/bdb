
'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';

import {
  ChevronDownIcon,
  ArrowUpRightIcon,
  ArrowRightIcon,
  CpuChipIcon,
  CubeIcon,
  MapPinIcon,
  DocumentTextIcon,
  NewspaperIcon,
  PlayCircleIcon,
} from '@heroicons/react/24/outline';

// ==================================================
// TYPES
// ==================================================

type Region = {
  region: string;
  items: {
    name: string;
    url: string;
  }[];
};

type MenuType = 'products' | 'locations' | 'resources';

type NavLink = {
  title: string;
  description: string;
  href: string;
};

// ==================================================
// PRODUCT NAVIGATION
// ==================================================

const CHIP_LINKS: NavLink[] = [
  {
    title: '寵物晶片',
    description: 'RFID 識別、溫感晶片與讀卡機',
    href: '/products/chip-series/pet',
  },
  {
    title: '汽車晶片',
    description: '汽車相關晶片產品',
    href: '/products/chip-series/auto',
  },
];

const OXY_LINKS: NavLink[] = [
  {
    title: '寵物高壓氧艙',
    description: '動物醫療與專業照護設備',
    href: '/products/oxy-series/pet',
  },
  {
    title: '人用微壓氧艙',
    description: '日常保養與健康管理設備',
    href: '/products/oxy-series/human/soft',
  },
];

// ==================================================
// LOCATION NAVIGATION
// ==================================================

const LOCATION_LINKS = [
  {
    Icon: MapPinIcon,
    title: '寵物高壓氧艙據點',
    description: '動物醫療與專業照護場域',
    href: '/locations/pet',
  },
  {
    Icon: MapPinIcon,
    title: '人用微壓氧艙據點',
    description: '運動恢復與健康管理場域',
    href: '/locations/human',
  },
];

// ==================================================
// RESOURCE NAVIGATION
// ==================================================

const RESOURCE_LINKS = [
  {
    Icon: DocumentTextIcon,
    title: '醫學文獻',
    description: '相關研究與學術資料',
    href: '/resources/papers',
  },
  {
    Icon: NewspaperIcon,
    title: '新聞報導',
    description: '品牌消息與產業資訊',
    href: '/resources/news',
  },
  {
    Icon: PlayCircleIcon,
    title: '影音科普',
    description: '氧艙知識與科普短影片',
    href: '/resources/videos',
  },
];

const LINE_URL = 'https://lin.ee/99Ad6LH';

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

// ==================================================
// SHARED COMPONENT — PRODUCT LINK
// ==================================================

function ProductLink({
  item,
  onClose,
  active,
}: {
  item: NavLink;
  onClose: () => void;
  active: boolean;
}) {
  return (
    <Link
      href={item.href}
      onClick={onClose}
      aria-current={active ? 'page' : undefined}
      className={`
        group/product flex items-start
        justify-between gap-4
        rounded-sm px-4 py-4
        transition-colors duration-200
        ${
          active
            ? 'bg-[#EDF3EF]'
            : 'hover:bg-[#F1F5F2]'
        }
      `}
    >
      <div className="min-w-0">

        <p className="text-[15px] font-semibold text-[#0C3028]">
          {item.title}
        </p>

        <p className="mt-1.5 text-[12px] font-normal leading-relaxed text-[#64736B]">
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
  _props: { partnerRegions: Region[] }
) {
  const pathname = usePathname() ?? '';

  const [openMenu, setOpenMenu] =
    useState<MenuType | null>(null);

  const navRef = useRef<HTMLElement>(null);

  const triggerRefs = useRef<
    Partial<Record<MenuType, HTMLButtonElement | null>>
  >({});

  const pointerOpenedMenu = useRef<MenuType | null>(null);

  // Close dropdown when changing pages

  useEffect(() => {
    setOpenMenu(null);
    pointerOpenedMenu.current = null;
  }, [pathname]);

  // Close dropdown when clicking outside or pressing ESC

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
      handlePointerDown
    );

    document.addEventListener(
      'keydown',
      handleKeyDown
    );

    return () => {
      document.removeEventListener(
        'pointerdown',
        handlePointerDown
      );

      document.removeEventListener(
        'keydown',
        handleKeyDown
      );
    };
  }, [openMenu]);

  function closeMenu() {
    setOpenMenu(null);
    pointerOpenedMenu.current = null;
  }

  function toggleMenu(menu: MenuType) {
    // If already opened by mouse hover, keep it open
    // on the first click. Touch and keyboard use toggle.

    if (pointerOpenedMenu.current === menu) {
      pointerOpenedMenu.current = null;
      setOpenMenu(menu);
      return;
    }

    setOpenMenu((current) =>
      current === menu ? null : menu
    );
  }

  function handleMouseEnter(
    menu: MenuType,
    pointerType: string
  ) {
    if (pointerType !== 'mouse') return;

    pointerOpenedMenu.current = menu;
    setOpenMenu(menu);
  }

  function handleMouseLeave(
    menu: MenuType,
    pointerType: string
  ) {
    if (pointerType !== 'mouse') return;

    pointerOpenedMenu.current = null;

    setOpenMenu((current) =>
      current === menu ? null : current
    );
  }

  function isActive(href: string) {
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
  // DROPDOWN BUTTON
  // ==================================================

  function renderMenuButton(
    menu: MenuType,
    label: string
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
          ${
            active
              ? 'text-[#0C3028]'
              : 'text-[#33443D]'
          }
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
  // MAIN NAVIGATION
  // ==================================================

  return (
    <nav
      ref={navRef}
      aria-label="主要網站導覽"
      className="hidden flex-1 justify-end font-sans sm:flex"
      onBlur={(event) => {
        if (
          !event.currentTarget.contains(
            event.relatedTarget as Node | null
          )
        ) {
          closeMenu();
        }
      }}
    >

      <ul className="flex items-center">

        {/* ==========================================
            01. HOME
        ========================================== */}

        <li>
          <Link
            href="/"
            onClick={closeMenu}
            aria-current={isActive('/') ? 'page' : undefined}
            className={`
              ${NAV_ITEM_CLASS}
              group/nav
              ${
                isActive('/')
                  ? 'text-[#0C3028]'
                  : 'text-[#33443D]'
              }
            `}
          >
            首頁

            <ActiveIndicator active={isActive('/')} />
          </Link>
        </li>

        {/* ==========================================
            02. ABOUT
        ========================================== */}

        <li>
          <Link
            href="/about"
            onClick={closeMenu}
            aria-current={
              isActive('/about') ? 'page' : undefined
            }
            className={`
              ${NAV_ITEM_CLASS}
              group/nav
              ${
                isActive('/about')
                  ? 'text-[#0C3028]'
                  : 'text-[#33443D]'
              }
            `}
          >
            關於寶的寶

            <ActiveIndicator
              active={isActive('/about')}
            />
          </Link>
        </li>

        {/* ==========================================
            03. PRODUCTS — MEGA MENU
        ========================================== */}

        <li
          className="relative"
          onPointerEnter={(event) =>
            handleMouseEnter(
              'products',
              event.pointerType
            )
          }
          onPointerLeave={(event) =>
            handleMouseLeave(
              'products',
              event.pointerType
            )
          }
        >

          {renderMenuButton('products', '產品介紹')}

          <div
            id="desktop-products-menu"
            className={`
              absolute left-1/2 top-full
              z-50 w-[min(560px,calc(100vw_-_32px))]
              -translate-x-1/2 pt-3
              transition-all duration-200
              motion-reduce:transition-none
              ${
                openMenu === 'products'
                  ? 'visible translate-y-0 opacity-100'
                  : 'invisible translate-y-2 opacity-0 pointer-events-none'
              }
            `}
          >

            <div
              className="
                overflow-hidden rounded-md
                border border-[#DCE5DF]
                bg-white
                shadow-[0_12px_40px_rgba(12,48,40,0.10)]
              "
            >

              {/* Mega Menu Header */}

              <div
                className="
                  border-b border-[#E1E8E3]
                  bg-[#F8FAF8] px-6 py-5
                "
              >
                <p
                  className="
                    text-[10px] font-semibold uppercase
                    tracking-[0.2em] text-[#557D6C]
                  "
                >
                  BDB Product Solutions
                </p>

                <p className="mt-2 text-lg font-semibold text-[#0C3028]">
                  探索產品系列
                </p>
              </div>

              {/* Two Column Product Menu */}

              <div className="grid grid-cols-2 divide-x divide-[#E1E8E3]">

                {/* RFID Series */}

                <div className="min-w-0 p-4">

                  <div
                    className="
                      mb-2 flex items-center gap-3
                      px-4 pb-4 pt-2
                    "
                  >

                    <span
                      className="
                        flex h-10 w-10 shrink-0
                        items-center justify-center
                        rounded-sm bg-[#EDF3EF]
                        text-[#557D6C]
                      "
                    >
                      <CpuChipIcon
                        aria-hidden="true"
                        className="h-5 w-5"
                      />
                    </span>

                    <div>

                      <p className="text-[15px] font-semibold text-[#0C3028]">
                        晶片系列
                      </p>

                      <p className="mt-1 text-[10px] tracking-wide text-[#64736B]">
                        RFID Technology
                      </p>

                    </div>

                  </div>

                  <div className="space-y-1">
                    {CHIP_LINKS.map((item) => (
                      <ProductLink
                        key={item.href}
                        item={item}
                        active={isActive(item.href)}
                        onClose={closeMenu}
                      />
                    ))}
                  </div>

                </div>

                {/* Oxygen Series */}

                <div className="min-w-0 p-4">

                  <div
                    className="
                      mb-2 flex items-center gap-3
                      px-4 pb-4 pt-2
                    "
                  >

                    <span
                      className="
                        flex h-10 w-10 shrink-0
                        items-center justify-center
                        rounded-sm bg-[#EDF3EF]
                        text-[#557D6C]
                      "
                    >
                      <CubeIcon
                        aria-hidden="true"
                        className="h-5 w-5"
                      />
                    </span>

                    <div>

                      <p className="text-[15px] font-semibold text-[#0C3028]">
                        氧艙系列
                      </p>

                      <p className="mt-1 text-[10px] tracking-wide text-[#64736B]">
                        Oxygen Systems
                      </p>

                    </div>

                  </div>

                  <div className="space-y-1">
                    {OXY_LINKS.map((item) => (
                      <ProductLink
                        key={item.href}
                        item={item}
                        active={isActive(item.href)}
                        onClose={closeMenu}
                      />
                    ))}
                  </div>

                </div>

              </div>

              {/* Mega Menu Footer */}

              <div
                className="
                  flex items-center justify-between
                  gap-4 border-t border-[#E1E8E3]
                  bg-[#F8FAF8] px-6 py-4
                "
              >

                <p className="text-xs text-[#64736B]">
                  產品選擇與商業合作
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
                  洽詢產品資訊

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

        {/* ==========================================
            04. SERVICE LOCATIONS
        ========================================== */}

        <li
          className="relative"
          onPointerEnter={(event) =>
            handleMouseEnter(
              'locations',
              event.pointerType
            )
          }
          onPointerLeave={(event) =>
            handleMouseLeave(
              'locations',
              event.pointerType
            )
          }
        >

          {renderMenuButton('locations', '服務據點')}

          <div
            id="desktop-locations-menu"
            className={`
              absolute right-0 top-full z-50
              w-[290px] pt-3
              transition-all duration-200
              motion-reduce:transition-none
              ${
                openMenu === 'locations'
                  ? 'visible translate-y-0 opacity-100'
                  : 'invisible translate-y-2 opacity-0 pointer-events-none'
              }
            `}
          >

            <div
              className="
                overflow-hidden rounded-md
                border border-[#DCE5DF]
                bg-white
                shadow-[0_12px_40px_rgba(12,48,40,0.10)]
              "
            >

              <div
                className="
                  border-b border-[#E1E8E3]
                  bg-[#F8FAF8] px-5 py-4
                "
              >
                <p
                  className="
                    text-[10px] font-semibold uppercase
                    tracking-[0.18em] text-[#557D6C]
                  "
                >
                  Service Locations
                </p>

                <p className="mt-2 text-base font-semibold text-[#0C3028]">
                  尋找服務據點
                </p>

              </div>

              <div className="space-y-1 p-2">

                {LOCATION_LINKS.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={closeMenu}
                    aria-current={
                      isActive(item.href) ? 'page' : undefined
                    }
                    className={`
                      group/location flex items-start
                      gap-3 rounded-sm px-4 py-4
                      transition-colors duration-200
                      ${
                        isActive(item.href)
                          ? 'bg-[#EDF3EF]'
                          : 'hover:bg-[#F1F5F2]'
                      }
                    `}
                  >

                    <item.Icon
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
                        group-hover/location:-translate-y-0.5
                        group-hover/location:translate-x-0.5
                        motion-reduce:transition-none
                      "
                    />

                  </Link>
                ))}

              </div>

            </div>

          </div>

        </li>

        {/* ==========================================
            05. KNOWLEDGE & RESOURCES
        ========================================== */}

        <li
          className="relative"
          onPointerEnter={(event) =>
            handleMouseEnter(
              'resources',
              event.pointerType
            )
          }
          onPointerLeave={(event) =>
            handleMouseLeave(
              'resources',
              event.pointerType
            )
          }
        >

          {renderMenuButton('resources', '相關資訊')}

          <div
            id="desktop-resources-menu"
            className={`
              absolute right-0 top-full z-50
              w-[280px] pt-3
              transition-all duration-200
              motion-reduce:transition-none
              ${
                openMenu === 'resources'
                  ? 'visible translate-y-0 opacity-100'
                  : 'invisible translate-y-2 opacity-0 pointer-events-none'
              }
            `}
          >

            <div
              className="
                overflow-hidden rounded-md
                border border-[#DCE5DF]
                bg-white
                shadow-[0_12px_40px_rgba(12,48,40,0.10)]
              "
            >

              <div
                className="
                  border-b border-[#E1E8E3]
                  bg-[#F8FAF8] px-5 py-4
                "
              >

                <p
                  className="
                    text-[10px] font-semibold uppercase
                    tracking-[0.18em] text-[#557D6C]
                  "
                >
                  Knowledge &amp; Resources
                </p>

                <p className="mt-2 text-base font-semibold text-[#0C3028]">
                  專業知識與資訊
                </p>

              </div>

              <div className="space-y-1 p-2">

                {RESOURCE_LINKS.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={closeMenu}
                    aria-current={
                      isActive(item.href) ? 'page' : undefined
                    }
                    className={`
                      group/resource flex items-start
                      gap-3 rounded-sm px-4 py-4
                      transition-colors duration-200
                      ${
                        isActive(item.href)
                          ? 'bg-[#EDF3EF]'
                          : 'hover:bg-[#F1F5F2]'
                      }
                    `}
                  >

                    <item.Icon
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
                        group-hover/resource:-translate-y-0.5
                        group-hover/resource:translate-x-0.5
                        motion-reduce:transition-none
                      "
                    />

                  </Link>
                ))}

              </div>

            </div>

          </div>

        </li>

        {/* ==========================================
            06. CUSTOMER SERVICE
        ========================================== */}

        <li>

          <Link
            href="/customer-service"
            onClick={closeMenu}
            aria-current={
              isActive('/customer-service')
                ? 'page'
                : undefined
            }
            className={`
              ${NAV_ITEM_CLASS}
              group/nav
              ${
                isActive('/customer-service')
                  ? 'text-[#0C3028]'
                  : 'text-[#33443D]'
              }
            `}
          >

            客戶服務

            <ActiveIndicator
              active={isActive('/customer-service')}
            />

          </Link>

        </li>

        {/* ==========================================
            07. CONTACT CTA
        ========================================== */}

        <li className="ml-2 lg:ml-4 xl:ml-6">

          <a
            href={LINE_URL}
            target="_blank"
            rel="noopener noreferrer"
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

            聯絡我們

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

          </a>

        </li>

      </ul>

    </nav>
  );
}
