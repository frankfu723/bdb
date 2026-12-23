import type {
  NextApiRequest,
  NextApiResponse,
} from 'next';

import { sendMail } from '@/lib/mailer';
import { IS_CHINA } from '@/config/site';

type ApiResp = {
  ok: boolean;
  message: string;
  provider?: 'smtp';
  mailId?: string;
  code?: string;
};

function escapeHtml(input: string) {
  return String(input)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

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
      message: 'Method not allowed',
      code: 'METHOD_NOT_ALLOWED',
    });
  }

  // ==================================================
  // CHINA CONTACT API
  // 暫停中國版寄信，待獨立 SMTP 設定完成
  // ==================================================

  if (IS_CHINA) {
    return res.status(503).json({
      ok: false,
      message: '在线咨询功能暂未开放。',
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
      message: '請完整填寫必填欄位',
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
      message: '已收到',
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
      message: '請完整填寫必填欄位',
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
      message: '請完整填寫必填欄位',
      code: 'BAD_REQUEST',
    });
  }

  if (
    form.name.length > 100 ||
    form.phone.length > 50 ||
    form.email.length > 254 ||
    form.message.length > 5000
  ) {
    return res.status(400).json({
      ok: false,
      message: '輸入內容超過允許長度',
      code: 'BAD_REQUEST',
    });
  }

  const emailPattern =
    /^[^\s@<> ,;]+@[^\s@<> ,;]+\.[^\s@<> ,;]+$/;

  if (!emailPattern.test(form.email)) {
    return res.status(400).json({
      ok: false,
      message: '請輸入有效的電子信箱',
      code: 'BAD_REQUEST',
    });
  }

  // ==================================================
  // TAIWAN SMTP CONFIGURATION
  // ==================================================

  const mailUser = process.env.MAIL_USER;

  const to =
    process.env.MAIL_TO ||
    'frank.fu@bdb.com.tw';

  if (!mailUser) {
    console.error(
      '[API /api/contact] SMTP 尚未設定',
    );

    return res.status(503).json({
      ok: false,
      message: '服務暫時無法使用，請稍後再試',
      code: 'CONTACT_UNAVAILABLE',
    });
  }

  // ==================================================
  // EMAIL CONTENT
  // ==================================================

  const html = `
    <h3>新的客服表單</h3>

    <p>
      <strong>姓名：</strong>
      ${escapeHtml(form.name)}
    </p>

    <p>
      <strong>電話：</strong>
      ${escapeHtml(form.phone)}
    </p>

    <p>
      <strong>Email：</strong>
      ${escapeHtml(form.email)}
    </p>

    <p>
      <strong>內容：</strong>
    </p>

    <p>
      ${escapeHtml(form.message).replace(/\n/g, '<br>')}
    </p>

    <hr />

    <small>
      此信由 BDB 台灣官網表單自動發送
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

      subject: `📩 客服表單 - ${subjectName}`,

      html,

      replyTo: form.email,

      from: `BDB 官網表單 <${mailUser}>`,
    });

    if (result.ok) {
      console.log(
        '[API /api/contact] 信件寄送成功',
      );

      return res.status(201).json({
        ok: true,
        message: '信件已成功送出',
        provider: result.provider,
      });
    }

    console.error(
      '[API /api/contact] 寄送失敗'
    );

    return res.status(502).json({
      ok: false,
      message: '寄信失敗，請稍後再試',
      code: result.errorCode || 'MAIL_FAILED',
    });

  } catch {
    console.error(
      '[API /api/contact] SMTP 執行異常',
    );

    return res.status(502).json({
      ok: false,
      message: '寄信失敗，請稍後再試',
      code: 'MAIL_FAILED',
    });
  }
}