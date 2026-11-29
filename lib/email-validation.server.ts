import "server-only";
import { resolveMx } from "node:dns/promises";
import {
  validateEmailFormat,
  type EmailValidationResult,
} from "./email-validation";

const DNS_TIMEOUT_MS = 4000;

function withTimeout<T>(promise: Promise<T>, ms: number): Promise<T> {
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error("DNS_TIMEOUT")), ms);
    promise.then(
      (v) => {
        clearTimeout(timer);
        resolve(v);
      },
      (e) => {
        clearTimeout(timer);
        reject(e);
      }
    );
  });
}

// Before telling a user their domain doesn't exist, confirm our own resolver
// works by looking up a domain that certainly has MX records. Otherwise a
// broken DNS setup would silently reject every legitimate message.
async function resolverIsHealthy(): Promise<boolean> {
  try {
    const records = await withTimeout(resolveMx("gmail.com"), DNS_TIMEOUT_MS);
    return records.length > 0;
  } catch {
    return false;
  }
}

/**
 * Full validation: everything in validateEmailFormat, plus a DNS lookup to
 * make sure the domain actually exists and is configured to receive email
 * (has at least one non-null MX record).
 */
export async function validateEmail(
  input: unknown
): Promise<EmailValidationResult> {
  const result = validateEmailFormat(input);
  if (!result.valid) return result;

  const domain = result.email.split("@")[1];

  try {
    const records = await withTimeout(resolveMx(domain), DNS_TIMEOUT_MS);
    // A "null MX" (RFC 7505: exchange "" or ".") means the domain explicitly
    // does not accept mail.
    const usable = records.filter(
      (r) => r.exchange && r.exchange !== "."
    );
    if (usable.length === 0) {
      return {
        valid: false,
        error: "That email domain can't receive email. Please check the address.",
      };
    }
  } catch (err) {
    const code = (err as NodeJS.ErrnoException)?.code;
    if (
      (code === "ENOTFOUND" || code === "ENODATA") &&
      (await resolverIsHealthy())
    ) {
      return {
        valid: false,
        error: "That email domain doesn't exist. Please check the address.",
      };
    }
    // Timeouts / resolver outages: don't block a legitimate sender because
    // our DNS had a hiccup. The format + disposable checks already passed.
    console.warn("[email-validation] MX lookup failed:", code ?? err);
  }

  return result;
}
