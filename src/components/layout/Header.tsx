'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';

import TopBar from './TopBar';
import DesktopNav from './DesktopNav';
import MobileNav from './MobileNav';

import { IS_CHINA } from '@/config/site';

import {
  HEADER_CONTENT,
} from '@/data/regional/header';

import {
  COMPANY_CONTENT,
} from '@/data/regional/company';

export default function Header() {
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
        className="
          mx-auto flex h-[100px]
          max-w-[1200px]
          items-center justify-between
          px-4 sm:px-10
        "
      >
        {/* Brand Logo */}

        <Link
          href="/"
          aria-label={HEADER_CONTENT.homeLabel}
          className="flex shrink-0 items-center"
        >
          <Image
            src={HEADER_CONTENT.logo}
            alt={HEADER_CONTENT.logoAlt}
            width={IS_CHINA ? 1050 : 400}
            height={IS_CHINA ? 425 : 400}
            priority
            className={
              IS_CHINA
                ? `
                  h-auto w-[145px]
                  max-h-[75px]
                  object-contain object-left
                  sm:w-[180px]
                  lg:w-[205px]
                `
                : `
                  h-[176px] w-[220px]
                  object-contain
                  sm:h-[240px] sm:w-[300px]
                `
            }
          />

          {IS_CHINA && (
            <span
              className="
                ml-2 whitespace-nowrap
                text-lg font-semibold
                tracking-wide text-[#0C3028]
                sm:ml-3 sm:text-xl
              "
            >
              {COMPANY_CONTENT.brandShort}
            </span>
          )}
        </Link>

        {/* Desktop Navigation */}

        <DesktopNav
          partnerRegions={HEADER_CONTENT.partnerRegions}
        />

        {/* Mobile Menu Button */}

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

      {/* Mobile Navigation */}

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