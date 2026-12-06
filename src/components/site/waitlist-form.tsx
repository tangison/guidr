"use client";

import * as React from "react";
import { Check, Loader2 } from "lucide-react";

export function WaitlistForm({ tone = "light" }: { tone?: "light" | "dark" }) {
  const [email, setEmail] = React.useState("");
  const [state, setState] = React.useState<"idle" | "loading" | "done" | "error">(
    "idle"
  );
  const emailRef = React.useRef<HTMLInputElement>(null);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!email.includes("@")) {
      setState("error");
      emailRef.current?.focus();
      return;
    }
    setState("loading");
    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      if (!res.ok) throw new Error();
      setState("done");
    } catch {
      setState("error");
      emailRef.current?.focus();
    }
  }

  if (state === "done") {
    return (
      <p
        className={`flex items-center gap-2.5 rounded-xl px-4 py-3.5 text-body ${
          tone === "dark"
            ? "bg-white/10 text-paper"
            : "bg-paper border border-line text-ink"
        }`}
        role="status"
      >
        <Check className="h-4 w-4 text-orange shrink-0" aria-hidden="true" />
        You are on the list. We will message you the day the app ships.
      </p>
    );
  }

  return (
    <form onSubmit={submit} className="relative flex w-full max-w-md flex-col gap-2.5 sm:flex-row">
      <label className="flex-1">
        <span className="sr-only">Email address</span>
        <input
          ref={emailRef}
          type="email"
          name="email"
          autoComplete="email"
          spellCheck={false}
          required
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (state === "error") setState("idle");
          }}
          placeholder="you@example.com"
          aria-describedby={state === "error" ? "waitlist-error" : undefined}
          aria-invalid={state === "error"}
          className={`h-12 w-full rounded-xl px-4 text-body focus:outline-none focus:ring-2 focus:ring-orange ${
            tone === "dark"
              ? "bg-paper border border-transparent text-ink placeholder:text-ink-500"
              : "bg-paper border border-line-strong text-ink placeholder:text-ink-500"
          }`}
        />
      </label>
      <button
        type="submit"
        disabled={state === "loading"}
        className={`btn btn-lg ${tone === "dark" ? "btn-white btn-on-dark" : "btn-primary"}`}
      >
        {state === "loading" ? (
          <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
        ) : (
          <span className="btn-pip" aria-hidden="true" />
        )}
        Join waitlist
      </button>
      {state === "error" && (
        <p
          id="waitlist-error"
          role="alert"
          className={`text-meta sm:absolute sm:-bottom-6 ${
            tone === "dark" ? "text-paper/80" : "text-danger"
          }`}
        >
          That email does not look right. Try again?
        </p>
      )}
    </form>
  );
}
