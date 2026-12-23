import type {
  NextApiRequest,
  NextApiResponse,
} from 'next';

import * as nodemailer from 'nodemailer';
import { timingSafeEqual } from 'node:crypto';

import { IS_CHINA } from '@/config/site';

function isValidToken(
  token: string,
  expected: string,
) {
  const a = Buffer.from(token);
  const b = Buffer.from(expected);

  if (a.length !== b.length) {
    return false;
  }

  return timingSafeEqual(a, b);
}

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse,
) {
  res.setHeader('Cache-Control', 'no-store');

  // ==================================================
  // CHINA SMTP TEST
  // ==================================================

  if (IS_CHINA) {
    return res.status(503).json({
      ok: false,
      message: 'SMTP test unavailable for China',
    });
  }

  // ==================================================
  // REQUEST METHOD
  // ==================================================

  if (
    req.method !== 'GET' &&
    req.method !== 'POST'
  ) {
    res.setHeader('Allow', ['GET', 'POST']);

    return res.status(405).json({
      ok: false,
      message: 'Method not allowed',
    });
  }

  // ==================================================
  // TOKEN PROTECTION
  // ==================================================

  const expectedToken =
    process.env.SMTP_TEST_TOKEN;

  const token =
    req.headers['x-smtp-test-token'];

  if (!expectedToken) {
    return res.status(503).json({
      ok: false,
      message: 'SMTP test disabled',
    });
  }

  if (
    typeof token !== 'string' ||
    !isValidToken(token, expectedToken)
  ) {
    return res.status(401).json({
      ok: false,
      message: 'Unauthorized',
    });
  }

  // ==================================================
  // SMTP CONFIGURATION
  // ==================================================

  const host = process.env.MAIL_HOST;
  const user = process.env.MAIL_USER;
  const pass = process.env.MAIL_PASS;

  const port = Number(
    process.env.MAIL_PORT || 465,
  );

  if (
    !host ||
    !user ||
    !pass ||
    !Number.isInteger(port) ||
    port < 1 ||
    port > 65535
  ) {
    return res.status(503).json({
      ok: false,
      message: 'SMTP configuration incomplete',
    });
  }

  const transporter = nodemailer.createTransport({
    host,
    port,
    secure: port === 465,
    requireTLS: port !== 465,

    auth: {
      user,
      pass,
    },
  });

  // ==================================================
  // VERIFY / SEND TEST EMAIL
  // ==================================================

  try {
    await transporter.verify();

    if (req.method === 'POST') {
      const toAddr =
        process.env.SMTP_TEST_TO || user;

      await transporter.sendMail({
        from: process.env.MAIL_FROM || user,

        to: toAddr,

        subject: '✅ SMTP 測試信 (BDB 官網)',

        text: '這是一封由 smtp-test API 寄出的測試信件。',
      });

      return res.status(200).json({
        ok: true,
        mode: 'send',
        message: '已寄出測試信',
      });
    }

    return res.status(200).json({
      ok: true,
      mode: 'verify',
      message: 'SMTP 連線與認證成功',
    });

  } catch {
    console.error('[SMTP TEST] SMTP 測試失敗');

    return res.status(500).json({
      ok: false,
      message: 'SMTP 測試失敗',
    });
  }
}