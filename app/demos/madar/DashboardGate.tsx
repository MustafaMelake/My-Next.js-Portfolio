"use client";

import { useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { DEMO_LOGIN } from "./dashboard-data";
import { TeacherDashboard } from "./TeacherDashboard";
import s from "./madar.module.css";

const KEY = "madar-demo-signed-in";
const CHANGED = "madar-demo-signed-in-changed";

function subscribe(onChange: () => void) {
  window.addEventListener(CHANGED, onChange);
  return () => window.removeEventListener(CHANGED, onChange);
}

function setSignedInFlag(on: boolean) {
  if (on) sessionStorage.setItem(KEY, "1");
  else sessionStorage.removeItem(KEY);
  window.dispatchEvent(new Event(CHANGED));
}

/**
 * Sign-in screen for the tutor dashboard demo. It takes the same demo login
 * as the other demos and only remembers it for this browser tab: there is no
 * server and no real account behind it.
 */
export function DashboardGate() {
  // null while rendering on the server, then whether this tab has signed in.
  const signedIn = useSyncExternalStore(
    subscribe,
    () => sessionStorage.getItem(KEY) === "1",
    () => null,
  );
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  if (signedIn === null) return <div className="min-h-dvh bg-[var(--ink)]" />;

  if (signedIn) return <TeacherDashboard onLogout={() => setSignedInFlag(false)} />;

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim().toLowerCase() === DEMO_LOGIN.email && password === DEMO_LOGIN.password) {
      setSignedInFlag(true);
    } else {
      setError("That email and password don't match. Use the demo login shown above.");
    }
  };

  const field =
    "mt-1.5 w-full rounded-sm border-2 border-[var(--rule)] bg-[#f6efdf] px-4 py-3 text-[var(--ink)] focus:border-[var(--ink)] focus:outline-none";

  return (
    <div className={`${s.leather} grid min-h-dvh place-items-center px-5 py-12`}>
      <div className="w-full max-w-md">
        <Link href="/demos/madar" className="text-sm font-semibold text-[#f1e6cc]/70 hover:text-[var(--gold)]">
          Back to the Madar site
        </Link>
        <div className="mt-4 rounded-md bg-[#f6efdf] p-7 shadow-[0_30px_80px_-30px_rgba(0,0,0,0.6)]">
          <p className={`${s.display} text-5xl`}>Madar</p>
          <h1 className={`${s.display} mt-2 text-2xl`}>Sign in to the tutor dashboard</h1>

          <div className="mt-5 rounded-sm bg-[var(--paper)] p-4 text-sm">
            <p className="font-semibold">Demo login</p>
            <p className="mt-1">
              {DEMO_LOGIN.email} / {DEMO_LOGIN.password}
            </p>
            <button
              type="button"
              onClick={() => {
                setEmail(DEMO_LOGIN.email);
                setPassword(DEMO_LOGIN.password);
                setError("");
              }}
              className="mt-1.5 font-semibold text-[var(--accent)] underline-offset-4 hover:underline"
            >
              Fill it in for me
            </button>
          </div>

          <form onSubmit={submit} className="mt-5 grid gap-4">
            <label className="text-sm font-semibold">
              Email
              <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className={field} autoComplete="username" />
            </label>
            <label className="text-sm font-semibold">
              Password
              <input type="password" required value={password} onChange={(e) => setPassword(e.target.value)} className={field} autoComplete="current-password" />
            </label>
            {error && (
              <p role="alert" className="text-sm font-semibold text-[#c62f22]">
                {error}
              </p>
            )}
            <button
              type="submit"
              className="rounded-sm bg-[var(--accent)] py-3.5 text-lg font-semibold text-[var(--paper)] transition-transform hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ink)]"
            >
              Sign in
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
