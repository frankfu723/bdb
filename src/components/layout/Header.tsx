'use client';

import { useEffect, useRef, useState } from 'react';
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
  const headerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const header = headerRef.current;
    if (!header) return;

    // Read the actual header height; the header itself remains in document flow.
    // The first two bars exclude a temporarily expanded mobile navigation menu.
    const updateHeaderHeight = () => {
      const innerHeader = header.querySelector('header');
      if (!innerHeader) return;

      const bars = Array.from(innerHeader.children).slice(0, 2);
      const height = bars.reduce(
        (total, bar) => total + bar.getBoundingClientRect().height,
        0,
      );
      const border = Number.parseFloat(getComputedStyle(innerHeader).borderBottomWidth) || 0;
      document.documentElement.style.setProperty(
        '--site-header-height',
        `${Math.ceil(height + border)}px`,
      );
    };

    updateHeaderHeight();
    const observer = new ResizeObserver(updateHeaderHeight);
    observer.observe(header);
    return () => {
      observer.disconnect();
      document.documentElement.style.removeProperty('--site-header-height');
    };
  }, []);

  return (
    <div ref={headerRef} className="sticky top-0 z-50 w-full">
      {IS_CHINA ? <ChinaHeader /> : <TaiwanHeader />}
    </div>
  );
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
        relative w-full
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
                  h-auto w-[clamp(80px,28vw,110px)] shrink-0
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
                  whitespace-nowrap
                  text-[clamp(10px,3.15vw,12px)] font-semibold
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