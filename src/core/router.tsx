import { createContext, useContext, useEffect, useState, type ReactNode, type AnchorHTMLAttributes } from "react";

// Hash router: works on any static host with no server rewrites.
type Loc = { path: string; query: Record<string, string>; anchor?: string };
const Ctx = createContext<Loc>({ path: "/", query: {} });
const parse = (): Loc => {
  const raw = window.location.hash.replace(/^#/, "") || "/";
  const [pa, qs = ""] = raw.split("?");
  const [path, anchor] = pa.split("#");
  return { path: path || "/", query: Object.fromEntries(new URLSearchParams(qs)), anchor };
};
export function RouterProvider({ children }: { children: ReactNode }) {
  const [loc, setLoc] = useState(parse);
  useEffect(() => {
    const on = () => { const n = parse(); setLoc((o) => { if (o.path !== n.path && !n.anchor) window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior }); return n; }); };
    addEventListener("hashchange", on); return () => removeEventListener("hashchange", on);
  }, []);
  // Scroll to "#/page#section" anchors once the page has rendered.
  useEffect(() => { if (!loc.anchor) return; const t = setTimeout(() => document.getElementById(loc.anchor!)?.scrollIntoView({ behavior: "smooth", block: "start" }), 350); return () => clearTimeout(t); }, [loc.path, loc.anchor]);
  return <Ctx.Provider value={loc}>{children}</Ctx.Provider>;
}
export const useRoute = () => useContext(Ctx);
export const navigate = (to: string) => { window.location.hash = to; };
export const qs = (o: Record<string, string | number | undefined | null>) => { const p = new URLSearchParams(); Object.entries(o).forEach(([k, v]) => { if (v !== undefined && v !== null && v !== "" && v !== "any") p.set(k, String(v)); }); const s = p.toString(); return s ? `?${s}` : ""; };
export function Link({ to, children, ...rest }: { to: string } & AnchorHTMLAttributes<HTMLAnchorElement>) { return <a href={`#${to}`} {...rest}>{children}</a>; }
export function match(pattern: string, path: string): Record<string, string> | null {
  const a = pattern.split("/").filter(Boolean), b = path.split("/").filter(Boolean);
  if (a.length !== b.length) return null; const p: Record<string, string> = {};
  for (let i = 0; i < a.length; i++) { if (a[i].startsWith(":")) p[a[i].slice(1)] = decodeURIComponent(b[i]); else if (a[i] !== b[i]) return null; }
  return p;
}
