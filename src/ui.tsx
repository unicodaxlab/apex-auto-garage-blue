import { useEffect, useRef, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { LuPhone, LuMenu, LuX, LuArrowRight, LuArrowUpRight, LuWrench, LuDisc3, LuScanLine, LuCircleDot, LuBatteryCharging, LuActivity, LuSnowflake, LuCog, LuChevronLeft, LuChevronRight, LuMapPin, LuMail, LuClock, LuInstagram, LuFacebook, LuYoutube, LuArrowUp } from "react-icons/lu";
import { Link, useRoute } from "./core/router";
import { BIZ, SERVICES, type Service } from "./data";

export const img = (k: string) => `img/${k}.jpg`;
export const Wrap = ({ className = "", children }: { className?: string; children: ReactNode }) => <div className={`mx-auto w-full max-w-[1360px] px-5 md:px-10 ${className}`}>{children}</div>;
export const ICONS: Record<string, typeof LuWrench> = { wrench: LuWrench, disc: LuDisc3, scan: LuScanLine, circle: LuCircleDot, battery: LuBatteryCharging, spring: LuActivity, snow: LuSnowflake, cog: LuCog };

export function Reveal({ children, className = "", delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const r = useRef<HTMLDivElement>(null); const [on, setOn] = useState(false);
  useEffect(() => { const el = r.current; if (!el) return; const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setOn(true); io.disconnect(); } }, { rootMargin: "0px 0px -8% 0px" }); io.observe(el); return () => io.disconnect(); }, []);
  return <div ref={r} className={`reveal ${on ? "in" : ""} ${className}`} style={{ transitionDelay: `${delay}ms` }}>{children}</div>;
}
export const Kicker = ({ children, className = "" }: { children: ReactNode; className?: string }) => <p className={`lab flex items-center gap-3 text-red ${className}`}><span className="h-[2px] w-7 bg-red" />{children}</p>;

export function Logo({ dark = false }: { dark?: boolean }) {
  return <Link to="/" aria-label="Apex Auto Garage home" className="flex items-center gap-3 shrink-0">
    <svg width="40" height="44" viewBox="0 0 40 44" aria-hidden><path d="M20 2 37 8v14c0 10-7 17-17 20C10 39 3 32 3 22V8Z" fill="#2D7FF0" /><path d="M20 6 33 10.5V22c0 8-5.5 13.5-13 16-7.5-2.5-13-8-13-16V10.5Z" fill="none" stroke={dark ? "#0B1A2E" : "#fff"} strokeOpacity=".55" /><text x="20" y="28" textAnchor="middle" fontFamily="Playfair Display, Georgia, serif" fontWeight="700" fontSize="17" fill="#fff">A</text></svg>
    <span className="leading-none"><span className="font-display font-bold text-[22px] block">Apex</span><span className={`lab !text-[9px] !tracking-[.3em] ${dark ? "text-black/60" : "text-mist"}`}>Auto Garage</span></span>
  </Link>;
}

export const NAV: [string, string][] = [["/", "Home"], ["/services", "Services"], ["/about", "About Us"], ["/workshop", "Our Workshop"], ["/reviews", "Reviews"], ["/contact", "Contact"]];

