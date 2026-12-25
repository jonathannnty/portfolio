"use client";

import { useActionState, useEffect, useRef, useSyncExternalStore, type ReactNode } from "react";
import { useFormStatus } from "react-dom";
import { PortfolioIcon } from "./portfolio-icon";
import SwapLabel from "./swap-label";
import { createTimeline } from "animejs";
import { AnimatePresence, motion } from "motion/react";
import { prefersReducedMotion } from "@/lib/anim";
import { submitContactMessage } from "@/app/contact/actions";
import {
  initialContactState,
  type ContactFormState,
} from "@/app/contact/actions.types";

export default function ContactForm() {
  // The server renders the form with the server action itself, so it also sends
  // without JavaScript. Once the page is live, failed requests are caught too.
  const live = useSyncExternalStore(subscribeToNothing, () => true, () => false);
  const [state, formAction, isPending] = useActionState<ContactFormState, FormData>(
    live ? sendMessage : submitContactMessage,
    initialContactState,
  );
  const failed = state.status === "error";
  const formRef = useRef<HTMLFormElement>(null);

  // After an error, straight to the first field that needs correcting
  useEffect(() => {
    if (state.status !== "error") return;
    formRef.current?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus();
  }, [state]);

  return (
    <form ref={formRef} action={formAction} noValidate>
      {/* Honeypot — hidden from users, often filled by bots */}
      <div className="hidden" aria-hidden>
        <label>
          Do not fill this out:
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <Field
        label="Your name"
        name="name"
        type="text"
        autoComplete="name"
        defaultValue={state.values?.name}
        error={state.fieldErrors?.name}
      />

      <Field
        label="Your email"
        name="email"
        type="email"
        autoComplete="email"
        defaultValue={state.values?.email}
        error={state.fieldErrors?.email}
      />

      <Field
        label="Message"
        name="message"
        type="textarea"
        defaultValue={state.values?.message}
        error={state.fieldErrors?.message}
      />

      <div className="flex flex-col items-start sm:flex-row sm:items-center sm:justify-between sm:gap-4">
        <SubmitButton state={state} />
        {/* Always on the page and emptied while sending, so screen readers
            announce every result, also when the same one comes twice. */}
        <div role="status">
          <FadingText
            className={`mt-4 flex items-start gap-2 text-sm sm:mt-0 ${
              failed
                ? "text-[color:var(--color-danger)]"
                : "text-[color:var(--color-success)]"
            }`}
          >
            {!isPending && state.message && (
              <>
                <PortfolioIcon
                  name={failed ? "triangle-alert" : "circle-check"}
                  className="mt-0.5 h-4 w-4 flex-none"
                />
                <span>{state.message}</span>
              </>
            )}
          </FadingText>
        </div>
      </div>
    </form>
  );
}

/* ---------- Sending ---------- */

const subscribeToNothing = () => () => {};

/**
 * The server action, plus an answer for when the request itself fails: no
 * connection, a server timeout, or a tab from before the last deploy. Uncaught,
 * that replaces the whole page with an error screen and loses the message.
 */
async function sendMessage(
  previous: ContactFormState,
  formData: FormData,
): Promise<ContactFormState> {
  try {
    return await submitContactMessage(previous, formData);
  } catch {
    const typed = (field: string) => String(formData.get(field) ?? "");
    return {
      status: "error",
      message:
        "Something went wrong sending your message. Please check your connection and try again, or email me directly.",
      values: {
        name: typed("name"),
        email: typed("email"),
        message: typed("message"),
      },
    };
  }
}

/* ---------- Pieces ---------- */

/** A line of text that fades in, and out again once there is nothing to say. */
function FadingText({
  id,
  className,
  children,
}: {
  id?: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <AnimatePresence initial={false}>
      {children && (
        <motion.p
          id={id}
          className={className}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
        >
          {children}
        </motion.p>
      )}
    </AnimatePresence>
  );
}

type FieldProps = {
  label: string;
  name: string;
  type: "text" | "email" | "textarea";
  autoComplete?: string;
  defaultValue?: string;
  error?: string;
};

