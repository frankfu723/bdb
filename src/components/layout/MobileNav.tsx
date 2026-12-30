'use client';

import Link from 'next/link';
import { IS_CHINA } from '@/config/site';
import { FaChevronDown } from 'react-icons/fa';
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

type Props = {
  partnerRegions: PartnerRegion[];
  toggleRegion: (region: string) => void;
  mobileRegionOpen: Record<string, boolean>;
  closeMenu: () => void;
};

export default function MobileNav({
  partnerRegions,
  toggleRegion,
  mobileRegionOpen,
  closeMenu,
}: Props) {
  const isProductsOpen = !!mobileRegionOpen.products;
  const isLocationsOpen = !!mobileRegionOpen.locations;
  const isResourcesOpen = !!mobileRegionOpen.resources;

  const caretCls = (open: boolean) =>
    `shrink-0 transition-transform duration-200 ${
      open ? 'rotate-180' : ''
    }`;

  const renderLinks = (links: NavLink[]) =>
    links.map((item) => (
      <Link
        key={item.href}
        href={item.href}
        onClick={closeMenu}
        className="block text-gray-700 hover:text-green-700"
      >
        {item.title}
      </Link>
    ));

  return (
    <nav
      aria-label={NAV_CONTENT.ariaLabel}
      className={`sm:hidden bg-white border-t font-serif font-semibold ${IS_CHINA ? 'max-h-[calc(100dvh_-_var(--site-header-height,144px))] overflow-y-auto overscroll-contain' : ''}`}
    >
      <ul className="flex flex-col items-start p-4 space-y-4 text-base text-green-900">

        {/* 首頁 */}
        <li>
          <Link
            href="/"
            onClick={closeMenu}
            className="hover:text-green-700"
          >
            {NAV_CONTENT.home}
          </Link>
        </li>

        {/* 關於我們 */}
        <li>
          <Link
            href="/about"
            onClick={closeMenu}
            className="hover:text-green-700"
          >
            {NAV_CONTENT.about}
          </Link>
        </li>

        {/* 產品介紹 */}
        <li className="w-full">

          <button
            type="button"
            onClick={() => toggleRegion('products')}
            className="w-full flex items-center justify-between hover:text-green-700"
            aria-expanded={isProductsOpen}
            aria-controls="mobile-products-panel"
          >
            <span>{NAV_CONTENT.products}</span>

            <FaChevronDown
              className={caretCls(isProductsOpen)}
              aria-hidden
            />
          </button>

          {isProductsOpen && (
            <div
              id="mobile-products-panel"
              className="pl-4 mt-2 space-y-2"
            >

              {IS_CHINA ? (
                <div className="divide-y divide-[#E1E8E3]">
                  {CN_PRODUCT_MENU_GROUPS.map((group) => (
                    <div key={group.id} className="space-y-2 py-3 first:pt-1">
                      <p className="text-sm font-semibold text-[#557D6C]">
                        {group.title}
                      </p>
                      {renderLinks(group.links)}
                    </div>
                  ))}
                </div>
              ) : (
                <>
                  {/* RFID 晶片系列 */}
                  <div className="tracking-wide text-green-800/80 select-none">
                    {NAV_CONTENT.chipSeries}
                  </div>
                  {renderLinks(CHIP_LINKS)}
                  <hr className="my-3 border-green-100" />
                  {/* 氧艙系列 */}
                  <div className="tracking-wide text-green-800/80 select-none">
                    {NAV_CONTENT.oxySeries}
                  </div>
                  {renderLinks(OXY_LINKS)}
                </>
              )}

            </div>
          )}

        </li>

        {/* 服務據點 */}
        {NAV_CONTENT.showLocations && (
          <li className="w-full">

            <button
              type="button"
              onClick={() => toggleRegion('locations')}
              className="w-full flex items-center justify-between hover:text-green-700"
              aria-expanded={isLocationsOpen}
              aria-controls="mobile-locations-panel"
            >
              <span>{NAV_CONTENT.locations}</span>

              <FaChevronDown
                className={caretCls(isLocationsOpen)}
                aria-hidden
              />
            </button>

            {isLocationsOpen && (
              <div
                id="mobile-locations-panel"
                className="pl-4 mt-2 space-y-2"
              >
                {renderLinks(LOCATION_LINKS)}

                {partnerRegions.length > 0 && (
                  <div className="my-2">
                    <hr className="border-green-100" />
                  </div>
                )}
              </div>
            )}

          </li>
        )}

        {/* 相關資訊 */}
        <li className="w-full">

          <button
            type="button"
            onClick={() => toggleRegion('resources')}
            className="w-full flex items-center justify-between hover:text-green-700"
            aria-expanded={isResourcesOpen}
            aria-controls="mobile-resources-panel"
          >
            <span>{NAV_CONTENT.resources}</span>

            <FaChevronDown
              className={caretCls(isResourcesOpen)}
              aria-hidden
            />
          </button>

          {isResourcesOpen && (
            <div
              id="mobile-resources-panel"
              className="pl-4 mt-2 space-y-2"
            >
              {renderLinks(RESOURCE_LINKS)}
            </div>
          )}

        </li>

        {/* 客戶服務 */}
        <li>
          <Link
            href="/customer-service"
            onClick={closeMenu}
            className="hover:text-green-700"
          >
            {NAV_CONTENT.customerService}
          </Link>
        </li>

        {/* 聯絡我們 */}
        <li>
          <Link
            href={NAV_CONTENT.contactHref}
            target={
              NAV_CONTENT.contactExternal ? '_blank' : undefined
            }
            rel={
              NAV_CONTENT.contactExternal
                ? 'noopener noreferrer'
                : undefined
            }
            onClick={closeMenu}
            className="hover:text-green-700"
          >
            {NAV_CONTENT.contact}
          </Link>
        </li>

      </ul>
    </nav>
  );
}