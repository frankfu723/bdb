'use client';

import Image from 'next/image';

import TaiwanContactSection from './TaiwanContactSection';
import { useEffect, useId, useRef, useState } from 'react';

import {
  IS_CHINA,
  CONTACT_FORM_ENABLED,
} from '@/config/site';

import {
  MSG,
  isEmail,
  fetchJsonWithTimeout,
} from '@/lib/contact';

// ==================================================
// REGIONAL CONTENT
// ==================================================

const t = (tw: string, cn: string): string =>
  IS_CHINA ? cn : tw;

const FORM_ENABLED = CONTACT_FORM_ENABLED;

const TEXT = {
  title: t('聯絡我們', '联系我们'),

  description: t(
    '我們重視您的聲音，提供即時且專業的協助！',
    '欢迎咨询产品信息、技术支持与商务合作。',
  ),

  backgroundAlt: t('城市背景', '城市背景'),

  name: t('姓名', '姓名'),

  namePlaceholder: t(
    '請輸入您的姓名',
    '请输入您的姓名',
  ),

  phone: t('電話', '电话'),

  phonePlaceholder: t(
    '請輸入您的電話',
    '请输入您的电话',
  ),

  phoneValidation: t(
    '請輸入有效的電話號碼',
    '请输入有效的电话号码',
  ),

  email: t('電子信箱', '电子邮箱'),

  emailPlaceholder: t(
    '請輸入您的電子信箱',
    '请输入您的电子邮箱',
  ),

  message: t('內容', '内容'),

  messagePlaceholder: t(
    '請輸入您的洽詢內容',
    '请输入您的咨询内容',
  ),

  sending: t('送出中…', '提交中…'),

  submit: t('填完送出 →', '提交咨询 →'),

  unavailable: t(
    '暫未開放',
    '暂未开放',
  ),

  unavailableMessage: t(
    '線上諮詢功能暫未開放。',
    '在线咨询功能暂未开放。',
  ),

  serviceUnavailable: t(
    '服務暫時無法使用，請稍後再試。',
    '服务暂时无法使用，请稍后再试。',
  ),
};

// ==================================================
// SHARED INPUT STYLES
// ==================================================

const INPUT_CLASS = `
  mt-2 w-full rounded-md
  border border-black
  bg-black/30 px-4 py-3
  text-base text-white
  placeholder-white/80
  caret-white backdrop-blur-sm
  focus:outline-none focus:ring-2
  focus:ring-black
`;

// ==================================================
// CONTACT SECTION
// ==================================================

