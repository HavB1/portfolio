// Shared email validation used by both the contact form (client) and the
// /api/contact route (server). Server-only checks (DNS/MX) live in
// lib/email-validation.server.ts.

// Errors are codes, not sentences: the UI turns them into text in the
// visitor's language (see emailErrors in components/site/i18n.ts).
export type EmailErrorCode =
  | "required"
  | "too_long"
  | "invalid"
  | "plus_alias"
  | "invalid_domain"
  | "typo"
  | "disposable"
  | "no_mx"
  | "domain_not_found";

export type EmailValidationError = {
  code: EmailErrorCode;
  /** Corrected address, only for "typo". */
  suggestion?: string;
};

export type EmailValidationResult =
  | { valid: true; email: string }
  | ({ valid: false } & EmailValidationError);

// Local part: letters, digits, and single dots / underscores / hyphens between
// them. Deliberately rejects "+" sub-addressing and other unusual characters
// (quotes, %, !, etc.) that are technically allowed but almost never used by
// real people.
const LOCAL_PART = /^[a-z0-9](?:[a-z0-9]|[._-](?=[a-z0-9]))*$/;

// Domain: dot-separated labels (no leading/trailing hyphens) with an
// alphabetic TLD of at least 2 characters.
const DOMAIN = /^(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,24}$/;

// Well-known throwaway / disposable inbox providers.
const DISPOSABLE_DOMAINS = new Set([
  "10minutemail.com",
  "10minutemail.net",
  "20minutemail.com",
  "33mail.com",
  "anonaddy.me",
  "burnermail.io",
  "discard.email",
  "dispostable.com",
  "emailondeck.com",
  "fakeinbox.com",
  "getairmail.com",
  "getnada.com",
  "guerrillamail.biz",
  "guerrillamail.com",
  "guerrillamail.de",
  "guerrillamail.info",
  "guerrillamail.net",
  "guerrillamail.org",
  "guerrillamailblock.com",
  "harakirimail.com",
  "inboxkitten.com",
  "incognitomail.org",
  "mailcatch.com",
  "maildrop.cc",
  "mailinator.com",
  "mailinator.net",
  "mailnesia.com",
  "mailpoof.com",
  "mintemail.com",
  "mohmal.com",
  "moakt.com",
  "mytemp.email",
  "nada.email",
  "sharklasers.com",
  "spam4.me",
  "spambox.us",
  "spamgourmet.com",
  "tempail.com",
  "temp-mail.io",
  "temp-mail.org",
  "tempmail.com",
  "tempmail.dev",
  "tempmail.net",
  "tempmailo.com",
  "tempr.email",
  "throwawaymail.com",
  "trashmail.com",
  "trashmail.de",
  "trashmail.net",
  "yopmail.com",
  "yopmail.fr",
  "yopmail.net",
  "example.com",
  "example.org",
  "example.net",
  "test.com",
]);

// Common misspellings of popular providers -> suggested correction.
const DOMAIN_TYPOS: Record<string, string> = {
  "gmial.com": "gmail.com",
  "gmai.com": "gmail.com",
  "gmal.com": "gmail.com",
  "gamil.com": "gmail.com",
  "gnail.com": "gmail.com",
  "gmail.co": "gmail.com",
  "gmail.con": "gmail.com",
  "gmail.cm": "gmail.com",
  "hotmial.com": "hotmail.com",
  "hotmai.com": "hotmail.com",
  "hotmail.con": "hotmail.com",
  "yaho.com": "yahoo.com",
  "yahooo.com": "yahoo.com",
  "yahoo.con": "yahoo.com",
  "outlok.com": "outlook.com",
  "outlook.con": "outlook.com",
  "iclod.com": "icloud.com",
  "icloud.con": "icloud.com",
};

export function isDisposableDomain(domain: string): boolean {
  const d = domain.toLowerCase();
  if (DISPOSABLE_DOMAINS.has(d)) return true;
  // Also catch subdomains, e.g. foo.mailinator.com
  for (const blocked of DISPOSABLE_DOMAINS) {
    if (d.endsWith(`.${blocked}`)) return true;
  }
  return false;
}

/**
 * Synchronous validation: format, "+" aliases, disposable providers, typos.
 * Safe to run in the browser.
 */
export function validateEmailFormat(input: unknown): EmailValidationResult {
  if (typeof input !== "string") {
    return { valid: false, code: "required" };
  }

  const email = input.trim().toLowerCase();

  if (!email) {
    return { valid: false, code: "required" };
  }
  if (email.length > 254) {
    return { valid: false, code: "too_long" };
  }

  const parts = email.split("@");
  if (parts.length !== 2) {
    return { valid: false, code: "invalid" };
  }
  const [local, domain] = parts;

  if (local.includes("+")) {
    return { valid: false, code: "plus_alias" };
  }
  if (!local || local.length > 64 || !LOCAL_PART.test(local)) {
    return { valid: false, code: "invalid" };
  }
  if (!domain || domain.length > 253 || !DOMAIN.test(domain)) {
    return { valid: false, code: "invalid_domain" };
  }

  const suggestion = DOMAIN_TYPOS[domain];
  if (suggestion) {
    return { valid: false, code: "typo", suggestion: `${local}@${suggestion}` };
  }

  if (isDisposableDomain(domain)) {
    return { valid: false, code: "disposable" };
  }

  return { valid: true, email };
}
