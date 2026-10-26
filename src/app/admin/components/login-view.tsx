"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Eye, EyeOff, Loader2, Lock, ShieldCheck } from "lucide-react";
import { BrandLogo } from "@/components/carmaxx/logo";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

/**
 * Login gate for the admin app — mobile-first, big touch targets.
 */
export function LoginView({ onSuccess }: { onSuccess: (token: string) => void }) {
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (loading) return;
    setError(null);
    if (password.length === 0) {
      setError("Enter the admin password");
      return;
    }
    setLoading(true);
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      const data = (await res.json().catch(() => null)) as
        | { ok?: boolean; token?: string; error?: string }
        | null;
      if (!res.ok || !data?.token) {
        setError(data?.error || "Login failed. Try again.");
        setLoading(false);
        return;
      }
      onSuccess(data.token);
    } catch {
      setError("Network error — check your connection.");
      setLoading(false);
    }
  }

  return (
    <div className="relative flex min-h-dvh flex-col items-center justify-center overflow-hidden bg-background px-6">
      {/* ambient brand glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-24 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-[#2E7DFF]/15 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-24 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-[#FF3131]/10 blur-3xl"
      />

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
        className="relative z-10 w-full max-w-sm"
      >
        <div className="mb-8 flex flex-col items-center gap-3 text-center">
          <BrandLogo priority className="h-12 w-auto" />
          <div className="flex items-center gap-2 rounded-full border border-border bg-card px-4 py-1.5">
            <Lock className="h-3.5 w-3.5 text-muted-foreground" aria-hidden />
            <span className="text-[13px] font-semibold tracking-wide text-muted-foreground">
              ADMIN
            </span>
          </div>
          <p className="text-sm text-muted-foreground">
            Owner access — bookings, WhatsApp & alarms
          </p>
        </div>

        <form
          onSubmit={submit}
          className="rounded-2xl border border-border bg-card p-5 shadow-xl"
          noValidate
        >
          <label htmlFor="admin-password" className="mb-2 block text-[13px] font-medium text-foreground">
            Admin password
          </label>
          <div className="relative">
            <Input
              id="admin-password"
              type={show ? "text" : "password"}
              inputMode={show ? "text" : "numeric"}
              autoComplete="current-password"
              autoCapitalize="none"
              spellCheck={false}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••••••"
              className="h-12 border-border bg-background pr-12 text-[15px]"
              aria-invalid={!!error}
              aria-describedby={error ? "admin-password-error" : undefined}
              autoFocus
            />
            <button
              type="button"
              onClick={() => setShow((v) => !v)}
              aria-label={show ? "Hide password" : "Show password"}
              className="absolute right-2 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:text-foreground active:bg-muted"
            >
              {show ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
            </button>
          </div>

          {error && (
            <p id="admin-password-error" role="alert" className="mt-2 text-[13px] font-medium text-[#FF6B6B]">
              {error}
            </p>
          )}

          <Button
            type="submit"
            disabled={loading}
            className="mt-5 h-12 w-full text-[15px] font-semibold"
            aria-label="Log in to CarMaxx admin"
          >
            {loading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> Checking…
              </>
            ) : (
              "Log in"
            )}
          </Button>

          <p className="mt-4 flex items-start gap-2 text-xs leading-relaxed text-muted-foreground">
            <ShieldCheck className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-400" aria-hidden />
            You stay signed in for 1 year on this device — no need to log in again.
          </p>
        </form>
      </motion.div>
    </div>
  );
}
