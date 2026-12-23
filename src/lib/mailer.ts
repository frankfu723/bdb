import * as nodemailer from 'nodemailer';

// ==================================================
// TYPES
// ==================================================

export type SendResult =
  | {
      ok: true;
      provider: 'smtp';
    }
  | {
      ok: false;
      provider: 'smtp';
      errorCode?: string;
      errorMessage?: string;
    };

type SendMailOptions = {
  from: string;
  to: string | string[];
  subject: string;
  html: string;
  replyTo?: string;
};

// ==================================================
// LOGGING
// ==================================================

function logSmtp(
  message: string,
  errorCode?: string,
): void {
  console.log(
    new Date().toISOString(),
    '[SMTP]',
    message,
    errorCode ?? '',
  );
}

// ==================================================
// ERROR HANDLING
// ==================================================

function getErrorCode(error: unknown): string {
  if (error && typeof error === 'object') {
    const data = error as Record<string, unknown>;

    if (
      typeof data.code === 'string' &&
      /^[A-Z0-9_]{1,64}$/i.test(data.code)
    ) {
      return data.code;
    }
  }

  return 'SMTP_SEND_FAILED';
}

// ==================================================
// SMTP TRANSPORTER
// ==================================================

function buildSmtpTransporter() {
  const host = process.env.MAIL_HOST;
  const user = process.env.MAIL_USER;
  const pass = process.env.MAIL_PASS;

  const port = Number(
    process.env.MAIL_PORT || 465,
  );

  // 確認必要環境變數
  if (
    !host ||
    !user ||
    !pass ||
    !Number.isInteger(port) ||
    port < 1 ||
    port > 65535
  ) {
    logSmtp(
      'SMTP configuration missing or invalid',
      'SMTP_CONFIG_MISSING',
    );

    return null;
  }

  const secure = port === 465;

  const transporter =
    nodemailer.createTransport({
      host,

      port,

      secure,

      auth: {
        user,
        pass,
      },

      // 非 465 Port 要求 STARTTLS
      requireTLS: !secure,

      connectionTimeout: 15000,

      socketTimeout: 20000,

      // 正式環境不記錄 SMTP 通訊及郵件內容
      logger: false,

      debug: false,
    });

  logSmtp('SMTP transporter created');

  return {
    transporter,
    user,
  };
}

// ==================================================
// SEND EMAIL
// ==================================================

export async function sendMail(
  opts: SendMailOptions,
): Promise<SendResult> {
  try {
    const smtp = buildSmtpTransporter();

    if (!smtp) {
      return {
        ok: false,

        provider: 'smtp',

        errorCode: 'SMTP_CONFIG_MISSING',

        errorMessage: 'SMTP configuration missing',
      };
    }

    const { transporter, user } = smtp;

    const toList = (
      Array.isArray(opts.to)
        ? opts.to
        : [opts.to]
    )
      .map((address) => address.trim())
      .filter(Boolean);

    if (toList.length === 0) {
      return {
        ok: false,

        provider: 'smtp',

        errorCode: 'SMTP_RECIPIENT_MISSING',

        errorMessage: 'SMTP recipient missing',
      };
    }

    logSmtp('Sending email');

    await transporter.sendMail({
      from: opts.from,

      sender: user,

      envelope: {
        from: user,
        to: toList,
      },

      to: toList,

      subject: opts.subject,

      html: opts.html,

      ...(opts.replyTo
        ? { replyTo: opts.replyTo }
        : {}),
    });

    logSmtp('Email sent successfully');

    return {
      ok: true,
      provider: 'smtp',
    };

  } catch (error: unknown) {
    const errorCode = getErrorCode(error);

    logSmtp('Email sending failed', errorCode);

    return {
      ok: false,

      provider: 'smtp',

      errorCode,

      errorMessage: 'SMTP sending failed',
    };
  }
}