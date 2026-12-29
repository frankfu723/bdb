'use client';

import Link from 'next/link';
import { useMemo, useState } from 'react';

import {
  MagnifyingGlassIcon,
  XMarkIcon,
  MapPinIcon,
  PhoneIcon,
  ClockIcon,
  ArrowUpRightIcon,
} from '@heroicons/react/24/outline';

type LocationItem = {
  name: string;
  region?: string;
  address?: string;
  hours?: string;
  phone?: string;
  mapUrl?: string;
  siteUrl?: string;
  url?: string;
  tags?: readonly string[];
};

type Props = {
  kind: 'pet' | 'human';
  items: readonly LocationItem[];
};

const CONTENT = {
  pet: {
    title: '寵物高壓氧艙服務據點',
    description:
      '查詢寵物高壓氧艙相關服務據點與合作照護場域。',
    placeholder: '搜尋醫院、合作場域或地址',
  },
  human: {
    title: '人用微壓氧艙服務據點',
    description:
      '查詢人用微壓氧艙相關服務據點與健康管理場域。',
    placeholder: '搜尋健身房、合作場域或地址',
  },
};

const ICON_CLASS =
  'mt-0.5 h-4 w-4 shrink-0 text-[#557D6C]';

function normalize(value: string) {
  return value.toLowerCase().replace(/臺/g, '台').trim();
}

function getCity(item: LocationItem) {
  const address = normalize(item.address || '');

  const match = address.match(
    /台北市|新北市|基隆市|桃園市|新竹市|新竹縣|苗栗縣|台中市|彰化縣|南投縣|雲林縣|嘉義市|嘉義縣|台南市|高雄市|屏東縣|宜蘭縣|花蓮縣|台東縣|澎湖縣|金門縣|連江縣/,
  );

  return match?.[0] || item.region || '其他地區';
}

function safeHttp(url?: string) {
  const value = url?.trim();

  return value && /^https?:\/\//i.test(value)
    ? value
    : undefined;
}

