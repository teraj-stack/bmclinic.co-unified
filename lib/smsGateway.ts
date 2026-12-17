/**
 * Produkcyjna bramka wysyłki SMS dla 1-klikowego logowania pacjenta (WebOTP).
 *
 * Obsługiwani dostawcy (automatyczny wybór wg ustawionych zmiennych środowiskowych na Vercelu):
 * 1. SMSAPI.pl (rekomendowany w Polsce): SMSAPI_TOKEN (+ opcjonalnie SMSAPI_SENDER, np. "BM Clinic")
 * 2. Twilio (globalny): TWILIO_ACCOUNT_SID + TWILIO_AUTH_TOKEN + (TWILIO_FROM lub TWILIO_MESSAGING_SERVICE_SID)
 * 3. Własny webhook: SMS_WEBHOOK_URL (+ opcjonalnie SMS_WEBHOOK_SECRET)
 */

export type SmsProviderName = 'smsapi' | 'twilio' | 'webhook' | 'none';

export interface SmsDispatchResult {
  sent: boolean;
  provider: SmsProviderName;
  messageId?: string;
  error?: string;
}

/**
 * Normalizuje polski lub międzynarodowy numer telefonu do formatu E.164 (np. +48510432361)
 * oraz czystych cyfr z prefiksem kraju (48510432361) wymaganym przez SMSAPI.
 */
export function normalizePhoneForSms(raw: string): { e164: string; digits: string } | null {
  const trimmed = raw.trim();
  const hasPlus = trimmed.startsWith('+');
  let digits = trimmed.replace(/\D/g, '');

  if (digits.startsWith('00') && digits.length >= 11) {
    digits = digits.slice(2);
  }

  // 9-cyfrowy polski numer komórkowy bez prefiksu -> dodaj 48
  if (!hasPlus && digits.length === 9) {
    digits = `48${digits}`;
  }

  // 10-cyfrowy zaczynający się od 0 -> usuń wiodące 0 i dodaj 48
  if (!hasPlus && digits.length === 10 && digits.startsWith('0')) {
    digits = `48${digits.slice(1)}`;
  }

  if (digits.length < 9 || digits.length > 15) {
    return null;
  }

  return {
    e164: `+${digits}`,
    digits,
  };
}

export function getConfiguredSmsProvider(): SmsProviderName {
  if (process.env.SMSAPI_TOKEN?.trim()) return 'smsapi';
  if (
    process.env.TWILIO_ACCOUNT_SID?.trim() &&
    process.env.TWILIO_AUTH_TOKEN?.trim() &&
    (process.env.TWILIO_FROM?.trim() || process.env.TWILIO_MESSAGING_SERVICE_SID?.trim())
  ) {
    return 'twilio';
  }
  if (process.env.SMS_WEBHOOK_URL?.trim()) return 'webhook';
  return 'none';
}

async function sendViaSmsApi(phoneDigits: string, message: string): Promise<SmsDispatchResult> {
  const token = process.env.SMSAPI_TOKEN!.trim();
  const sender = process.env.SMSAPI_SENDER?.trim();

  const params = new URLSearchParams({
    to: phoneDigits,
    message,
    format: 'json',
    encoding: 'utf-8',
    normalize: '1',
    fast: '1',
  });
  if (sender) {
    params.set('from', sender);
  }

  try {
    const res = await fetch('https://api.smsapi.pl/sms.do', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: params.toString(),
    });
    const data = (await res.json().catch(() => null)) as {
      error?: number;
      message?: string;
      list?: Array<{ id?: string; status?: string }>;
    } | null;

    if (!res.ok || data?.error) {
      return {
        sent: false,
        provider: 'smsapi',
        error: data?.message || `Błąd bramki SMSAPI (HTTP ${res.status}).`,
      };
    }

    return {
      sent: true,
      provider: 'smsapi',
      messageId: data?.list?.[0]?.id,
    };
  } catch {
    return {
      sent: false,
      provider: 'smsapi',
      error: 'Brak połączenia z bramką SMSAPI.',
    };
  }
}

async function sendViaTwilio(phoneE164: string, message: string): Promise<SmsDispatchResult> {
  const sid = process.env.TWILIO_ACCOUNT_SID!.trim();
  const authToken = process.env.TWILIO_AUTH_TOKEN!.trim();
  const from = process.env.TWILIO_FROM?.trim();
  const messagingServiceSid = process.env.TWILIO_MESSAGING_SERVICE_SID?.trim();

  const params = new URLSearchParams({
    To: phoneE164,
    Body: message,
  });
  if (messagingServiceSid) {
    params.set('MessagingServiceSid', messagingServiceSid);
  } else if (from) {
    params.set('From', from);
  }

  const basicAuth = Buffer.from(`${sid}:${authToken}`, 'utf8').toString('base64');

  try {
    const res = await fetch(`https://api.twilio.com/2010-04-01/Accounts/${encodeURIComponent(sid)}/Messages.json`, {
      method: 'POST',
      headers: {
        Authorization: `Basic ${basicAuth}`,
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: params.toString(),
    });
    const data = (await res.json().catch(() => null)) as {
      sid?: string;
      message?: string;
    } | null;

    if (!res.ok || !data?.sid) {
      return {
        sent: false,
        provider: 'twilio',
        error: data?.message || `Błąd bramki Twilio (HTTP ${res.status}).`,
      };
    }

    return {
      sent: true,
      provider: 'twilio',
      messageId: data.sid,
    };
  } catch {
    return {
      sent: false,
      provider: 'twilio',
      error: 'Brak połączenia z bramką Twilio.',
    };
  }
}

async function sendViaWebhook(phoneE164: string, code: string, message: string): Promise<SmsDispatchResult> {
  const webhookUrl = process.env.SMS_WEBHOOK_URL!.trim();
  const secret = process.env.SMS_WEBHOOK_SECRET?.trim();

  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
  };
  if (secret) {
    headers['X-SMS-Webhook-Secret'] = secret;
  }

  try {
    const res = await fetch(webhookUrl, {
      method: 'POST',
      headers,
      body: JSON.stringify({ phone: phoneE164, code, message }),
    });
    if (!res.ok) {
      return {
        sent: false,
        provider: 'webhook',
        error: `Webhook SMS zwrócił błąd HTTP ${res.status}.`,
      };
    }
    return {
      sent: true,
      provider: 'webhook',
    };
  } catch {
    return {
      sent: false,
      provider: 'webhook',
      error: 'Brak połączenia z webhookiem SMS.',
    };
  }
}

export async function dispatchSmsOtp(phoneRaw: string, code: string, message: string): Promise<SmsDispatchResult> {
  const normalized = normalizePhoneForSms(phoneRaw);
  if (!normalized) {
    return {
      sent: false,
      provider: getConfiguredSmsProvider(),
      error: 'Nieprawidłowy format numeru telefonu (podaj 9 cyfr lub numer z prefiksem +48).',
    };
  }

  const provider = getConfiguredSmsProvider();
  if (provider === 'smsapi') {
    return sendViaSmsApi(normalized.digits, message);
  }
  if (provider === 'twilio') {
    return sendViaTwilio(normalized.e164, message);
  }
  if (provider === 'webhook') {
    return sendViaWebhook(normalized.e164, code, message);
  }
  return {
    sent: false,
    provider: 'none',
    error: 'Nie skonfigurowano jeszcze bramki SMS (SMSAPI_TOKEN / TWILIO_* / SMS_WEBHOOK_URL).',
  };
}
