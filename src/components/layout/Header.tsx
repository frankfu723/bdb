'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';

import TopBar from './TopBar';
import TaiwanHeader from './TaiwanHeader';
import DesktopNav from './DesktopNav';
import MobileNav from './MobileNav';

import { IS_CHINA } from '@/config/site';

import {
  HEADER_CONTENT,
} from '@/data/regional/header';

import {
  COMPANY_CONTENT,
} from '@/data/regional/company';

// ==================================================
// HEADER
// ==================================================

export default function Header() {
  return IS_CHINA ? <ChinaHeader /> : <TaiwanHeader />;
}

function ChinaHeader() {
  const [mobileMenuOpen, setMobileMenuOpen] =
    useState(false);

  const [mobileRegionOpen, setMobileRegionOpen] =
    useState<Record<string, boolean>>({});

  useEffect(() => {
    if (!mobileMenuOpen) {
      setMobileRegionOpen({});
    }
  }, [mobileMenuOpen]);

  const toggleRegion = (region: string) => {
    setMobileRegionOpen((prev) => ({
      ...prev,
      [region]: !prev[region],
    }));
  };

  return (
    <header
      className="
        fixed left-0 top-0 z-50 w-full
        border-b border-gray-200
        bg-white font-sans font-semibold
        shadow-md
      "
    >
      <TopBar />

      <div
        className={`
          mx-auto flex h-[100px]
          items-center justify-between
          ${
            IS_CHINA
              ? 'max-w-[1320px] px-4 sm:px-5 xl:px-10'
              : 'max-w-[1200px] px-4 sm:px-10'
          }
        `}
      >

        {/* ==========================================
            BRAND IDENTITY
        ========================================== */}

        <Link
          href="/"
          aria-label={HEADER_CONTENT.homeLabel}
          className={
            IS_CHINA
              ? `
                flex shrink-0 items-center gap-2
                sm:flex-col sm:gap-1
                xl:flex-row xl:gap-4
              `
              : 'flex shrink-0 items-center'
          }
        >

          {/* OFFICIAL LOGO */}

          <Image
            src={HEADER_CONTENT.logo}
            alt={HEADER_CONTENT.logoAlt}
            width={IS_CHINA ? 1050 : 400}
            height={IS_CHINA ? 425 : 400}
            priority
            className={
              IS_CHINA
                ? `
                  h-auto w-[110px]
                  max-h-[75px]
                  object-contain object-left
                  sm:w-[130px]
                  lg:w-[155px]
                  xl:w-[185px]
                `
                : `
                  h-[176px] w-[220px]
                  object-contain
                  sm:h-[240px] sm:w-[300px]
                `
            }
          />

          {/* CHINA COMPANY LEGAL NAME */}

          {IS_CHINA && (
            <>

              {/* DESKTOP DIVIDER */}

              <span
                aria-hidden="true"
                className="
                  hidden h-8 w-px shrink-0
                  bg-[#91B6A7]
                  xl:block
                "
              />

              {/* COMPANY NAME */}

              <span
                className="
                  max-w-[10em]
                  text-xs font-semibold
                  leading-[1.5]
                  tracking-normal
                  text-[#0C3028]
                  sm:max-w-none
                  sm:whitespace-nowrap
                  sm:text-[13px]
                  xl:text-[15px]
                "
              >
                {COMPANY_CONTENT.name}
              </span>

            </>
          )}

        </Link>

        {/* ==========================================
            DESKTOP NAVIGATION
        ========================================== */}

        <DesktopNav
          partnerRegions={HEADER_CONTENT.partnerRegions}
        />

        {/* ==========================================
            MOBILE MENU BUTTON
        ========================================== */}

        <button
          type="button"
          className="
            flex h-10 w-10 shrink-0
            items-center justify-center
            sm:hidden
          "
          onClick={() => {
            setMobileMenuOpen((prev) => !prev);
          }}
          aria-label={HEADER_CONTENT.menuLabel}
          aria-expanded={mobileMenuOpen}
        >
          <svg
            className="h-6 w-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d={
                mobileMenuOpen
                  ? 'M6 18L18 6M6 6l12 12'
                  : 'M4 6h16M4 12h16M4 18h16'
              }
            />
          </svg>
        </button>

      </div>

      {/* ==========================================
          MOBILE NAVIGATION
      ========================================== */}

      {mobileMenuOpen && (
        <MobileNav
          partnerRegions={HEADER_CONTENT.partnerRegions}
          toggleRegion={toggleRegion}
          mobileRegionOpen={mobileRegionOpen}
          closeMenu={() => setMobileMenuOpen(false)}
        />
      )}

    </header>
  );
}