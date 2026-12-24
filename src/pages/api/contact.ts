import type {
  NextApiRequest,
  NextApiResponse,
} from 'next';

import { sendMail } from '@/lib/mailer';

import {
  IS_CHINA,
  COMPANY_NAME,
  CONTACT_FORM_ENABLED,
} from '@/config/site';

// ==================================================
// TYPES
// ==================================================

type ApiResp = {
  ok: boolean;
  message: string;
  provider?: 'smtp';
  mailId?: string;
  code?: string;
};

// ==================================================
// REGIONAL MESSAGES
// ==================================================

const t = (tw: string, cn: string): string =>
  IS_CHINA ? cn : tw;

const TEXT = {
  methodNotAllowed: t(
    'Method not allowed',
    '不支持此请求方式',
  ),

  unavailable: t(
    '線上諮詢功能暫未開放。',
    '在线咨询功能暂未开放。',
  ),

  badRequest: t(
    '請完整填寫必填欄位',
    '请完整填写必填项',
  ),

  received: t(
    '已收到',
    '已收到',
  ),

  invalidLength: t(
    '輸入內容超過允許長度',
    '输入内容超过允许长度',
  ),

  invalidEmail: t(
    '請輸入有效的電子信箱',
    '请输入有效的电子邮箱',
  ),

  serviceUnavailable: t(
    '服務暫時無法使用，請稍後再試',
    '服务暂时无法使用，请稍后再试',
  ),

  mailTitle: t(
    '新的客服表單',
    '新的官网咨询',
  ),

  name: t(
    '姓名',
    '姓名',
  ),

  phone: t(
    '電話',
    '电话',
  ),

  email: t(
    'Email',
    '电子邮箱',
  ),

  message: t(
    '內容',
    '咨询内容',
  ),

  mailFooter: t(
    '此信由 BDB 台灣官網表單自動發送',
    `此邮件由${COMPANY_NAME}官网咨询表单自动发送`,
  ),

  mailSubject: t(
    '📩 客服表單',
    '官网咨询',
  ),

  senderName: t(
    'BDB 官網表單',
    `${COMPANY_NAME} 官网表单`,
  ),

  mailSuccess: t(
    '信件已成功送出',
    '咨询已成功提交',
  ),

  mailFailed: t(
    '寄信失敗，請稍後再試',
    '提交失败，请稍后再试',
  ),
};

// ==================================================
// VALIDATION
// ==================================================

const EMAIL_PATTERN =
  /^[^\s@<> ,;]+@[^\s@<> ,;]+\.[^\s@<> ,;]+$/;

