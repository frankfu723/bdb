
'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import { MSG, fetchJsonWithTimeout } from '@/lib/contact';

export default function ContactSection() {
  const [sending, setSending] = useState(false);
  const [note, setNote] = useState<string | null>(null);

  const clearNoteTimer = useRef<
    ReturnType<typeof setTimeout> | null
  >(null);

  // 統一顯示訊息
  function showNote(msg: string, autoClearMs = 5000) {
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

  // 任一輸入時清除提示文字
  function handleAnyInput() {
    if (note) {
      setNote(null);

      if (clearNoteTimer.current) {
        clearTimeout(clearNoteTimer.current);
        clearNoteTimer.current = null;
      }
    }
  }

  // 卸載時清理計時器
  useEffect(() => {
    return () => {
      if (clearNoteTimer.current) {
        clearTimeout(clearNoteTimer.current);
        clearNoteTimer.current = null;
      }
    };
  }, []);

  async function onSubmit(
    e: React.FormEvent<HTMLFormElement>
  ) {
    e.preventDefault();

    if (sending) return;

    setSending(true);
    setNote(null);

    const el = e.currentTarget;
    const fd = new FormData(el);

    const website = String(fd.get('website') ?? '').trim();
    const name = String(fd.get('name') ?? '').trim();
    const phone = String(fd.get('phone') ?? '').trim();
    const email = String(fd.get('email') ?? '').trim();
    const message = String(fd.get('message') ?? '').trim();

    try {
      // 蜜罐防機器人
      if (website) {
        el.reset();
        showNote(MSG.ok);
        return;
      }

      const payload = {
        name,
        phone,
        email,
        message,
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
        30000
      );

      if (r === 'success') {
        el.reset();
        showNote(MSG.ok);
      } else {
        if (r?.error === 'TIMEOUT') {
          showNote(MSG.timeout);
        } else if (r?.error === 'NETWORK') {
          showNote(MSG.net);
        } else {
          showNote(MSG.fail);
        }
      }
    } finally {
      setSending(false);
    }
  }

  return (
    <section
      className="
        relative left-1/2 right-1/2
        -ml-[50vw] -mr-[50vw]
        w-screen overflow-hidden
        py-16 font-sans md:py-20
      "
    >

      {/* 滿版背景圖片 */}

      <Image
        src="/images/customer-service/city.png"
        alt="城市背景"
        fill
        sizes="100vw"
        className="object-cover object-center"
        priority
      />

      <div className="absolute inset-0 bg-black/20" />

      {/* 標題 */}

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
          聯絡我們
        </h2>

        <p
          className="
            mt-4 text-base leading-[1.95]
            text-white sm:text-[17px]
            drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]
          "
        >
          我們重視您的聲音，提供即時且專業的協助！
        </p>

      </div>

      {/* 聯絡表單 */}

      <div className="relative mx-auto mt-10 max-w-4xl px-6">

        <form
          onSubmit={onSubmit}
          onInput={handleAnyInput}
          className="space-y-5"
        >

          {/* 蜜罐欄位，請勿移除 */}

          <input
            type="text"
            name="website"
            className="hidden"
            tabIndex={-1}
            autoComplete="off"
          />

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">

            {/* 姓名 */}

            <div>

              <label className="block text-[15px] font-medium text-white">
                姓名 <span className="text-red-300">*</span>
              </label>

              <input
                name="name"
                required
                autoComplete="name"
                placeholder="請輸入您的姓名"
                className="
                  mt-2 w-full rounded-md
                  border border-black
                  bg-black/30 px-4 py-3
                  text-base text-white
                  placeholder-white/80
                  caret-white backdrop-blur-sm
                  focus:outline-none focus:ring-2
                  focus:ring-black
                "
              />

            </div>

            {/* 電話 */}

            <div>

              <label className="block text-[15px] font-medium text-white">
                電話 <span className="text-red-300">*</span>
              </label>

              <input
                name="phone"
                required
                inputMode="tel"
                autoComplete="tel"
                pattern="^(?:[0-9]|\+|\-|\s|\(|\)){6,}$"
                placeholder="請輸入您的電話"
                title="請輸入有效的電話號碼"
                className="
                  mt-2 w-full rounded-md
                  border border-black
                  bg-black/30 px-4 py-3
                  text-base text-white
                  placeholder-white/80
                  caret-white backdrop-blur-sm
                  focus:outline-none focus:ring-2
                  focus:ring-black
                "
              />

            </div>

          </div>

          {/* 電子信箱 */}

          <div>

            <label className="block text-[15px] font-medium text-white">
              電子信箱 <span className="text-red-300">*</span>
            </label>

            <input
              type="email"
              name="email"
              required
              autoComplete="email"
              placeholder="請輸入您的電子信箱"
              className="
                mt-2 w-full rounded-md
                border border-black
                bg-black/30 px-4 py-3
                text-base text-white
                placeholder-white/80
                caret-white backdrop-blur-sm
                focus:outline-none focus:ring-2
                focus:ring-black
              "
            />

          </div>

          {/* 內容 */}

          <div>

            <label className="block text-[15px] font-medium text-white">
              內容 <span className="text-red-300">*</span>
            </label>

            <textarea
              name="message"
              required
              rows={6}
              placeholder="請輸入您的洽詢內容"
              className="
                mt-2 w-full rounded-md
                border border-black
                bg-black/30 px-4 py-3
                text-base text-white
                placeholder-white/80
                caret-white backdrop-blur-sm
                focus:outline-none focus:ring-2
                focus:ring-black
              "
            />

          </div>

          {/* 送出按鈕 */}

          <div className="pt-2 text-center">

            <button
              type="submit"
              disabled={sending}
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
                sm:px-8 sm:py-4 sm:text-base
              "
            >
              {sending ? '送出中…' : '填完送出 →'}
            </button>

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

        </form>

      </div>

    </section>
  );
}