function Field({ label, name, type, autoComplete, defaultValue, error }: FieldProps) {
  const baseClass =
    "w-full border border-[color:var(--color-border)] bg-[color:var(--color-surface)] px-4 py-3 text-base text-[color:var(--color-fg)] shadow-sm transition-colors focus:border-[color:var(--color-primary-500)] focus:outline-none focus:ring-2 focus:ring-[color:var(--color-primary-200)]";
  return (
    <div>
      <label
        htmlFor={name}
        className="mb-1.5 block text-sm font-medium text-[color:var(--color-fg)]"
      >
        {label}
      </label>
      {type === "textarea" ? (
        <textarea
          id={name}
          name={name}
          rows={6}
          autoComplete={autoComplete}
          defaultValue={defaultValue}
          className={baseClass}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? `${name}-error` : undefined}
        />
      ) : (
        <input
          id={name}
          name={name}
          type={type}
          autoComplete={autoComplete}
          defaultValue={defaultValue}
          className={baseClass}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? `${name}-error` : undefined}
        />
      )}
      {/* The gap between two fields is where an error goes, so nothing moves */}
      <div className="min-h-7 pt-1">
        <FadingText id={`${name}-error`} className="text-xs text-[color:var(--color-danger)]">
          {error}
        </FadingText>
      </div>
    </div>
  );
}

function SubmitButton({ state }: { state: ContactFormState }) {
  const { pending } = useFormStatus();
  const btnRef = useRef<HTMLButtonElement>(null);
  const flyingRef = useRef(false);

  // The plane flies, and the button says "Sent!", only once the message has gone.
  // Every attempt returns a new `state`, so a second message flies too.
  useEffect(() => {
    if (state.status !== "success" || flyingRef.current || !btnRef.current) return;
    if (prefersReducedMotion()) return;
    flyingRef.current = true;
    runPlaneAnimation(btnRef.current, () => {
      flyingRef.current = false;
    });
  }, [state]);

  return (
    <button
      ref={btnRef}
      type="submit"
      className="paper-plane-btn"
      aria-disabled={pending}
      aria-label={pending ? "Sending message" : "Send message"}
      onClick={(event) => {
        // No second submit while one is on its way or the plane is in the air.
        // Not the disabled attribute: it would take the keyboard focus away, and
        // set in this handler it would cancel the submit itself.
        if (pending || flyingRef.current) event.preventDefault();
      }}
    >
      <span className="pp-text">
        <PortfolioIcon name="send" className="h-4 w-4" />
        <SwapLabel swapped={pending} first="Send message" second="Sending..." />
      </span>
      <span className="pp-success" aria-hidden>
        <svg viewBox="0 0 16 16">
          <polyline points="3.75 9 7 12 13 5" />
        </svg>
        Sent!
      </span>
      <svg
        className="pp-trails-svg"
        viewBox="0 0 33 64"
        aria-hidden
      >
        <path d="M26,4 C28,13.3333333 29,22.6666667 29,32 C29,41.3333333 28,50.6666667 26,60" />
        <path d="M6,4 C8,13.3333333 9,22.6666667 9,32 C9,41.3333333 8,50.6666667 6,60" />
      </svg>
      <div className="pp-plane" aria-hidden>
        <div className="pp-left" />
        <div className="pp-right" />
      </div>
    </button>
  );
}