export function Header() {
  const { path } = useRoute(); const [open, setOpen] = useState(false); const [solid, setSolid] = useState(false);
  useEffect(() => { const f = () => setSolid(scrollY > 30); f(); addEventListener("scroll", f, { passive: true }); return () => removeEventListener("scroll", f); }, []);
  useEffect(() => { setOpen(false); }, [path]);
  useEffect(() => { document.documentElement.style.overflow = open ? "hidden" : ""; }, [open]);
  const on = (p: string) => p === "/" ? path === "/" : path.startsWith(p);
  return <>
    <div className="bg-red text-white text-[12px] font-semibold hidden md:block"><Wrap className="h-9 flex items-center justify-between"><span className="flex items-center gap-2"><LuClock size={13} />Mon–Fri 08:00–18:00 · Sat 08:30–13:00</span><span className="flex items-center gap-6"><span className="flex items-center gap-2"><LuMapPin size={13} />{BIZ.address[1]} (placeholder)</span><a href={`mailto:${BIZ.email}`} className="flex items-center gap-2 hover:underline"><LuMail size={13} />{BIZ.email}</a></span></Wrap></div>
    <header className={`sticky top-0 z-40 transition-all duration-500 ${solid ? "bg-black/95 backdrop-blur border-b border-line" : "bg-black/40 backdrop-blur-sm border-b border-white/5"}`}>
      <Wrap className="flex items-center justify-between h-[76px] gap-6">
        <Logo />
        <nav className="hidden xl:flex items-center gap-7 text-[14px] font-semibold">{NAV.map(([p, l]) => <Link key={p} to={p} className={`ul ${on(p) ? "on text-white" : "text-white/75 hover:text-white"}`}>{l}</Link>)}</nav>
        <div className="flex items-center gap-3">
          <a href={BIZ.phoneHref} className="hidden md:flex items-center gap-3 group" aria-label={`Call ${BIZ.phone}`}><span className="h-11 w-11 grid place-items-center border border-line group-hover:border-red group-hover:text-red transition"><LuPhone size={17} /></span><span className="hidden lg:block leading-tight"><span className="lab !text-[9.5px] text-mist block">Call the workshop</span><span className="font-mono font-semibold text-[15px]">{BIZ.phone}</span></span></a>
          <Link to="/book" className="btn btn-red !h-11 !px-4 md:!px-5 !text-[12px]">Book<span className="hidden sm:inline"> appointment</span></Link>
          <button onClick={() => setOpen(true)} className="xl:hidden h-11 w-11 grid place-items-center border border-line" aria-label="Open menu" aria-expanded={open}><LuMenu size={20} /></button>
        </div>
      </Wrap>
    </header>
    {open && createPortal(<div className="fixed inset-0 z-[60] bg-black animate-fade flex flex-col" role="dialog" aria-modal="true" aria-label="Menu">
      <div className="stripe h-1.5 opacity-80" />
      <Wrap className="flex items-center justify-between h-[76px]"><Logo /><button onClick={() => setOpen(false)} className="h-11 w-11 grid place-items-center border border-line" aria-label="Close menu"><LuX size={20} /></button></Wrap>
      <Wrap className="flex-1 overflow-y-auto py-6"><nav>{[...NAV, ["/book", "Book Appointment"] as [string, string]].map(([p, l], i) => <Link key={p} to={p} className="flex items-center justify-between border-b border-line py-4 animate-rise group" style={{ animationDelay: `${60 + i * 50}ms` }}><span className="flex items-baseline gap-4"><span className="lab text-mist">0{i + 1}</span><span className={`disp text-[34px] ${on(p) ? "text-red" : ""}`}>{l}</span></span><LuArrowRight className="group-hover:text-red" /></Link>)}</nav>
        <a href={BIZ.phoneHref} className="btn btn-red w-full mt-8"><LuPhone size={16} />Call {BIZ.phone}</a>
        <p className="mt-6 text-mist text-[13px]">{BIZ.hours.map(([d, h]) => `${d}: ${h}`).join(" · ")}</p></Wrap>
    </div>, document.body)}
  </>;
}

export function ServiceCard({ s, i = 0, light = false }: { s: Service; i?: number; light?: boolean }) {
  const I = ICONS[s.icon];
  return <Reveal delay={(i % 4) * 80} className="h-full">
    <article className={`group h-full flex flex-col border transition-colors duration-300 rounded-md overflow-hidden ${light ? "bg-white border-black/5 shadow-sm hover:shadow-xl hover:-translate-y-1 text-black" : "bg-coal border-line hover:border-red"}`}>
      <Link to={`/services/${s.id}`} className="relative block aspect-[16/10] overflow-hidden">
        <img src={img(s.img)} alt={s.title} loading="lazy" className="h-full w-full object-cover grayscale-[35%] group-hover:grayscale-0 group-hover:scale-105 transition duration-700" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
        <span className="absolute left-4 bottom-4 h-11 w-11 rounded-full grid place-items-center bg-red text-white"><I size={20} /></span>
        <span className="absolute right-4 top-4 lab text-white/80">0{i + 1}</span>
      </Link>
      <div className="p-6 flex-1 flex flex-col">
        <h3 className="font-display font-bold text-[22px] leading-tight">{s.title}</h3>
        <p className={`mt-3 text-[14.5px] leading-relaxed flex-1 ${light ? "text-black/65" : "text-mist"}`}>{s.short}</p>
        <div className="mt-6 flex items-center justify-between gap-3">
          <Link to={`/services/${s.id}`} className="lab !text-[11px] flex items-center gap-2 ul">Learn more <LuArrowUpRight size={14} /></Link>
          <Link to={`/book?service=${s.id}`} className={`btn !h-10 !px-4 !text-[11px] ${light ? "btn-dark" : "btn-red"}`}>Book service</Link>
        </div>
      </div>
    </article>
  </Reveal>;
}

