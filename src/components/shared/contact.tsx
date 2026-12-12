"use client";
import { useTheme } from "./theme-switcher";
import {
  useSyncExternalStore,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";
import { useForm, useWatch } from "react-hook-form";
import HCaptcha from "@hcaptcha/react-hcaptcha";
import { Button } from "@/components/ui/button";
import { copy as c, fields, send, type Message } from "@/lib/contact";
import type { Locale } from "@/lib/i18n/catalog";

type Status =
  | "missing"
  | "expired"
  | "blocked"
  | "success"
  | "error"
  | "timeout"
  | "sending";
const key = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY?.trim();
const sitekey =
  process.env.NEXT_PUBLIC_HCAPTCHA_SITE_KEY?.trim() ||
  "50b2fe65-b00b-4b9e-ad62-3ba471098be2";
const darkQuery = "(prefers-color-scheme: dark)";
function subscribeSystem(update: () => void) {
  const media = window.matchMedia?.(darkQuery);
  media?.addEventListener("change", update);
  return () => media?.removeEventListener("change", update);
}
function systemDark() {
  return window.matchMedia?.(darkQuery).matches ?? false;
}
export function ContactForm({ locale: l }: { locale: Locale }) {
  const {
    register,
    handleSubmit,
    reset,
    control,
    formState: { errors, isReady: ready },
  } = useForm<Message>();
  const message = useWatch({ control, name: "message", defaultValue: "" });
  const [show, setShow] = useState(false);
  const [status, setStatus] = useState<Status>();
  const [loaded, setLoaded] = useState(false);
  const preference = useTheme();
  const dark = useSyncExternalStore(subscribeSystem, systemDark, () => false);
  const theme =
    preference === "system" || !preference
      ? dark
        ? "dark"
        : "light"
      : preference;
  const token = useRef("");
  // A remounted widget must never reuse the previous challenge.
  const widgetRef = useCallback((widget: HCaptcha | null) => {
    if (!widget) token.current = "";
  }, []);
  const pending = useRef(false);
  const verification = useRef<HTMLDivElement>(null);
  function invalidate(reason: "expired" | "blocked") {
    if (pending.current) return;
    token.current = "";
    setShow(false);
    setLoaded(false);
    setStatus(reason);
  }
  useEffect(() => {
    if (!show || loaded) return;
    const timer = setTimeout(() => invalidate("blocked"), 12000);
    return () => clearTimeout(timer);
  }, [show, loaded]);
  const submit = (event: React.FormEvent<HTMLFormElement>) =>
    handleSubmit(
      async (values) => {
        if (!key || pending.current) return;
        if (!token.current) {
          setStatus("missing");
          verification.current?.focus();
          return;
        }
        pending.current = true;
        setStatus("sending");
        const result = await send(values, token.current, key);
        token.current = "";
        setLoaded(false);
        setShow(false);
        if (result === "success") reset({ name: "", email: "", message: "" });
        pending.current = false;
        setStatus(result);
      },
      () => {
        if (!pending.current) setStatus(undefined);
      },
    )(event);
  const busy = status === "sending";
  return (
    <form
      noValidate
      onSubmit={submit}
      aria-label={c.title[l]}
      aria-busy={busy}
      className="rounded-2xl bg-muted/50 border border-border p-5 sm:p-8"
    >
      <p className="text-sm mb-5">{c.required[l]}</p>
      <fieldset
        disabled={!ready || !key || busy}
        className="grid gap-5 min-w-0"
      >
        {(["name", "email", "message"] as const).map((id) => {
          const props = {
            ...register(id, {
              validate: (value) =>
                fields[id].safeParse(value).success || c.invalid[id][l],
            }),
            id,
            required: true,
            "aria-invalid": !!errors[id],
            "aria-describedby": errors[id] ? id + "-error" : undefined,
            className:
              "block w-full min-w-0 rounded-lg bg-background border border-muted-foreground mt-2 p-3 text-base",
          };
          return (
            <div key={id}>
              <label className="font-bold" htmlFor={id}>
                {c[id][l]}
              </label>
              {id === "message" ? (
                <>
                  <span className="float-right text-sm text-muted-foreground">
                    {message.length} / 2000
                  </span>
                  <textarea {...props} rows={5} maxLength={2000} />
                </>
              ) : (
                <input
                  {...props}
                  type={id === "email" ? "email" : "text"}
                  autoComplete={id}
                  maxLength={id === "email" ? 254 : 100}
                />
              )}
              {errors[id] && (
                <p className="text-primary mt-2" id={id + "-error"}>
                  {errors[id]?.message}
                </p>
              )}
            </div>
          );
        })}
        {key && (
          <>
            <p className="text-sm text-muted-foreground">{c.privacy[l]}</p>
            <div
              ref={verification}
              role="group"
              aria-label="hCaptcha"
              tabIndex={-1}
            >
              {show ? (
                <HCaptcha
                  key={theme}
                  ref={widgetRef}
                  theme={theme}
                  sitekey={sitekey}
                  size="compact"
                  languageOverride={l === "pt-br" ? "pt-BR" : l}
                  reCaptchaCompat={false}
                  onLoad={() => setLoaded(true)}
                  onReady={() => setLoaded(true)}
                  onVerify={(value) => {
                    if (!pending.current) {
                      token.current = value.trim();
                      setLoaded(true);
                      setStatus(undefined);
                    }
                  }}
                  onExpire={() => invalidate("expired")}
                  onChalExpired={() => invalidate("expired")}
                  onError={() => invalidate("blocked")}
                />
              ) : (
                <Button
                  variant="outline"
                  onClick={() => {
                    setStatus(undefined);
                    verification.current?.focus();
                    setShow(true);
                  }}
                >
                  {status && status !== "success" && status !== "missing"
                    ? c.retry[l]
                    : c.verify[l]}
                </Button>
              )}
            </div>
          </>
        )}
        <Button type="submit">{busy ? c.sending[l] : c.submit[l]}</Button>
      </fieldset>
      <p role="status" aria-atomic="true" className="mt-4 text-primary">
        {!key ? c.unavailable[l] : status ? c[status][l] : ""}
      </p>
      {key && <noscript>{c.unavailable[l]}</noscript>}
    </form>
  );
}