export default function ContactSection() {
  const [sending, setSending] = useState(false);

  const [note, setNote] =
    useState<string | null>(null);

  const formId = useId();

  const clearNoteTimer = useRef<
    ReturnType<typeof setTimeout> | null
  >(null);

  // ==================================================
  // NOTIFICATION
  // ==================================================

  function showNote(
    msg: string,
    autoClearMs = IS_CHINA ? 5000 : 0,
  ) {
    setNote(msg);

    if (clearNoteTimer.current) {
      clearTimeout(clearNoteTimer.current);
      clearNoteTimer.current = null;
    }

    if (autoClearMs > 0) {
      clearNoteTimer.current = setTimeout(() => {
        setNote(null);
        clearNoteTimer.current = null;
      }, autoClearMs);
    }
  }

  function handleAnyInput() {
    if (note) {
      setNote(null);

      if (clearNoteTimer.current) {
        clearTimeout(clearNoteTimer.current);
        clearNoteTimer.current = null;
      }
    }
  }

  useEffect(() => {
    return () => {
      if (clearNoteTimer.current) {
        clearTimeout(clearNoteTimer.current);
        clearNoteTimer.current = null;
      }
    };
  }, []);

  // ==================================================
  // FORM SUBMISSION
  // ==================================================

  async function onSubmit(
    e: React.FormEvent<HTMLFormElement>,
  ) {
    e.preventDefault();

    if (!FORM_ENABLED || sending) return;

    setSending(true);
    setNote(null);

    const el = e.currentTarget;
    const fd = new FormData(el);

    const website = String(
      fd.get('website') ?? '',
    ).trim();

    const name = String(
      fd.get('name') ?? '',
    ).trim();

    const phone = String(
      fd.get('phone') ?? '',
    ).trim();

    const email = String(
      fd.get('email') ?? '',
    ).trim();

    const message = String(
      fd.get('message') ?? '',
    ).trim();

    try {
      // 蜜罐防機器人

      if (website) {
        el.reset();
        showNote(MSG.ok);
        return;
      }

      if (!IS_CHINA) {
        if (!name || !phone || !email || !message) {
          showNote(MSG.fill);
          return;
        }

        if (!isEmail(email)) {
          showNote(MSG.email);
          return;
        }

        if (phone.replace(/\D/g, '').length < 6) {
          showNote(TEXT.phoneValidation);
          return;
        }
      }

      const topic = IS_CHINA
        ? ''
        : String(fd.get('topic') ?? '').trim().slice(0, 100);

      const payload = {
        name,
        phone,
        email,
        message: topic
          ? `諮詢類型：${topic}\n\n${message}`
          : message,
        website,
      };

      const r = await fetchJsonWithTimeout(
        '/api/contact',
        {
          method: 'POST',

          headers: {
            'Content-Type': 'application/json',
          },

          body: JSON.stringify(payload),
        },
        30000,
      );

      if (r === 'success') {
        el.reset();
        showNote(MSG.ok);

      } else if (r?.error === 'TIMEOUT') {
        showNote(MSG.timeout);

      } else if (r?.error === 'NETWORK') {
        showNote(MSG.net);

      } else if (
        r?.code === 'CONTACT_UNAVAILABLE'
      ) {
        showNote(TEXT.serviceUnavailable);

      } else {
        showNote(MSG.fail);
      }

    } catch {
      showNote(MSG.fail);

    } finally {
      setSending(false);
    }
  }

  // ==================================================
  // TAIWAN UI
  // ==================================================

  if (!IS_CHINA) {
    return (
      <TaiwanContactSection
        formId={formId}
        sending={sending}
        enabled={FORM_ENABLED}
        note={note}
        onSubmit={onSubmit}
        onInput={handleAnyInput}
      />
    );
  }

  // ==================================================
  // CHINA UI
  // ==================================================

  return (
    <section
      className="
        relative left-1/2 right-1/2
        -ml-[50vw] -mr-[50vw]
        w-screen overflow-hidden
        py-16 font-sans md:py-20
      "
    >

      {/* ==========================================
          BACKGROUND
      ========================================== */}

      <Image
        src="/images/customer-service/city.png"
        alt={TEXT.backgroundAlt}
        fill
        sizes="100vw"
        className="object-cover object-center"
        priority
      />

      <div className="absolute inset-0 bg-black/20" />

      {/* ==========================================
          SECTION HEADING
      ========================================== */}

      <div className="relative mx-auto max-w-6xl px-6 text-center">

        <h2
          className="
            text-[30px] font-semibold
            leading-[1.4] tracking-tight
            text-white
            drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]
            sm:text-[36px] lg:text-[40px]
          "
        >
          {TEXT.title}
        </h2>

        <p
          className="
            mt-4 text-base leading-[1.95]
            text-white sm:text-[17px]
            drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]
          "
        >
          {TEXT.description}
        </p>

      </div>

      {/* ==========================================
          CONTACT FORM
      ========================================== */}

      <div className="relative mx-auto mt-10 max-w-4xl px-6">

        <form
          onSubmit={onSubmit}
          onInput={handleAnyInput}
          className="space-y-5"
        >

          <fieldset
            disabled={!FORM_ENABLED}
            className="min-w-0 space-y-5 border-0 p-0"
          >

            {/* HONEYPOT */}

            <input
              type="text"
              name="website"
              className="hidden"
              tabIndex={-1}
              autoComplete="off"
            />

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">

              {/* NAME */}

              <div>

                <label
                  htmlFor={`${formId}-name`}
                  className="block text-[15px] font-medium text-white"
                >
                  {TEXT.name}{' '}
                  <span className="text-red-300">*</span>
                </label>

                <input
                  id={`${formId}-name`}
                  name="name"
                  required
                  maxLength={100}
                  autoComplete="name"
                  placeholder={TEXT.namePlaceholder}
                  className={INPUT_CLASS}
                />

              </div>

              {/* PHONE */}

              <div>

                <label
                  htmlFor={`${formId}-phone`}
                  className="block text-[15px] font-medium text-white"
                >
                  {TEXT.phone}{' '}
                  <span className="text-red-300">*</span>
                </label>

                <input
                  id={`${formId}-phone`}
                  name="phone"
                  required
                  maxLength={50}
                  inputMode="tel"
                  autoComplete="tel"
                  pattern="^(?:[0-9]|\+|\-|\s|\(|\)){6,}$"
                  placeholder={TEXT.phonePlaceholder}
                  title={TEXT.phoneValidation}
                  className={INPUT_CLASS}
                />

              </div>

            </div>

            {/* EMAIL */}

            <div>

              <label
                htmlFor={`${formId}-email`}
                className="block text-[15px] font-medium text-white"
              >
                {TEXT.email}{' '}
                <span className="text-red-300">*</span>
              </label>

              <input
                id={`${formId}-email`}
                type="email"
                name="email"
                required
                maxLength={254}
                autoComplete="email"
                placeholder={TEXT.emailPlaceholder}
                className={INPUT_CLASS}
              />

            </div>

            {/* MESSAGE */}

            <div>

              <label
                htmlFor={`${formId}-message`}
                className="block text-[15px] font-medium text-white"
              >
                {TEXT.message}{' '}
                <span className="text-red-300">*</span>
              </label>

              <textarea
                id={`${formId}-message`}
                name="message"
                required
                rows={6}
                maxLength={5000}
                placeholder={TEXT.messagePlaceholder}
                className={INPUT_CLASS}
              />

            </div>

            {/* ==========================================
                SUBMIT BUTTON
            ========================================== */}

            <div className="pt-2 text-center">

              <button
                type="submit"
                disabled={sending || !FORM_ENABLED}
                aria-busy={sending}
                className="
                  inline-block min-w-[220px]
                  rounded-md border-2 border-black
                  bg-black/40
                  px-6 py-3
                  text-[15px] font-semibold
                  tracking-wide text-white
                  transition
                  hover:bg-white hover:text-[#0C3028]
                  disabled:opacity-60
                  disabled:cursor-not-allowed
                  sm:px-8 sm:py-4 sm:text-base
                "
              >
                {!FORM_ENABLED
                  ? TEXT.unavailable
                  : sending
                    ? TEXT.sending
                    : TEXT.submit}
              </button>

              {!FORM_ENABLED && (
                <p className="mt-3 text-sm text-white/90">
                  {TEXT.unavailableMessage}
                </p>
              )}

              {note && (
                <p
                  className="mt-3 text-sm text-green-100"
                  role="status"
                  aria-live="polite"
                >
                  {note}
                </p>
              )}

            </div>

          </fieldset>

        </form>

      </div>

    </section>
  );
}