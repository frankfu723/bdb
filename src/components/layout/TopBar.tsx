import Image from 'next/image';
import Link from 'next/link';

import { TOP_BAR_CONTENT } from '@/data/regional/header';

export default function TopBar() {
  const {
    socialLinks,
    phone,
    contactHref,
    contactLabel,
    phoneLabel,
  } = TOP_BAR_CONTENT;

  return (
    <div className="bg-white border-b relative z-50">
      <div className="w-full max-w-[1200px] mx-auto px-4 sm:px-10">

        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center h-auto sm:h-[64px] py-3 sm:py-0">

          {/* 社群連結 */}
          <div className="flex justify-center sm:justify-start items-center gap-3 sm:gap-4">

            {socialLinks.map((social) => (
              <a
                key={social.name}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.name}
                className="hover:opacity-80 transition-opacity"
              >
                <Image
                  src={social.icon}
                  alt={social.name}
                  width={22}
                  height={22}
                />
              </a>
            ))}

            {/* 無社群連結時，手機版顯示聯絡入口 */}
            {socialLinks.length === 0 && (
              <Link
                href={contactHref}
                className="sm:hidden text-sm leading-[22px] text-green-900 font-semibold"
              >
                {contactLabel}
              </Link>
            )}

          </div>

          {/* 桌機版電話與聯絡按鈕 */}
          <div className="hidden sm:flex items-center gap-4 md:gap-6">

            <Link
              href={contactHref}
              className="inline-flex items-center justify-center rounded px-4 py-2 text-sm sm:text-base
                         border border-green-900 text-green-900
                         hover:bg-green-900 hover:text-white transition-colors"
            >
              {contactLabel}
            </Link>

            {phone && (
              <a
                href={contactHref}
                className="text-green-900 tracking-wide text-base sm:text-xl md:text-2xl font-semibold"
                aria-label={`${phoneLabel} ${phone}`}
              >
                {phone}
              </a>
            )}

          </div>

        </div>

      </div>
    </div>
  );
}