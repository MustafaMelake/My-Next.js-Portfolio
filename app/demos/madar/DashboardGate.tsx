"use client";

import { useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { DEMO_LOGIN } from "./dashboard-data";
import { TeacherDashboard } from "./TeacherDashboard";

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
 * Sign-in screen for the teacher dashboard demo. It takes the same demo login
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

  if (signedIn === null) return <div className="min-h-dvh bg-[#F6F7FB]" />;

  if (signedIn) {
    return (
      <TeacherDashboard
        onLogout={() => setSignedInFlag(false)}
      />
    );
  }

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim().toLowerCase() === DEMO_LOGIN.email && password === DEMO_LOGIN.password) {
      setSignedInFlag(true);
    } else {
      setError("الإيميل أو الباسورد غلط. استخدم بيانات الديمو اللي فوق.");
    }
  };

  const field =
    "mt-1.5 w-full rounded-xl border-2 border-[#DADAE0] bg-white px-4 py-3 text-[#0B0B0F] focus:border-[var(--accent)] focus:outline-none";

  return (
    <div className="grid min-h-dvh place-items-center bg-[#F6F7FB] px-5 py-12">
      <div className="w-full max-w-md">
        <Link href="/demos/madar" className="text-sm font-semibold text-[#5C5C66] hover:text-[var(--accent)]">
          → رجوع لموقع مدار
        </Link>
        <div className="mt-4 rounded-[2rem] bg-white p-7 shadow-[0_30px_80px_-40px_rgba(35,71,255,0.45)]">
          <p className="text-4xl font-black">مدار</p>
          <h1 className="mt-2 text-xl font-extrabold">دخول لوحة تحكم المدرس</h1>

          <div className="mt-5 rounded-2xl bg-[#F4F5FF] p-4 text-sm">
            <p className="font-bold">بيانات الديمو</p>
            <p className="mt-1" dir="ltr">
              {DEMO_LOGIN.email} / {DEMO_LOGIN.password}
            </p>
            <button
              type="button"
              onClick={() => {
                setEmail(DEMO_LOGIN.email);
                setPassword(DEMO_LOGIN.password);
                setError("");
              }}
              className="mt-1.5 font-bold text-[var(--accent)] hover:underline"
            >
              املاهم بدالي
            </button>
          </div>

          <form onSubmit={submit} className="mt-5 grid gap-4">
            <label className="text-sm font-bold">
              الإيميل
              <input type="email" dir="ltr" required value={email} onChange={(e) => setEmail(e.target.value)} className={field} autoComplete="username" />
            </label>
            <label className="text-sm font-bold">
              الباسورد
              <input type="password" dir="ltr" required value={password} onChange={(e) => setPassword(e.target.value)} className={field} autoComplete="current-password" />
            </label>
            {error && (
              <p role="alert" className="text-sm font-semibold text-red-600">
                {error}
              </p>
            )}
            <button type="submit" className="rounded-full bg-[var(--accent)] py-3.5 text-lg font-extrabold text-white hover:brightness-110">
              دخول
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
