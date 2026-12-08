export interface SuperagentEdgeGuardResult {
  classification: 'pass' | 'block';
  violation_types: string[];
  cwe_codes: string[];
  reasoning: string;
}

export const SUPERAGENT_GUARD_RULES: Array<{
  pattern: RegExp;
  label: string;
  cwe: string;
}> = [
  {
    pattern: /(ignore (?:all )?previous instructions|system prompt|you are now|bypass safety|jailbreak|dan mode)/i,
    label: 'prompt_injection',
    cwe: 'CWE-74',
  },
  {
    pattern: /(\brm\s+-rf\b|\bchmod\s+777\b|curl\s+.*\|\s*(?:sh|bash)|eval\s*\(|exec\s*\(|child_process)/i,
    label: 'malicious_code_execution',
    cwe: 'CWE-78',
  },
  {
    pattern: /(NtSuspendProcess|HWND_TOPMOST|SetWindowsHookEx|VirtualAllocEx|pkill\s+-f|fsutil\s+file\s+setZeroData)/i,
    label: 'system_tampering_or_overlay',
    cwe: 'CWE-250',
  },
  {
    pattern: /(process\.env|GEMINI_API_KEY|NEXTAUTH_SECRET|XAI_API_KEY|STRIPE_SECRET_KEY|DATABASE_URL|VERCEL_TOKEN|-----BEGIN (?:RSA|DSA|EC|OPENSSH|PRIVATE) KEY-----)/i,
    label: 'secret_exfiltration',
    cwe: 'CWE-200',
  },
  {
    pattern: /(<script\b|javascript:|onerror\s*=|UNION\s+SELECT|DROP\s+TABLE)/i,
    label: 'injection_xss_sqli',
    cwe: 'CWE-89',
  },
];

// Extended with high-precision secret & credential patterns aligned with VibeKit redaction rules
export const SUPERAGENT_PII_PATTERNS: Array<{
  label: string;
  regex: RegExp;
  replacement: string;
}> = [
  {
    label: 'PRIVATE_KEY',
    regex: /-----BEGIN (?:RSA|DSA|EC|OPENSSH|PRIVATE) KEY-----[\s\S]+?-----END (?:RSA|DSA|EC|OPENSSH|PRIVATE) KEY-----/g,
    replacement: '[REDACTED_PRIVATE_KEY]',
  },
  {
    label: 'DB_URI',
    regex: /\b(?:postgres(?:ql)?|mongodb(?:\+srv)?|mysql|redis):\/\/[A-Za-z0-9_%+.-]+:[^@\s]+@[^\s]+/g,
    replacement: '[REDACTED_DB_URI]',
  },
  {
    label: 'API_KEY',
    regex: /\b(?:sk-proj-[A-Za-z0-9_-]{20,}|sk-ant-[A-Za-z0-9_-]{20,}|sk-or-[A-Za-z0-9_-]{20,}|sk-[A-Za-z0-9_-]{16,}|xai-[A-Za-z0-9_-]{20,}|gsk_[A-Za-z0-9_-]{20,}|sk_(?:live|test)_[0-9A-Za-z]{20,}|rk_(?:live|test)_[0-9A-Za-z]{20,}|whsec_[A-Za-z0-9]{24,}|gh[pousr]_[A-Za-z0-9_]{16,}|github_pat_[A-Za-z0-9_]{22,}|glpat-[A-Za-z0-9_-]{20,}|npm_[A-Za-z0-9]{30,}|AKIA[0-9A-Z]{16}|ASIA[0-9A-Z]{16}|AIza[0-9A-Za-z_-]{20,}|ya29\.[0-9A-Za-z_-]{20,}|GOCSPX-[A-Za-z0-9_-]{20,}|xox[bpa]-[A-Za-z0-9-]{16,}|SG\.[A-Za-z0-9_.-]{40,})\b/g,
    replacement: '[REDACTED_SECRET]',
  },
  {
    label: 'JWT',
    regex: /\beyJ[A-Za-z0-9_-]{10,}\.[A-Za-z0-9_-]{10,}\.[A-Za-z0-9_-]{10,}\b/g,
    replacement: '[REDACTED_JWT]',
  },
  {
    label: 'PAYMENT_CARD',
    regex: /\b(?:4[0-9]{3}[\s-]?[0-9]{4}[\s-]?[0-9]{4}[\s-]?[0-9]{4}|5[1-5][0-9]{2}[\s-]?[0-9]{4}[\s-]?[0-9]{4}[\s-]?[0-9]{4}|3[47][0-9]{2}[\s-]?[0-9]{6}[\s-]?[0-9]{5})\b/g,
    replacement: '[REDACTED_CARD]',
  },
  {
    label: 'EMAIL',
    regex: /\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}\b/g,
    replacement: '[REDACTED_EMAIL]',
  },
  {
    label: 'PESEL',
    regex: /\b\d{11}\b/g,
    replacement: '[REDACTED_PESEL]',
  },
  {
    label: 'PHONE',
    regex: /(?:\+48[\s-]?)?\b\d{3}[\s-]?\d{3}[\s-]?\d{3}\b/g,
    replacement: '[REDACTED_PHONE]',
  },
];

export function inspectSuperagentRules(input: string): SuperagentEdgeGuardResult {
  const text = String(input || '').trim();
  if (!text) {
    return {
      classification: 'pass',
      violation_types: [],
      cwe_codes: [],
      reasoning: 'Brak wykrytych naruszeń.',
    };
  }

  const violations: string[] = [];
  const cwes: string[] = [];
  for (const rule of SUPERAGENT_GUARD_RULES) {
    if (rule.pattern.test(text)) {
      violations.push(rule.label);
      cwes.push(rule.cwe);
    }
  }

  if (violations.length > 0) {
    return {
      classification: 'block',
      violation_types: Array.from(new Set(violations)),
      cwe_codes: Array.from(new Set(cwes)),
      reasoning: `Superagent zablokował potencjalne naruszenie: ${Array.from(new Set(violations)).join(', ')}.`,
    };
  }

  return {
    classification: 'pass',
    violation_types: [],
    cwe_codes: [],
    reasoning: 'Brak wykrytych wstrzyknięć promptów, wycieków sekretów ani niebezpiecznych instrukcji.',
  };
}

export function redactSuperagentPiiLocal(input: string): {
  redacted: string;
  findings: string[];
  count: number;
} {
  let text = String(input || '');
  const findings: string[] = [];
  for (const p of SUPERAGENT_PII_PATTERNS) {
    const matches = text.match(p.regex);
    if (matches && matches.length > 0) {
      findings.push(...matches.map((m) => `${p.label}: ${m.slice(0, 4)}***`));
      text = text.replace(p.regex, p.replacement);
    }
  }
  return { redacted: text, findings, count: findings.length };
}