function runPlaneAnimation(btn: HTMLButtonElement, onDone: () => void) {
  // From here on the four pieces are all there is to see
  btn.style.setProperty("--pp-face", "transparent");

  // ── Timeline 1: polygon morph + plane fly-off ──────────────────────────
  createTimeline({ defaults: { ease: "linear" } })
    // Step 1 — converge wings toward centre (fold initiation)
    .add(btn, {
      "--pp-left-wing-first-x": 50,
      "--pp-left-wing-first-y": 100,
      "--pp-right-wing-second-x": 50,
      "--pp-right-wing-second-y": 100,
      duration: 200,
      onComplete() {
        // Instant-reshape into 3-D paper-plane configuration
        const s = btn.style;
        s.setProperty("--pp-left-wing-first-y", "0");
        s.setProperty("--pp-left-wing-second-x", "40");
        s.setProperty("--pp-left-wing-second-y", "100");
        s.setProperty("--pp-left-wing-third-x", "0");
        s.setProperty("--pp-left-wing-third-y", "100");
        s.setProperty("--pp-left-body-third-x", "40");
        s.setProperty("--pp-right-wing-first-x", "50");
        s.setProperty("--pp-right-wing-first-y", "0");
        s.setProperty("--pp-right-wing-second-x", "60");
        s.setProperty("--pp-right-wing-second-y", "100");
        s.setProperty("--pp-right-wing-third-x", "100");
        s.setProperty("--pp-right-wing-third-y", "100");
        s.setProperty("--pp-right-body-third-x", "60");
      },
    })
    // Step 2 — tuck wing tips upward
    .add(btn, {
      "--pp-left-wing-third-x": 20,
      "--pp-left-wing-third-y": 90,
      "--pp-left-wing-second-y": 90,
      "--pp-left-body-third-y": 90,
      "--pp-right-wing-third-x": 80,
      "--pp-right-wing-third-y": 90,
      "--pp-right-body-third-y": 90,
      "--pp-right-wing-second-y": 90,
      duration: 200,
    })
    // Step 3 — tilt for launch
    .add(btn, {
      "--pp-rotate": 50,
      "--pp-left-wing-third-y": 95,
      "--pp-left-wing-third-x": 27,
      "--pp-right-body-third-x": 45,
      "--pp-right-wing-second-x": 45,
      "--pp-right-wing-third-x": 60,
      "--pp-right-wing-third-y": 83,
      duration: 250,
    })
    // Step 4 — begin liftoff
    .add(btn, {
      "--pp-rotate": 60,
      "--pp-plane-x": -8,
      "--pp-plane-y": 40,
      duration: 200,
    })
    // Step 5 — fly off screen
    .add(btn, {
      "--pp-rotate": 40,
      "--pp-plane-x": 45,
      "--pp-plane-y": -300,
      "--pp-plane-opacity": 0,
      duration: 375,
      onComplete() {
        // "Sent!" fades out, then the button comes back in its first shape
        setTimeout(() => {
          createTimeline().add(btn, {
            opacity: 0,
            duration: 250,
            ease: "linear",
            onComplete() {
              btn.removeAttribute("style");
              btn.style.opacity = "0";
              btn.style.transform = "translateY(-8px)";
              createTimeline()
                .add(btn, {
                  opacity: 1,
                  translateY: 0,
                  duration: 300,
                  ease: "outExpo",
                })
                .call(() => {
                  btn.removeAttribute("style");
                  onDone();
                });
            },
          });
        }, 1800);
      },
    });

  // ── Timeline 2: text/colour/trail/success (parallel) ──────────────────
  createTimeline({ defaults: { ease: "linear" } })
    // Fade text, flash wings darker
    .add(
      btn,
      {
        "--pp-text-opacity": 0,
        "--pp-left-wing-bg": "#512e10",
        "--pp-right-wing-bg": "#512e10",
        duration: 110,
      },
      0,
    )
    // Return wings to base colour
    .add(btn, {
      "--pp-left-wing-bg": "#6e4218",
      "--pp-right-wing-bg": "#6e4218",
      duration: 140,
    })
    // Add body shading (depth illusion)
    .add(
      btn,
      {
        "--pp-left-body-bg": "#512e10",
        "--pp-right-body-bg": "#3a1e08",
        duration: 250,
      },
      350,
    )
    // Reveal trail streaks
    .add(btn, { "--pp-trails-stroke": 171, duration: 220 }, 820)
    // Slide success label in
    .add(
      btn,
      { "--pp-success-opacity": 1, "--pp-success-x": 0, duration: 200 },
      1190,
    )
    // Draw success checkmark
    .add(btn, { "--pp-success-stroke": 0, duration: 150 }, 1390);
}
