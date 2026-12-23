import { IS_CHINA } from '@/config/site';

// ==================================================
// REGIONAL MESSAGES
// ==================================================

export const MSG = IS_CHINA
  ? {
      ok: '已提交，我们会尽快与您联系。',
      fill: '请完整填写必填项。',
      email: '请输入正确的电子邮箱格式。',
      timeout: '连接超时，请稍后重试。',
      net: '网络异常，请检查网络连接后重试。',
      fail: '提交失败，请稍后重试。',
    }
  : {
      ok: '已送出，我們會盡快與您聯繫。',
      fill: '請完整填寫必填欄位。',
      email: '請輸入正確的 Email 格式。',
      timeout: '連線逾時，請稍後再試。',
      net: '網路異常，請檢查連線後重試。',
      fail: '送出失敗，請稍後再試。',
    };

// ==================================================
// VALIDATION
// ==================================================

export const isEmail = (s: string) =>
  /^[^\s@<> ,;]+@[^\s@<> ,;]+\.[^\s@<> ,;]+$/.test(
    s.trim(),
  );

// ==================================================
// TYPES
// ==================================================

export type ApiResp = {
  ok: boolean;
  message?: string;
  code?: string;
};

export type FetchResult =
  | 'success'
  | {
      error: 'TIMEOUT' | 'NETWORK' | 'API';
      msg?: string;
      code?: string;
    };

// ==================================================
// RESPONSE VALIDATION
// ==================================================

function isApiResp(value: unknown): value is ApiResp {
  if (!value || typeof value !== 'object') {
    return false;
  }

  const data = value as Record<string, unknown>;

  return (
    typeof data.ok === 'boolean' &&
    (
      data.message === undefined ||
      typeof data.message === 'string'
    ) &&
    (
      data.code === undefined ||
      typeof data.code === 'string'
    )
  );
}

// ==================================================
// FETCH WITH TIMEOUT
// ==================================================

export async function fetchJsonWithTimeout(
  url: string,
  init: RequestInit,
  ms = 15000,
): Promise<FetchResult> {
  const controller = new AbortController();

  const timer = setTimeout(
    () => controller.abort(),
    ms,
  );

  try {
    const res = await fetch(url, {
      ...init,
      signal: controller.signal,
    });

    let data: unknown = null;

    try {
      data = await res.json();

    } catch {
      if (controller.signal.aborted) {
        return { error: 'TIMEOUT' };
      }

      return { error: 'API' };
    }

    // 確認 API 回傳格式
    if (!isApiResp(data)) {
      return { error: 'API' };
    }

    // 必須同時符合 HTTP 成功與 API ok
    if (res.ok && data.ok) {
      return 'success';
    }

    return {
      error: 'API',
      msg: data.message,
      code: data.code,
    };

  } catch {
    return controller.signal.aborted
      ? { error: 'TIMEOUT' }
      : { error: 'NETWORK' };

  } finally {
    clearTimeout(timer);
  }
}