export function Lightbox({ items, start, onClose }: { items: { k: string; t: string }[]; start: number; onClose: () => void }) {
  const [i, setI] = useState(start); const n = items.length; const tx = useRef(0);
  useEffect(() => { const k = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); if (e.key === "ArrowRight") setI((x) => (x + 1) % n); if (e.key === "ArrowLeft") setI((x) => (x - 1 + n) % n); }; addEventListener("keydown", k); document.documentElement.style.overflow = "hidden"; return () => { removeEventListener("keydown", k); document.documentElement.style.overflow = ""; }; }, [n, onClose]);
  return createPortal(<div className="fixed inset-0 z-[80] bg-black/97 flex flex-col animate-fade" role="dialog" aria-modal="true" aria-label="Photo viewer" onTouchStart={(e) => (tx.current = e.touches[0].clientX)} onTouchEnd={(e) => { const d = e.changedTouches[0].clientX - tx.current; if (Math.abs(d) > 50) setI((x) => (x + (d < 0 ? 1 : -1) + n) % n); }}>
    <div className="flex items-center justify-between px-5 md:px-10 h-16 shrink-0"><p className="lab">{String(i + 1).padStart(2, "0")} / {String(n).padStart(2, "0")} · <span className="text-white">{items[i].t}</span></p><button onClick={onClose} aria-label="Close" className="h-11 w-11 grid place-items-center border border-line hover:border-red"><LuX /></button></div>
    <div className="relative flex-1 min-h-0"><img key={i} src={img(items[i].k)} alt={items[i].t} className="absolute inset-0 m-auto max-h-full max-w-full object-contain animate-fade" />
      <button onClick={() => setI((i - 1 + n) % n)} aria-label="Previous photo" className="absolute left-3 md:left-8 top-1/2 -translate-y-1/2 h-14 w-14 grid place-items-center bg-black/60 border border-line hover:bg-red hover:border-red"><LuChevronLeft /></button>
      <button onClick={() => setI((i + 1) % n)} aria-label="Next photo" className="absolute right-3 md:right-8 top-1/2 -translate-y-1/2 h-14 w-14 grid place-items-center bg-black/60 border border-line hover:bg-red hover:border-red"><LuChevronRight /></button></div>
    <div className="flex gap-2 justify-center p-4 overflow-x-auto no-bar shrink-0">{items.map((x, j) => <button key={j} onClick={() => setI(j)} aria-label={x.t} className={`h-14 w-20 shrink-0 overflow-hidden ${j === i ? "ring-2 ring-red" : "opacity-45 hover:opacity-100"}`}><img src={img(x.k)} alt="" className="h-full w-full object-cover" /></button>)}</div>
  </div>, document.body);
}

export function CtaBand() {
  return <section className="relative overflow-hidden bg-red text-white">
    <div className="absolute inset-0 opacity-15 grid-bg" />
    <Wrap className="relative py-16 md:py-20 grid lg:grid-cols-[1.4fr_1fr] gap-8 items-center">
      <h2 className="disp text-[40px] md:text-[64px]">Book your car&nbsp;in.<br /><span className="text-black">We'll do the rest.</span></h2>
      <div className="flex flex-col sm:flex-row lg:justify-end gap-3"><Link to="/book" className="btn bg-black text-white hover:bg-white hover:text-black">Book an appointment <LuArrowRight /></Link><a href={BIZ.phoneHref} className="btn" style={{ boxShadow: "inset 0 0 0 1px rgba(255,255,255,.7)" }}><LuPhone size={15} />{BIZ.phone}</a></div>
    </Wrap>
  </section>;
}

