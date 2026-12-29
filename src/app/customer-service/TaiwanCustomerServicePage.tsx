import Link from 'next/link';

import {
  ArrowRightIcon,
  ArrowUpRightIcon,
  PhoneIcon,
} from '@heroicons/react/24/outline';

import TaiwanCustomerServiceFAQ from '@/components/faq/TaiwanCustomerServiceFAQ';
import Contraindications from '@/components/Contraindications';
import Certificates from '@/components/Certificates';
import ContactSection from '@/components/ContactSection';

import {
  CUSTOMER_SERVICE_CONTENT,
  CUSTOMER_SERVICE_LINKS,
} from '@/data/regional/customer-service';

import {
  ABOUT_CERTIFICATES,
} from '@/data/regional/about';

const CONTAINER =
  'mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12';

export default function TaiwanCustomerServicePage() {
  const {
    breadcrumb,
    hero,
    contact,
    support,
    faq,
  } = CUSTOMER_SERVICE_CONTENT;

  const supportLinks = CUSTOMER_SERVICE_LINKS.filter(
    (item) =>
      item.href !== '#certifications' ||
      ABOUT_CERTIFICATES.length > 0,
  );

  return (
    <div className="w-full bg-white font-sans text-[#33443D]">

      {/* CUSTOMER SERVICE HERO */}

      <section className="border-b border-[#DCE5DF] bg-[#F3F6F3]">

        <div className={`${CONTAINER} py-8 sm:py-12`}>

          <nav
            aria-label={breadcrumb.ariaLabel}
            className="
              mb-8 flex flex-wrap items-center
              gap-3 text-xs text-[#64736B]
            "
          >
            <Link href="/" className="hover:text-[#0C3028]">
              {breadcrumb.home}
            </Link>

            <span aria-hidden="true">/</span>

            <span aria-current="page" className="text-[#0C3028]">
              {breadcrumb.current}
            </span>
          </nav>

          <div className="
            grid grid-cols-1 items-center gap-8
            lg:grid-cols-[1.4fr_0.6fr]
            lg:gap-16
          ">

            {/* INTRODUCTION */}

            <div className="min-w-0">

              <p className="
                text-xs font-medium uppercase
                tracking-[0.2em] text-[#557D6C]
              ">
                {hero.eyebrow}
              </p>

              <h1 className="
                mt-4 text-4xl font-semibold
                tracking-tight text-[#0C3028]
                sm:text-5xl
              ">
                {hero.title}
              </h1>

              <p className="
                mt-4 text-xl font-medium
                leading-relaxed text-[#557D6C]
                sm:text-2xl
              ">
                {hero.subtitle}
              </p>

              <p className="
                mt-4 max-w-2xl text-base
                leading-8 text-[#64736B]
              ">
                {hero.description}
              </p>

            </div>

            {/* CONTACT INFORMATION */}

            {contact && (
              <div className="
                rounded-xl border border-[#DCE5DF]
                bg-white p-5 sm:p-7
              ">

                <div className="flex items-center gap-2">

                  <PhoneIcon
                    aria-hidden="true"
                    className="h-5 w-5 text-[#557D6C]"
                  />

                  <h2 className="text-sm font-medium text-[#64736B]">
                    客服專線
                  </h2>

                </div>

                {contact.phone && (
                  <a
                    href={contact.phoneHref || undefined}
                    className="
                      mt-3 inline-block text-2xl font-semibold
                      tracking-tight tabular-nums text-[#0C3028]
                      hover:text-[#557D6C]
                    "
                  >
                    {contact.phone}
                  </a>
                )}

                {contact.businessHours && (
                  <div className="mt-3 text-sm leading-6 text-[#64736B]">
                    <p>{contact.businessHours}</p>

                    {contact.businessHoursNote && (
                      <p className="text-xs">
                        {contact.businessHoursNote}
                      </p>
                    )}
                  </div>
                )}

                {contact.href && (
                  <a
                    href={contact.href}
                    target={contact.external ? '_blank' : undefined}
                    rel={contact.external ? 'noopener noreferrer' : undefined}
                    className="
                      mt-5 flex items-center justify-between gap-3
                      rounded-md bg-[#0C3028] px-4 py-3
                      text-sm font-medium text-white
                      transition-colors hover:bg-[#21483C]
                    "
                  >
                    {support.contactLabel}

                    <ArrowUpRightIcon
                      className="h-4 w-4"
                      aria-hidden="true"
                    />
                  </a>
                )}

              </div>
            )}

          </div>

          {/* QUICK PAGE NAVIGATION */}

          <nav
            aria-label="客戶服務快速導覽"
            className="
              mt-8 grid grid-cols-2 gap-2
              border-t border-[#DCE5DF] pt-5
              lg:grid-cols-4 lg:gap-4
            "
          >

            {supportLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="
                  flex items-center justify-between
                  gap-2 rounded-md px-3 py-3
                  text-sm font-medium text-[#0C3028]
                  transition-colors hover:bg-white
                "
              >
                {item.title}

                <ArrowRightIcon
                  className="h-4 w-4 shrink-0 text-[#557D6C]"
                  aria-hidden="true"
                />
              </Link>
            ))}

          </nav>

        </div>

      </section>

      {/* FAQ */}

      <section
        id="faq"
        className={`${CONTAINER} scroll-mt-36 py-10 sm:py-14`}
      >

        <h2 className="
          text-3xl font-semibold tracking-tight
          text-[#0C3028] md:text-4xl
        ">
          {faq.title}
        </h2>

        <p className="mt-3 text-base leading-7 text-[#64736B]">
          {faq.description}
        </p>

        <div className="mt-7">
          <TaiwanCustomerServiceFAQ />
        </div>

        <p className="
          mt-5 text-xs leading-6
          text-[#64736B] sm:text-sm
        ">
          {faq.notice}
        </p>

      </section>

      {/* SAFETY & PRECAUTIONS */}

      <section
        id="precautions"
        className="
          scroll-mt-36 border-t
          border-[#E1E8E3] bg-white
        "
      >
        <Contraindications />
      </section>

      {/* PRODUCT CERTIFICATES */}

      {ABOUT_CERTIFICATES.length > 0 && (
        <section
          id="certifications"
          className="
            scroll-mt-36 border-t
            border-[#E1E8E3] bg-white
          "
        >
          <Certificates certs={ABOUT_CERTIFICATES} />
        </section>
      )}

      {/* CONTACT FORM */}

      {contact && (
        <section
          id="contact"
          className="
            scroll-mt-36 border-t
            border-[#E1E8E3] bg-white
          "
        >
          <ContactSection />
        </section>
      )}

    </div>
  );
}