function getMapUrl(item: LocationItem) {
  return (
    safeHttp(item.mapUrl) ||
    (
      item.address
        ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(item.address)}`
        : undefined
    )
  );
}

function getPhoneHref(phone?: string) {
  const value = phone?.replace(/[\s()-]/g, '');

  return value && /^\+?\d{6,}$/.test(value)
    ? `tel:${value}`
    : undefined;
}

function LocationCard({
  item,
}: {
  item: LocationItem;
}) {
  const mapUrl = getMapUrl(item);
  const siteUrl = safeHttp(item.siteUrl) || safeHttp(item.url);
  const phoneHref = getPhoneHref(item.phone);

  return (
    <article className="
      flex h-full min-w-0 flex-col
      rounded-xl border border-[#DCE5DF]
      bg-white p-5 transition-colors
      hover:border-[#8CA99A] sm:p-6
    ">

      <p className="
        text-xs font-medium tracking-wide
        text-[#557D6C]
      ">
        {getCity(item)}
      </p>

      <h2 className="
        mt-2 break-words text-xl font-semibold
        leading-relaxed tracking-tight text-[#0C3028]
      ">
        {item.name}
      </h2>

      {item.tags && item.tags.length > 0 && (
        <div className="mt-3 flex flex-wrap gap-2">

          {item.tags.map((tag) => (
            <span
              key={tag}
              className="
                rounded-md bg-[#F3F6F3]
                px-2.5 py-1 text-xs text-[#557D6C]
              "
            >
              {tag}
            </span>
          ))}

        </div>
      )}

      <ul className="
        mt-5 flex-1 space-y-3
        text-sm leading-6 text-[#64736B]
      ">

        {item.address && (
          <li className="flex items-start gap-3">

            <MapPinIcon className={ICON_CLASS} aria-hidden="true" />

            <span className="min-w-0 break-words">
              {item.address}
            </span>

          </li>
        )}

        {item.phone && (
          <li className="flex items-start gap-3">

            <PhoneIcon className={ICON_CLASS} aria-hidden="true" />

            {phoneHref ? (
              <a
                href={phoneHref}
                className="
                  font-medium tabular-nums text-[#0C3028]
                  hover:text-[#557D6C] hover:underline
                "
              >
                {item.phone}
              </a>
            ) : (
              <span>{item.phone}</span>
            )}

          </li>
        )}

        {item.hours && (
          <li className="flex items-start gap-3">

            <ClockIcon className={ICON_CLASS} aria-hidden="true" />

            <span className="min-w-0 whitespace-pre-line break-words">
              {item.hours}
            </span>

          </li>
        )}

      </ul>

      {(mapUrl || siteUrl) && (
        <div className="
          mt-6 flex flex-wrap gap-2
          border-t border-[#E1E8E3] pt-4
        ">

          {mapUrl && (
            <a
              href={mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="
                inline-flex min-h-[44px] flex-1
                items-center justify-center gap-2
                rounded-md border border-[#DCE5DF]
                px-3 py-2 text-center text-sm
                font-medium text-[#0C3028]
                hover:bg-[#F3F6F3]
              "
            >
              <MapPinIcon
                className="h-4 w-4 shrink-0"
                aria-hidden="true"
              />

              地圖與導航
            </a>
          )}

          {siteUrl && (
            <a
              href={siteUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="
                inline-flex min-h-[44px] flex-1
                items-center justify-center gap-2
                rounded-md bg-[#0C3028]
                px-3 py-2 text-center text-sm
                font-medium text-white
                hover:bg-[#21483C]
              "
            >
              詳細資訊

              <ArrowUpRightIcon
                className="h-4 w-4 shrink-0"
                aria-hidden="true"
              />
            </a>
          )}

        </div>
      )}

    </article>
  );
}

export default function LocationDirectory({
  kind,
  items,
}: Props) {
  const content = CONTENT[kind];

  const [query, setQuery] = useState('');
  const [city, setCity] = useState('');

  const cities = useMemo(
    () => Array.from(new Set(items.map(getCity))),
    [items],
  );

  const results = useMemo(() => {
    const tokens = normalize(query)
      .split(/\s+/)
      .filter(Boolean);

    return items.filter((item) => {
      if (city && getCity(item) !== city) {
        return false;
      }

      const haystack = normalize(
        [
          item.name,
          item.region,
          getCity(item),
          item.address,
          item.phone,
          item.hours,
          ...(item.tags || []),
        ]
          .filter(Boolean)
          .join(' '),
      );

      return tokens.every(
        (token) => haystack.includes(token),
      );
    });
  }, [items, query, city]);

  return (
    <div className="w-full bg-white font-sans">

      {/* PAGE HEADER */}

      <section className="
        mx-auto w-full max-w-[1440px]
        px-5 pb-12 pt-10
        sm:px-8 sm:pb-16 sm:pt-14
        lg:px-12
      ">

        <p className="
          text-xs font-medium uppercase
          tracking-[0.2em] text-[#557D6C]
        ">
          Service Locations
        </p>

        <h1 className="
          mt-4 text-3xl font-semibold
          leading-tight tracking-tight text-[#0C3028]
          sm:text-4xl lg:text-5xl
        ">
          {content.title}
        </h1>

        <p className="mt-4 text-base leading-8 text-[#64736B]">
          {content.description}
        </p>

        {/* LOCATION TYPE NAVIGATION */}

        <nav
          aria-label="服務據點類型"
          className="
            mt-8 grid grid-cols-2 gap-3
            border-b border-[#DCE5DF] pb-5
          "
        >

          {([
            ['pet', '寵物高壓氧艙'],
            ['human', '人用微壓氧艙'],
          ] as const).map(([type, label]) => (
            <Link
              key={type}
              href={`/locations/${type}`}
              aria-current={kind === type ? 'page' : undefined}
              className={`
                rounded-lg border px-4 py-4
                text-center text-sm font-semibold
                transition-colors sm:text-base
                ${
                  kind === type
                    ? 'border-[#8CA99A] bg-[#E5EEE9] text-[#0C3028]'
                    : 'border-[#DCE5DF] bg-white text-[#64736B] hover:bg-[#F5F7F5]'
                }
              `}
            >
              {label}
            </Link>
          ))}

        </nav>

        {/* SEARCH AND CITY FILTER */}

        <div className="
          mt-6 grid grid-cols-1 gap-3
          sm:grid-cols-[minmax(0,1fr)_220px]
        ">

          <div className="relative">

            <MagnifyingGlassIcon
              aria-hidden="true"
              className="
                pointer-events-none absolute left-4 top-1/2
                h-5 w-5 -translate-y-1/2 text-[#557D6C]
              "
            />

            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              aria-label="搜尋服務據點"
              placeholder={content.placeholder}
              className="
                w-full rounded-lg border border-[#DCE5DF]
                px-12 py-3.5 text-sm text-[#0C3028]
                outline-none focus:border-[#557D6C]
                focus:ring-1 focus:ring-[#557D6C]
                [&::-webkit-search-cancel-button]:hidden
              "
            />

            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="清除搜尋"
                className="
                  absolute right-3 top-1/2
                  flex h-8 w-8 -translate-y-1/2
                  items-center justify-center rounded-md
                  text-[#64736B] hover:bg-[#F3F6F3]
                "
              >
                <XMarkIcon className="h-4 w-4" aria-hidden="true" />
              </button>
            )}

          </div>

          <select
            value={city}
            onChange={(event) => setCity(event.target.value)}
            aria-label="選擇縣市"
            className="
              w-full rounded-lg border border-[#DCE5DF]
              bg-white px-4 py-3.5 text-sm
              text-[#0C3028] outline-none
              focus:border-[#557D6C]
            "
          >
            <option value="">全部縣市</option>

            {cities.map((name) => (
              <option key={name} value={name}>
                {name}
              </option>
            ))}

          </select>

        </div>

        {/* RESULT COUNT */}

        <div className="mt-5 flex items-center justify-between gap-3">

          <p aria-live="polite" className="text-sm text-[#64736B]">

            {city ? `${city} · ` : ''}

            共 {results.length} 個合作據點

          </p>

          {(city || query) && (
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setCity('');
              }}
              className="
                text-sm font-medium text-[#557D6C]
                hover:underline
              "
            >
              清除篩選
            </button>
          )}

        </div>

        {/* LOCATION GRID */}

        {results.length > 0 ? (
          <div className="
            mt-5 grid grid-cols-1 gap-4
            sm:grid-cols-2 lg:grid-cols-3
            lg:gap-6
          ">

            {results.map((item, index) => (
              <LocationCard
                key={`${item.name}-${item.address || ''}-${index}`}
                item={item}
              />
            ))}

          </div>
        ) : (
          <div className="
            mt-5 rounded-xl border border-[#DCE5DF]
            bg-[#F5F7F5] px-6 py-14 text-center
          ">

            <MagnifyingGlassIcon
              className="mx-auto h-7 w-7 text-[#557D6C]"
              aria-hidden="true"
            />

            <p className="mt-4 font-semibold text-[#0C3028]">
              查無符合條件的合作據點
            </p>

            <p className="mt-2 text-sm text-[#64736B]">
              請調整搜尋關鍵字或縣市篩選。
            </p>

          </div>
        )}

        <p className="mt-7 text-xs leading-6 text-[#64736B]">
          實際設備配置、服務內容、營業時間及預約方式，
          請以各合作場域的最新公告或現場確認為準。
        </p>

      </section>

    </div>
  );
}