export function Footer() {
  return <footer className="bg-black border-t border-line">
    <Wrap className="pt-16 pb-10 grid gap-12 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1.2fr_1.2fr]">
      <div><Logo /><p className="mt-5 text-mist text-[14px] leading-relaxed max-w-[340px]">An independent automotive workshop for servicing, diagnostics and repairs. Clear explanations, quality parts and work you can trust.</p><p className="lab mt-5 text-white">{BIZ.tagline}</p>
        <div className="mt-6 flex gap-2">{[[LuInstagram, "Instagram"], [LuFacebook, "Facebook"], [LuYoutube, "YouTube"]].map(([I, l]) => { const Ic = I as typeof LuPhone; return <a key={l as string} href="#/contact" aria-label={`${l} (placeholder link)`} className="h-11 w-11 grid place-items-center border border-line hover:border-red hover:text-red transition"><Ic size={17} /></a>; })}</div></div>
      <div><p className="lab text-mist mb-5">Navigate</p><ul className="space-y-2.5 text-[14px]">{[...NAV, ["/book", "Book Appointment"]].map(([p, l]) => <li key={p}><Link to={p} className="ul hover:text-white text-white/80">{l}</Link></li>)}</ul></div>
      <div><p className="lab text-mist mb-5">Services</p><ul className="space-y-2.5 text-[14px]">{SERVICES.map((s) => <li key={s.id}><Link to={`/services/${s.id}`} className="ul hover:text-white text-white/80">{s.title}</Link></li>)}</ul></div>
      <div><p className="lab text-mist mb-5">Visit &amp; contact</p><address className="not-italic text-[14px] text-white/80 space-y-1">{BIZ.address.map((a) => <p key={a}>{a}</p>)}<p className="text-[11px] text-mist">(Placeholder address)</p></address>
        <p className="mt-4 text-[14px]"><a href={BIZ.phoneHref} className="ul">{BIZ.phone}</a><br /><a href={`mailto:${BIZ.email}`} className="ul text-white/80">{BIZ.email}</a></p>
        <table className="mt-5 text-[13px] w-full"><tbody>{BIZ.hours.map(([d, h]) => <tr key={d} className="border-t border-line"><td className="py-2 text-mist">{d}</td><td className="py-2 text-right font-mono">{h}</td></tr>)}</tbody></table></div>
    </Wrap>
    <Wrap className="py-6 border-t border-line flex flex-col md:flex-row gap-3 justify-between text-[12px] text-mist">
      <p>© 2026 Apex Auto Garage (fictional business). Demonstration website: details, reviews and prices are placeholders.</p>
      <p className="flex flex-wrap gap-5"><Link to="/privacy" className="ul">Privacy policy</Link><Link to="/terms" className="ul">Terms &amp; conditions</Link><span>Concept by <span className="text-white">unicodax Lab</span></span></p>
    </Wrap>
  </footer>;
}

export function PageHero({ kicker, title, sub, k, children }: { kicker: string; title: ReactNode; sub?: string; k: string; children?: ReactNode }) {
  return <section className="relative -mt-[76px] pt-[76px] min-h-[62vh] flex items-end overflow-hidden">
    <img src={img(k)} alt="" className="absolute inset-0 h-full w-full object-cover kb" />
    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/70 to-black/40" />
    <div className="absolute inset-0 bg-gradient-to-r from-black/80 to-transparent" />
    <Wrap className="relative pb-14 pt-24"><Kicker className="animate-fade">{kicker}</Kicker><h1 className="disp text-[44px] md:text-[86px] mt-5 max-w-[1000px] animate-rise">{title}</h1>{sub && <p className="mt-5 max-w-[620px] text-[17px] text-white/75 animate-rise" style={{ animationDelay: ".1s" }}>{sub}</p>}{children}</Wrap>
  </section>;
}

export function BackTop() {
  const [on, setOn] = useState(false);
  useEffect(() => { const f = () => setOn(scrollY > 1000); addEventListener("scroll", f, { passive: true }); return () => removeEventListener("scroll", f); }, []);
  return <button onClick={() => scrollTo({ top: 0, behavior: "smooth" })} aria-label="Back to top" className={`fixed right-5 bottom-5 z-30 h-12 w-12 grid place-items-center bg-red text-white transition-all ${on ? "opacity-100" : "opacity-0 pointer-events-none translate-y-3"}`}><LuArrowUp /></button>;
}
