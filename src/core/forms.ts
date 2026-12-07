import { useState } from "react";
// Small form helper with validation. Demo only: on success nothing is sent.
// INTEGRATION: replace onValid with a call to your CRM / email API (e.g. a POST to /api/enquiry).
export type Rule = (v: string, all: Record<string, string>) => string | null;
export const req = (m = "This field is required"): Rule => (v) => (v.trim() ? null : m);
export const email: Rule = (v) => (/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) ? null : "Enter a valid email address");
export const phone: Rule = (v) => (/^[+()\d\s-]{10,}$/.test(v.trim()) ? null : "Enter a valid UK phone number");
export const optPhone: Rule = (v) => (!v.trim() ? null : phone(v, {}));
export const minLen = (n: number, m?: string): Rule => (v) => (v.trim().length >= n ? null : m || `Please write at least ${n} characters`);
export function useForm(init: Record<string, string>, rules: Record<string, Rule[]>) {
  const [v, setV] = useState(init); const [err, setErr] = useState<Record<string, string>>({});
  const [state, setState] = useState<"idle" | "sending" | "done">("idle");
  const set = (k: string) => (e: { target: { value: string } }) => { setV((o) => ({ ...o, [k]: e.target.value })); setErr((o) => ({ ...o, [k]: "" })); };
  const put = (k: string, val: string) => { setV((o) => ({ ...o, [k]: val })); setErr((o) => ({ ...o, [k]: "" })); };
  const submit = (e?: { preventDefault: () => void }) => {
    e?.preventDefault(); const x: Record<string, string> = {};
    Object.entries(rules).forEach(([k, rs]) => { for (const r of rs) { const m = r(v[k] ?? "", v); if (m) { x[k] = m; break; } } });
    setErr(x); if (Object.keys(x).length) return false;
    setState("sending"); setTimeout(() => setState("done"), 900); return true;
  };
  // Validate only some fields (for multi-step forms). Returns true when they are all valid.
  const check = (keys: string[]) => {
    const x: Record<string, string> = {};
    keys.forEach((k) => { for (const r of rules[k] || []) { const m = r(v[k] ?? "", v); if (m) { x[k] = m; break; } } });
    setErr((o) => { const n = { ...o }; keys.forEach((k) => { n[k] = x[k] || ""; }); return n; }); return !Object.keys(x).length;
  };
  const reset = () => { setV(init); setErr({}); setState("idle"); };
  return { v, err, set, put, submit, check, state, reset, fill: (o: Record<string, string>) => { setV((p) => ({ ...p, ...o })); setErr({}); } };
}
