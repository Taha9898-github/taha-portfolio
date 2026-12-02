"use client";

import { useActionState } from "react";
import Link from "next/link";
import { Lock, ArrowRight } from "lucide-react";
import {
  loginAdminAction,
  type AdminActionState,
} from "@/app/actions/admin";

const INITIAL_STATE: AdminActionState = { status: "idle" };

interface AdminLoginFormProps {
  isConfigured: boolean;
}

export function AdminLoginForm({ isConfigured }: AdminLoginFormProps) {
  const [state, formAction, isPending] = useActionState(
    loginAdminAction,
    INITIAL_STATE
  );

  return (
    <div className="w-full max-w-md rounded-2xl border border-white/10 bg-[#0E0E14] p-7 shadow-2xl shadow-black/50">
      <div className="mb-6 flex items-center gap-3">
        <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#3B82F6]/30 bg-[#3B82F6]/10 text-[#60A5FA]">
          <Lock className="h-5 w-5" />
        </span>
        <div>
          <h1 className="font-display text-xl font-bold text-white">
            ورود به پنل مدیریت
          </h1>
          <p className="text-xs text-zinc-400">
            مدیریت پروژه‌ها، مهارت‌ها و پیام‌های پورتفولیو
          </p>
        </div>
      </div>

      {!isConfigured ? (
        <div className="rounded-xl border border-amber-500/30 bg-amber-500/10 p-4 text-xs leading-6 text-amber-200">
          برای فعال‌سازی ورود، متغیر{" "}
          <code className="ltr-token font-semibold">ADMIN_PASSWORD</code> را در
          فایل <code className="ltr-token font-semibold">.env.local</code> تنظیم
          کنید و سرور را ری‌استارت کنید.
        </div>
      ) : (
        <form action={formAction} className="space-y-4">
          <div>
            <label
              htmlFor="admin-username"
              className="mb-1.5 block text-xs font-medium text-zinc-300"
            >
              نام کاربری
            </label>
            <input
              id="admin-username"
              name="username"
              type="text"
              required
              dir="ltr"
              placeholder="Taha"
              className="w-full rounded-xl border border-white/10 bg-[#07070A] px-3.5 py-2.5 text-sm text-white outline-none transition-colors placeholder:text-zinc-600 focus:border-[#3B82F6]"
            />
          </div>

          <div>
            <label
              htmlFor="admin-password"
              className="mb-1.5 block text-xs font-medium text-zinc-300"
            >
              رمز عبور ادمین
            </label>
            <input
              id="admin-password"
              name="password"
              type="password"
              required
              dir="ltr"
              placeholder="••••••••"
              className="w-full rounded-xl border border-white/10 bg-[#07070A] px-3.5 py-2.5 text-sm text-white outline-none transition-colors placeholder:text-zinc-600 focus:border-[#3B82F6]"
            />
          </div>

          {state.status === "error" && state.message && (
            <p role="alert" className="text-xs text-rose-400">
              {state.message}
            </p>
          )}

          <button
            type="submit"
            disabled={isPending}
            className="w-full rounded-xl bg-gradient-to-l from-[#3B82F6] to-[#7C3AED] px-4 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-95 disabled:opacity-60"
          >
            {isPending ? "در حال بررسی..." : "ورود به پنل"}
          </button>
        </form>
      )}

      <div className="mt-6 border-t border-white/10 pt-4">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-xs text-zinc-400 transition-colors hover:text-white"
        >
          <ArrowRight className="h-3.5 w-3.5" />
          <span>بازگشت به صفحه اصلی</span>
        </Link>
      </div>
    </div>
  );
}
