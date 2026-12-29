'use client';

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
  phoneValidation: t(
    '請輸入有效的電話號碼',
    '请输入有效的电话号码',
  ),
  serviceUnavailable: t(
    '服務暫時無法使用，請稍後再試。',
    '服务暂时无法使用，请稍后再试。',
  ),
};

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

      const topic = String(fd.get('topic') ?? '').trim().slice(0, 100);

      const payload = {
        name,
        phone,
        email,
        message: topic
          ? `${t('諮詢類型', '咨询类型')}：${topic}\n\n${message}`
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
