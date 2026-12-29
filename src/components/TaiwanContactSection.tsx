import type { FormEventHandler } from 'react';

import {
  PhoneIcon,
  EnvelopeIcon,
  MapPinIcon,
  ClockIcon,
  ArrowUpRightIcon,
  ArrowRightIcon,
  ChevronDownIcon,
} from '@heroicons/react/24/outline';

import {
  COMPANY_CONTENT,
  COMPANY_PHONE_HREF,
} from '@/data/regional/company';

import {
  CHIP_LINKS,
  OXY_LINKS,
} from '@/data/regional/header';

import { MSG } from '@/lib/contact';

type Props = {
  formId: string;
  sending: boolean;
  enabled: boolean;
  note: string | null;
  onSubmit: FormEventHandler<HTMLFormElement>;
  onInput: () => void;
};

const INPUT_CLASS = `
  mt-2 w-full min-w-0 rounded-lg
  border border-[#DCE5DF] bg-white
  px-4 py-3 text-sm text-[#0C3028]
  placeholder:text-gray-400
  outline-none transition-colors
  focus:border-[#557D6C]
  focus:ring-1 focus:ring-[#557D6C]
  disabled:bg-[#F5F7F5]
`;

const LABEL_CLASS =
  'block text-sm font-medium text-[#0C3028]';

const ICON_CLASS =
  'mt-0.5 h-5 w-5 shrink-0 text-[#557D6C]';

const TOPICS = Array.from(
  new Set([
    ...CHIP_LINKS.map((item) => item.title),
    ...OXY_LINKS.map((item) => item.title),
    '設備安裝與售後服務',
    '商業合作',
    '其他諮詢',
  ]),
);