function escapeHtml(input: string) {
  return String(input)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

// ==================================================
// CONTACT API
// ==================================================

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<ApiResp>,
) {
  res.setHeader('Cache-Control', 'no-store');

  // ==================================================
  // REQUEST METHOD
  // ==================================================

  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');

    return res.status(405).json({
      ok: false,
      message: TEXT.methodNotAllowed,
      code: 'METHOD_NOT_ALLOWED',
    });
  }

  // ==================================================
  // REGIONAL CONTACT CONTROL
  // ==================================================

  if (!CONTACT_FORM_ENABLED) {
    return res.status(503).json({
      ok: false,
      message: TEXT.unavailable,
      code: 'CONTACT_UNAVAILABLE',
    });
  }

  // ==================================================
  // REQUEST BODY
  // ==================================================

  const body = req.body;

  if (
    !body ||
    typeof body !== 'object' ||
    Array.isArray(body)
  ) {
    return res.status(400).json({
      ok: false,
      message: TEXT.badRequest,
      code: 'BAD_REQUEST',
    });
  }

  const {
    name,
    phone,
    email,
    message,
    website,
  } = body;

  // ==================================================
  // HONEYPOT
  // ==================================================

  if (website) {
    console.log('[API /api/contact] 蜜罐命中');

    return res.status(201).json({
      ok: true,
      message: TEXT.received,
    });
  }

  // ==================================================
  // INPUT VALIDATION
  // ==================================================

  if (
    typeof name !== 'string' ||
    typeof phone !== 'string' ||
    typeof email !== 'string' ||
    typeof message !== 'string'
  ) {
    return res.status(400).json({
      ok: false,
      message: TEXT.badRequest,
      code: 'BAD_REQUEST',
    });
  }

  const form = {
    name: name.trim(),
    phone: phone.trim(),
    email: email.trim(),
    message: message.trim(),
  };

  if (
    !form.name ||
    !form.phone ||
    !form.email ||
    !form.message
  ) {
    return res.status(400).json({
      ok: false,
      message: TEXT.badRequest,
      code: 'BAD_REQUEST',
    });
  }

  // ==================================================
  // INPUT LENGTH
  // ==================================================

  if (
    form.name.length > 100 ||
    form.phone.length > 50 ||
    form.email.length > 254 ||
    form.message.length > 5000
  ) {
    return res.status(400).json({
      ok: false,
      message: TEXT.invalidLength,
      code: 'BAD_REQUEST',
    });
  }

  // ==================================================
  // EMAIL VALIDATION
  // ==================================================

  if (!EMAIL_PATTERN.test(form.email)) {
    return res.status(400).json({
      ok: false,
      message: TEXT.invalidEmail,
      code: 'BAD_REQUEST',
    });
  }

  // ==================================================
  // REGIONAL SMTP CONFIGURATION
  // ==================================================

  const mailUser = process.env.MAIL_USER?.trim();

  // 中國版必須使用獨立收件信箱。
  // 不允許自動使用台灣版 BDB 收件信箱。

  const to = IS_CHINA
    ? process.env.CN_MAIL_TO?.trim()
    : process.env.MAIL_TO ||
      'frank.fu@bdb.com.tw';

  // ==================================================
  // REQUIRED CONFIGURATION
  // ==================================================

  if (
    !mailUser ||
    !to ||
    (
      IS_CHINA &&
      (
        !process.env.MAIL_HOST ||
        !process.env.MAIL_PASS ||
        !EMAIL_PATTERN.test(to)
      )
    )
  ) {
    console.error(
      `[API /api/contact] ${IS_CHINA ? 'CN' : 'TW'} SMTP configuration unavailable`,
    );

    return res.status(503).json({
      ok: false,
      message: TEXT.serviceUnavailable,
      code: 'CONTACT_UNAVAILABLE',
    });
  }

  // ==================================================
  // EMAIL CONTENT
  // ==================================================

  const html = `
    <h3>${escapeHtml(TEXT.mailTitle)}</h3>

    <p>
      <strong>${escapeHtml(TEXT.name)}：</strong>
      ${escapeHtml(form.name)}
    </p>

    <p>
      <strong>${escapeHtml(TEXT.phone)}：</strong>
      ${escapeHtml(form.phone)}
    </p>

    <p>
      <strong>${escapeHtml(TEXT.email)}：</strong>
      ${escapeHtml(form.email)}
    </p>

    <p>
      <strong>${escapeHtml(TEXT.message)}：</strong>
    </p>

    <p>
      ${escapeHtml(form.message).replace(/\n/g, '<br>')}
    </p>

    <hr />

    <small>
      ${escapeHtml(TEXT.mailFooter)}
    </small>
  `;

  const subjectName = form.name
    .replace(/[\r\n]/g, ' ')
    .slice(0, 60);

  // ==================================================
  // SEND EMAIL
  // ==================================================

  try {
    const result = await sendMail({
      to,

      subject:
        `${TEXT.mailSubject} - ${subjectName}`,

      html,

      replyTo: form.email,

      from:
        `${TEXT.senderName} <${mailUser}>`,
    });

    // ==================================================
    // SUCCESS
    // ==================================================

    if (result.ok) {
      console.log(
        `[API /api/contact] ${IS_CHINA ? 'CN' : 'TW'} email sent successfully`,
      );

      return res.status(201).json({
        ok: true,
        message: TEXT.mailSuccess,
        provider: result.provider,
      });
    }

    // ==================================================
    // CONFIGURATION ERROR
    // ==================================================

    if (
      IS_CHINA &&
      (
        result.errorCode === 'SMTP_CONFIG_MISSING' ||
        result.errorCode === 'SMTP_RECIPIENT_MISSING'
      )
    ) {
      return res.status(503).json({
        ok: false,
        message: TEXT.serviceUnavailable,
        code: 'CONTACT_UNAVAILABLE',
      });
    }

    // ==================================================
    // SEND FAILURE
    // ==================================================

    console.error(
      `[API /api/contact] ${IS_CHINA ? 'CN' : 'TW'} email sending failed`,
    );

    return res.status(502).json({
      ok: false,
      message: TEXT.mailFailed,

      code: IS_CHINA
        ? 'MAIL_FAILED'
        : result.errorCode || 'MAIL_FAILED',
    });

  } catch {
    console.error(
      '[API /api/contact] SMTP execution failed',
    );

    return res.status(502).json({
      ok: false,
      message: TEXT.mailFailed,
      code: 'MAIL_FAILED',
    });
  }
}