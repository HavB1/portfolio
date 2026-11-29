"use client";

import { useState, type FormEvent } from "react";
import { Button } from "@ui-sdk/react/button";
import {
  Dialog,
  DialogBackdrop,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@ui-sdk/react/dialog";
import { Field, FieldLabel } from "@ui-sdk/react/field";
import { Input } from "@ui-sdk/react/input";
import { Textarea } from "@ui-sdk/react/textarea";
import { validateEmailFormat, type EmailValidationError } from "@/lib/email-validation";
import { dictionaries, emailErrorText, type Locale } from "./i18n";

type Status = "idle" | "sending" | "sent" | "error";

export function ContactDialog({
  locale,
  trigger,
  triggerClassName,
  title,
  description,
}: {
  locale: Locale;
  trigger: string;
  triggerClassName?: string;
  title: string;
  description: string;
}) {
  const [open, setOpen] = useState(false);
  const [status, setStatus] = useState<Status>("idle");
  const [emailError, setEmailError] = useState<EmailValidationError | null>(null);
  const t = dictionaries[locale].form;

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const emailCheck = validateEmailFormat(form.get("email"));
    if (!emailCheck.valid) {
      setEmailError(emailCheck);
      return;
    }
    setEmailError(null);
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          firstName: form.get("firstName"),
          lastName: form.get("lastName"),
          email: emailCheck.email,
          subject: title,
          message: form.get("message"),
        }),
      });
      if (res.status === 400) {
        const body = await res.json().catch(() => null);
        if (body?.code) {
          setEmailError({ code: body.code, suggestion: body.suggestion });
          setStatus("idle");
          return;
        }
      }
      setStatus(res.ok ? "sent" : "error");
    } catch {
      setStatus("error");
    }
  }

  return (
    <Dialog
      open={open}
      onOpenChange={(next) => {
        setOpen(next);
        if (next) {
          setStatus("idle");
          setEmailError(null);
        }
      }}
    >
      <DialogTrigger className={triggerClassName}>{trigger}</DialogTrigger>
      <DialogBackdrop className="dl-backdrop" />
      <DialogContent className="dl-dialog">
        <DialogTitle className="dl-dialog-title">
          {status === "sent" ? t.sentTitle : title}
        </DialogTitle>
        <DialogDescription className="dl-dialog-desc">
          {status === "sent"
            ? t.sentDescription
            : description}
        </DialogDescription>
        {status === "sent" ? (
          <div className="dl-form-actions">
            <DialogClose className="dl-btn dl-btn-primary">{t.done}</DialogClose>
          </div>
        ) : (
          <form className="dl-form" onSubmit={submit}>
            <div className="dl-form-row">
              <Field name="firstName">
                <FieldLabel>{t.firstName}</FieldLabel>
                <Input autoComplete="given-name" required />
              </Field>
              <Field name="lastName">
                <FieldLabel>{t.lastName}</FieldLabel>
                <Input autoComplete="family-name" required />
              </Field>
            </div>
            <Field name="email">
              <FieldLabel>{t.email}</FieldLabel>
              <Input
                type="email"
                autoComplete="email"
                required
                aria-invalid={!!emailError}
                aria-describedby={emailError ? "contact-email-error" : undefined}
                onChange={() => emailError && setEmailError(null)}
                onBlur={(e) => {
                  if (!e.currentTarget.value) return;
                  const check = validateEmailFormat(e.currentTarget.value);
                  setEmailError(check.valid ? null : check);
                }}
              />
              {emailError && (
                <p id="contact-email-error" role="alert" className="dl-form-error">
                  {emailErrorText(locale, emailError)}
                </p>
              )}
            </Field>
            <Field name="message">
              <FieldLabel>{t.message}</FieldLabel>
              <Textarea rows={4} required />
            </Field>
            {status === "error" && (
              <p role="alert" className="dl-form-error">
                {t.error}
              </p>
            )}
            <div className="dl-form-actions">
              <DialogClose className="dl-btn">{t.cancel}</DialogClose>
              <Button
                type="submit"
                className="dl-btn dl-btn-primary"
                disabled={status === "sending"}
              >
                {status === "sending" ? t.sending : t.send}
              </Button>
            </div>
          </form>
        )}
      </DialogContent>
    </Dialog>
  );
}