export default function TaiwanContactSection({
  formId,
  sending,
  enabled,
  note,
  onSubmit,
  onInput,
}: Props) {
  const company = COMPANY_CONTENT;

  const isSuccess = note === MSG.ok;

  return (
    <section className="
      mx-auto w-full max-w-[1440px]
      px-5 py-12 font-sans
      sm:px-8 sm:py-16 lg:px-12
    ">

      {/* SECTION HEADING */}

      <div className="mb-8 sm:mb-10">

        <p className="
          text-xs font-medium uppercase
          tracking-[0.2em] text-[#557D6C]
        ">
          Contact BDB International
        </p>

        <h2 className="
          mt-3 text-3xl font-semibold
          tracking-tight text-[#0C3028]
          md:text-4xl
        ">
          聯絡我們
        </h2>

        <p className="mt-4 text-base leading-7 text-[#64736B]">
          歡迎洽詢產品資訊、設備導入、售後服務及商業合作。
        </p>

      </div>

      <div className="
        grid grid-cols-1 items-start gap-6
        lg:grid-cols-[0.8fr_1.2fr]
        lg:gap-10
      ">

        {/* CONTACT INFORMATION */}

        <div className="
          rounded-xl border border-[#DCE5DF]
          bg-[#F3F6F3] p-6 sm:p-8
        ">

          <h3 className="text-xl font-semibold text-[#0C3028]">
            {company.name}
          </h3>

          <p className="
            mt-2 text-xs font-medium uppercase
            tracking-widest text-[#557D6C]
          ">
            {company.brandSubtitle}
          </p>

          <address className="
            mt-7 space-y-6 not-italic
            text-sm leading-7 text-[#64736B]
          ">

            {company.phone && (
              <div className="flex items-start gap-4">

                <PhoneIcon className={ICON_CLASS} aria-hidden="true" />

                <div className="min-w-0">

                  <p className="text-xs font-medium text-[#557D6C]">
                    服務電話
                  </p>

                  <a
                    href={COMPANY_PHONE_HREF}
                    className="
                      mt-1 inline-block text-xl font-semibold
                      tabular-nums text-[#0C3028]
                      hover:text-[#557D6C]
                    "
                  >
                    {company.phone}
                  </a>

                </div>

              </div>
            )}

            {company.email && (
              <div className="flex items-start gap-4">

                <EnvelopeIcon className={ICON_CLASS} aria-hidden="true" />

                <div className="min-w-0">

                  <p className="text-xs font-medium text-[#557D6C]">
                    電子信箱
                  </p>

                  <a
                    href={`mailto:${company.email}`}
                    className="
                      mt-1 block break-all
                      text-[#0C3028] hover:text-[#557D6C]
                    "
                  >
                    {company.email}
                  </a>

                </div>

              </div>
            )}

            {company.addressLines.length > 0 && (
              <div className="flex items-start gap-4">

                <MapPinIcon className={ICON_CLASS} aria-hidden="true" />

                <div className="min-w-0">

                  <p className="text-xs font-medium text-[#557D6C]">
                    公司地址
                  </p>

                  <div className="mt-1 text-[#0C3028]">
                    {company.addressLines.map((line) => (
                      <p key={line}>{line}</p>
                    ))}
                  </div>

                  {company.mapHref && (
                    <a
                      href={company.mapHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="
                        mt-2 inline-flex items-center gap-2
                        text-xs font-medium text-[#557D6C]
                        hover:underline
                      "
                    >
                      查看地圖

                      <ArrowUpRightIcon
                        className="h-3.5 w-3.5"
                        aria-hidden="true"
                      />
                    </a>
                  )}

                </div>

              </div>
            )}

            {company.businessHours && (
              <div className="flex items-start gap-4">

                <ClockIcon className={ICON_CLASS} aria-hidden="true" />

                <div className="min-w-0">

                  <p className="text-xs font-medium text-[#557D6C]">
                    服務時間
                  </p>

                  <p className="mt-1 text-[#0C3028]">
                    {company.businessHours}
                  </p>

                  <p className="text-xs text-[#64736B]">
                    {company.businessHoursNote}
                  </p>

                </div>

              </div>
            )}

          </address>

          {company.contactHref && (
            <a
              href={company.contactHref}
              target={company.contactExternal ? '_blank' : undefined}
              rel={company.contactExternal ? 'noopener noreferrer' : undefined}
              className="
                mt-8 flex items-center justify-between gap-3
                rounded-lg bg-[#0C3028] px-5 py-3.5
                text-sm font-medium text-white
                transition-colors hover:bg-[#21483C]
              "
            >
              LINE 線上諮詢

              <ArrowUpRightIcon
                className="h-4 w-4"
                aria-hidden="true"
              />
            </a>
          )}

        </div>

        {/* CONTACT FORM */}

        <div className="
          min-w-0 rounded-xl
          border border-[#DCE5DF]
          bg-white p-6 sm:p-8
        ">

          <h3 className="text-xl font-semibold text-[#0C3028]">
            線上諮詢
          </h3>

          <p className="mt-2 text-xs leading-6 text-[#64736B]">
            標示 * 為必填欄位。
          </p>

          <form
            onSubmit={onSubmit}
            onInput={onInput}
            aria-busy={sending}
            className="mt-6"
          >

            <fieldset
              disabled={!enabled || sending}
              className="min-w-0 space-y-5 border-0 p-0"
            >

              {/* HONEYPOT */}

              <input
                type="text"
                name="website"
                className="hidden"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
              />

              {/* NAME AND PHONE */}

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

                <div>
                  <label
                    htmlFor={`${formId}-name`}
                    className={LABEL_CLASS}
                  >
                    姓名 <span className="text-red-600">*</span>
                  </label>

                  <input
                    id={`${formId}-name`}
                    name="name"
                    required
                    maxLength={100}
                    autoComplete="name"
                    placeholder="請輸入姓名"
                    className={INPUT_CLASS}
                  />
                </div>

                <div>
                  <label
                    htmlFor={`${formId}-phone`}
                    className={LABEL_CLASS}
                  >
                    聯絡電話 <span className="text-red-600">*</span>
                  </label>

                  <input
                    id={`${formId}-phone`}
                    name="phone"
                    type="tel"
                    required
                    maxLength={50}
                    autoComplete="tel"
                    placeholder="請輸入電話"
                    className={INPUT_CLASS}
                  />
                </div>

              </div>

              {/* EMAIL */}

              <div>
                <label
                  htmlFor={`${formId}-email`}
                  className={LABEL_CLASS}
                >
                  電子信箱 <span className="text-red-600">*</span>
                </label>

                <input
                  id={`${formId}-email`}
                  name="email"
                  type="email"
                  required
                  maxLength={254}
                  autoComplete="email"
                  placeholder="name@example.com"
                  className={INPUT_CLASS}
                />
              </div>

              {/* PRODUCT CATEGORY */}

              <div>
                <label
                  htmlFor={`${formId}-topic`}
                  className={LABEL_CLASS}
                >
                  諮詢類型
                </label>

                <div className="relative">

                  <select
                    id={`${formId}-topic`}
                    name="topic"
                    defaultValue=""
                    className={`${INPUT_CLASS} appearance-none pr-10`}
                  >
                    <option value="">請選擇諮詢類型（選填）</option>

                    {TOPICS.map((topic) => (
                      <option key={topic} value={topic}>
                        {topic}
                      </option>
                    ))}
                  </select>

                  <ChevronDownIcon
                    aria-hidden="true"
                    className="
                      pointer-events-none absolute
                      right-4 top-[calc(50%+4px)]
                      h-4 w-4 -translate-y-1/2
                      text-[#557D6C]
                    "
                  />

                </div>

              </div>

              {/* MESSAGE */}

              <div>
                <label
                  htmlFor={`${formId}-message`}
                  className={LABEL_CLASS}
                >
                  諮詢內容 <span className="text-red-600">*</span>
                </label>

                <textarea
                  id={`${formId}-message`}
                  name="message"
                  required
                  rows={5}
                  maxLength={4800}
                  placeholder="請簡述您的產品需求或希望了解的資訊"
                  className={`${INPUT_CLASS} resize-y`}
                />
              </div>

              {/* SUBMIT BUTTON */}

              <button
                type="submit"
                disabled={!enabled || sending}
                className="
                  inline-flex w-full items-center justify-between
                  gap-6 rounded-lg bg-[#0C3028]
                  px-5 py-3.5 text-sm font-semibold
                  text-white transition-colors
                  hover:bg-[#21483C]
                  disabled:cursor-not-allowed
                  disabled:opacity-60 sm:w-auto sm:min-w-[200px]
                "
              >
                {!enabled
                  ? '線上諮詢暫未開放'
                  : sending
                    ? '送出中…'
                    : '送出諮詢'}

                <ArrowRightIcon
                  className="h-4 w-4"
                  aria-hidden="true"
                />
              </button>

            </fieldset>

            {/* SUBMISSION STATUS */}

            <div role="status" aria-live="polite">

              {note && (
                <p
                  className={`
                    mt-4 rounded-lg border px-4 py-3
                    text-sm leading-6
                    ${
                      isSuccess
                        ? 'border-[#D0E1D5] bg-[#EDF5EF] text-[#0C3028]'
                        : 'border-red-200 bg-red-50 text-red-700'
                    }
                  `}
                >
                  {note}
                </p>
              )}

              {!enabled && (
                <p className="mt-4 text-sm leading-6 text-[#64736B]">
                  歡迎透過客服電話或 LINE 與我們聯繫。
                </p>
              )}

            </div>

          </form>

        </div>

      </div>

    </section>
  );
}
