import { useEffect, useState } from "react";
import { LuArrowRight, LuUserCog, LuGauge, LuPackageCheck, LuHeartHandshake, LuEye, LuCalendarCheck, LuWrench, LuScanLine, LuBadgeCheck, LuStar, LuPlus, LuMinus } from "react-icons/lu";
import { Link } from "../core/router";
import { SERVICES, FAQ, GALLERY } from "../data";
import { Wrap, Reveal, Kicker, ServiceCard, img, CtaBand, Lightbox } from "../ui";
import { Reviews } from "./Reviews";

export const WHY: [typeof LuUserCog, string, string][] = [
  [LuUserCog, "Skilled Technicians", "Experienced professionals who understand modern vehicles."],
  [LuScanLine, "Modern Diagnostics", "Advanced diagnostic equipment for accurate fault detection."],
  [LuEye, "Transparent Service", "Clear explanations before additional repairs."],
  [LuPackageCheck, "Quality Parts", "Reliable replacement components."],
  [LuHeartHandshake, "Customer Satisfaction", "Friendly and professional customer care."],
  [LuCalendarCheck, "Convenient Booking", "Easy appointment requests."],
];

function Hero() {
  return <section className="relative bg-paper text-black">
    <div className="grid lg:grid-cols-[1.05fr_1fr] min-h-[calc(100svh-112px)]">
      <div className="relative bg-black text-paper flex items-center overflow-hidden order-2 lg:order-1">
        <div className="absolute inset-0 grid-bg opacity-60" />
        <div className="relative w-full px-5 md:px-10 lg:pl-[max(2.5rem,calc((100vw-1360px)/2+2.5rem))] lg:pr-14 py-16 lg:py-20">
          <Kicker className="animate-fade">Independent servicing &amp; repairs</Kicker>
          <h1 className="disp text-[50px] sm:text-[70px] xl:text-[88px] mt-6"><span className="block animate-rise">Your car.</span><span className="block animate-rise text-red" style={{ animationDelay: ".12s" }}>Our expertise.</span></h1>
          <p className="mt-6 max-w-[500px] text-[17px] md:text-[18px] text-white/80 leading-relaxed animate-rise" style={{ animationDelay: ".24s" }}>Professional vehicle servicing, diagnostics and repairs. Keeping you safe, confident and moving.</p>
          <div className="mt-9 flex flex-col sm:flex-row gap-3 animate-rise" style={{ animationDelay: ".36s" }}><Link to="/book" className="btn btn-red">Book an appointment <LuArrowRight /></Link><Link to="/services" className="btn btn-ghost">Explore our services</Link></div>
          <div className="mt-10 pt-8 border-t border-line grid grid-cols-2 gap-6 max-w-[520px] animate-rise" style={{ animationDelay: ".45s" }}>
            <div><p className="lab text-mist">Opening hours</p><p className="mt-2 text-[14px]">Mon–Fri 08:00–18:00<br />Sat 08:30–13:00</p></div>
            <div><p className="lab text-mist">Call the workshop</p><a href="tel:+441632960000" className="mt-2 block font-display font-bold text-[24px] hover:text-red transition">01632 960 000</a></div>
          </div>
        </div>
      </div>
      <div className="relative min-h-[48vh] order-1 lg:order-2 overflow-hidden"><img src={img("h-workshop")} alt="A bright, modern workshop with cars on lifts" className="absolute inset-0 h-full w-full object-cover kb" /><div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
        <div className="absolute left-5 bottom-5 lg:left-8 lg:bottom-8 bg-white text-black rounded-md shadow-xl px-5 py-4 flex items-center gap-4 animate-rise" style={{ animationDelay: ".6s" }}><span className="h-11 w-11 rounded-full bg-red text-white grid place-items-center"><LuCalendarCheck size={20} /></span><span><span className="block font-bold">Book online in five steps</span><span className="text-[13px] text-black/60">We call to confirm the time</span></span></div></div>
    </div>
    <div className="relative z-10 -mt-px bg-white border-b border-black/10">
      <Wrap className="grid grid-cols-2 lg:grid-cols-4">{[[LuUserCog, "Experienced Technicians", "Trained on modern vehicles"], [LuGauge, "Modern Diagnostic Equipment", "Accurate fault finding"], [LuPackageCheck, "Quality Parts", "Reliable components"], [LuHeartHandshake, "Customer-Focused Service", "Clear, friendly updates"]].map(([I, t, d], i) => { const Ic = I as typeof LuGauge; return <div key={t as string} className={`flex items-center gap-4 py-7 ${i ? "lg:border-l lg:border-black/10 lg:pl-8" : ""} ${i % 2 ? "pl-4" : "pr-4"}`}><span className="h-12 w-12 shrink-0 rounded-full bg-paper grid place-items-center text-red"><Ic size={22} /></span><span><span className="block font-bold text-[14.5px] leading-tight">{t as string}</span><span className="hidden md:block text-[13px] text-black/55 mt-1">{d as string}</span></span></div>; })}</Wrap>
    </div>
  </section>;
}

// Signature moment: tap a dashboard warning light to see what it may mean and which service to book.
const LIGHTS = [
  { id: "engine", n: "Engine warning", c: "#F2A900", svc: "diagnostics", d: "Often an emissions, sensor or ignition fault. If it flashes, reduce speed and get it checked as soon as possible.", path: "M6 12h3l2-3h6l2 2h2v6h-2l-2 2h-6l-2-3H6z M3 13v4 M21 13v4" },
  { id: "brake", n: "Brake system", c: "#2D7FF0", svc: "brakes", d: "Could be low brake fluid, worn pads or a handbrake left on. Don't ignore it: brakes are safety-critical.", path: "M12 7v6 M12 16v.5 M12 3a9 9 0 1 0 .01 0 M4.5 5.5a10 10 0 0 0 0 13 M19.5 5.5a10 10 0 0 1 0 13" },
  { id: "battery", n: "Battery / charging", c: "#2D7FF0", svc: "electrical", d: "Usually a charging system issue: alternator, belt or battery. The car may stop when the battery runs flat.", path: "M4 8h16v10H4z M7 8V6h3v2 M14 8V6h3v2 M7 13h3 M14 13h3 M15.5 11.5v3" },
  { id: "abs", n: "ABS warning", c: "#F2A900", svc: "brakes", d: "Normal brakes still work, but anti-lock may not. Often a wheel speed sensor. Book a diagnostic check.", path: "M12 3a9 9 0 1 0 .01 0 M7 15l1.5-6 1.5 6 M7.5 13h2 M11.5 9v6h1.5a1.5 1.5 0 0 0 0-3h-1.5 1.2a1.4 1.4 0 0 0 0-3h-1.2 M17.5 9.5a1.5 1.5 0 0 0-2.5 1c0 2 3 1 3 3a1.5 1.5 0 0 1-2.8.8" },
  { id: "tyre", n: "Tyre pressure", c: "#F2A900", svc: "tyres", d: "One or more tyres may be low, or there may be a puncture. Check pressures and look for damage.", path: "M6 9c-2 3-2 6 0 9h12c2-3 2-6 0-9 M5 19h14 M12 9v4 M12 15.5v.5" },
  { id: "temp", n: "Coolant temperature", c: "#2D7FF0", svc: "mechanical", d: "The engine may be overheating. Stop safely and let it cool. Common causes are leaks or a failed thermostat or fan.", path: "M12 3v11 M9 5h3 M9 8h3 M9 11h3 M12 14a3 3 0 1 0 .01 0 M4 19c2-1.5 4 1.5 6 0s4 1.5 6 0 4 1.5 4 0" },
];

function Dashboard() {
  const [sel, setSel] = useState(LIGHTS[0].id); const L = LIGHTS.find((x) => x.id === sel)!; const s = SERVICES.find((x) => x.id === L.svc)!;
  return <section className="relative py-24 md:py-32 bg-coal grid-bg overflow-hidden">
    <Wrap className="grid lg:grid-cols-[1fr_1.1fr] gap-12 items-center">
      <Reveal><Kicker>Warning light on?</Kicker><h2 className="disp text-[42px] md:text-[68px] mt-5">Tap the light<br />on your <span className="text-red">dashboard.</span></h2><p className="mt-5 text-mist text-[16px] max-w-[460px] leading-relaxed">See what it commonly means and which service to book. It's a guide, not a diagnosis: our technicians confirm the real cause on the car.</p></Reveal>
      <Reveal delay={120}>
        <div className="relative bg-black border border-line p-6 md:p-8 cut">
          <div className="flex items-center justify-between"><p className="lab text-mist">Instrument cluster</p><span className="lab text-red flex items-center gap-2"><span className="h-2 w-2 rounded-full bg-red blink" />Live</span></div>
          <div className="mt-6 grid grid-cols-[1fr_auto_1fr] items-center gap-4">
            <Gauge label="RPM ×1000" />
            <div className="grid grid-cols-3 gap-2" role="radiogroup" aria-label="Warning lights">
              {LIGHTS.map((x) => { const on = x.id === sel; return <button key={x.id} role="radio" aria-checked={on} aria-label={x.n} onClick={() => setSel(x.id)} className={`h-14 w-14 md:h-16 md:w-16 grid place-items-center border transition ${on ? "border-current bg-white/5" : "border-line hover:border-mist"}`} style={{ color: on ? x.c : "#55585e" }}>
                <svg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" style={on ? { filter: `drop-shadow(0 0 8px ${x.c})` } : undefined}><path d={x.path} /></svg></button>; })}
            </div>
            <Gauge label="km/h" flip />
          </div>
          <div key={sel} className="mt-7 border-t border-line pt-6 animate-rise">
            <p className="lab" style={{ color: L.c }}>{L.n}</p>
            <p className="mt-2 text-white/85 leading-relaxed">{L.d}</p>
            <div className="mt-5 flex flex-wrap gap-3"><Link to={`/book?service=${s.id}`} className="btn btn-red !h-11 !text-[12px]">Book {s.title}</Link><Link to={`/services/${s.id}`} className="btn btn-ghost !h-11 !text-[12px]">About this service</Link></div>
          </div>
        </div>
        <p className="mt-3 text-[11.5px] text-mist">Illustrative guide only. If a red warning appears while driving, stop safely and seek help.</p>
      </Reveal>
    </Wrap>
  </section>;
}
function Gauge({ label, flip = false }: { label: string; flip?: boolean }) {
  return <svg viewBox="0 0 200 200" className="w-full max-w-[150px] justify-self-center" aria-hidden>
    <circle cx="100" cy="100" r="88" fill="none" stroke="#2A2C30" strokeWidth="2" />
    {Array.from({ length: 21 }).map((_, i) => { const a = (-210 + i * 12) * Math.PI / 180; const r1 = i % 5 ? 76 : 68; return <line key={i} x1={100 + Math.cos(a) * r1} y1={100 + Math.sin(a) * r1} x2={100 + Math.cos(a) * 84} y2={100 + Math.sin(a) * 84} stroke={i > 16 ? "#2D7FF0" : "#6b6e74"} strokeWidth={i % 5 ? 1.5 : 3} />; })}
    <g className="sweep" style={flip ? { animationDelay: "-1.2s" } : undefined}><line x1="100" y1="100" x2="100" y2="26" stroke="#2D7FF0" strokeWidth="3" strokeLinecap="round" /></g>
    <circle cx="100" cy="100" r="7" fill="#2D7FF0" />
    <text x="100" y="150" textAnchor="middle" fill="#9A9DA3" fontSize="13" fontFamily="Space Grotesk" letterSpacing="2">{label}</text>
  </svg>;
}

function About() {
  return <section className="py-24 md:py-32 bg-paper text-black">
    <Wrap className="grid lg:grid-cols-12 gap-10 items-center">
      <div className="lg:col-span-6 relative">
        <Reveal><div className="aspect-[4/3] overflow-hidden cut"><img src={img("h-workshop")} alt="The workshop floor with cars on lifts" loading="lazy" className="h-full w-full object-cover" /></div></Reveal>
        <Reveal delay={150} className="hidden md:block absolute -bottom-10 -right-6 w-[46%]"><div className="aspect-[4/3] overflow-hidden border-8 border-paper"><img src={img("s-diagnostic")} alt="A technician running computer diagnostics" loading="lazy" className="h-full w-full object-cover" /></div></Reveal>
      </div>
      <div className="lg:col-span-5 lg:col-start-8">
        <Reveal><Kicker>About us</Kicker><h2 className="disp text-[38px] md:text-[58px] mt-5">More than a garage. <span className="text-red">Your trusted automotive partner.</span></h2>
          <p className="mt-6 text-[16.5px] leading-relaxed text-black/70">Apex Auto Garage is an independent workshop focused on four things: vehicle safety, dependable repairs, transparent communication and quality workmanship. We inspect first, explain clearly and only start work once you've agreed.</p>
          <ul className="mt-7 grid sm:grid-cols-2 gap-3">{["Safety comes first", "Honest, clear quotes", "Modern diagnostic tools", "Quality workmanship"].map((t) => <li key={t} className="flex items-center gap-3 font-bold text-[14.5px]"><LuBadgeCheck className="text-red shrink-0" size={20} />{t}</li>)}</ul>
          <Link to="/about" className="btn btn-dark mt-9">Discover our story <LuArrowRight /></Link></Reveal>
      </div>
    </Wrap>
  </section>;
}

function Why() {
  return <section className="py-24 md:py-32 bg-white text-black">
    <Wrap><div className="grid lg:grid-cols-[1fr_1.6fr] gap-10 items-end"><Reveal><Kicker>Why choose us</Kicker><h2 className="disp text-[42px] md:text-[68px] mt-5">Six reasons<br />drivers <span className="text-red">come back.</span></h2></Reveal><Reveal delay={100}><p className="text-black/60 text-[16px] max-w-[520px] lg:justify-self-end">No jargon and no surprises. Here's how we work on every car that comes through the door.</p></Reveal></div>
      <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">{WHY.map(([I, t, d], i) => <Reveal key={t} delay={(i % 3) * 90}><div className="group p-8 h-full bg-paper rounded-md border border-black/5 hover:shadow-xl hover:-translate-y-1 transition relative overflow-hidden"><span className="absolute top-0 left-0 h-[3px] w-0 bg-red group-hover:w-full transition-all duration-500" /><div className="flex items-center justify-between"><I size={30} className="text-red" /><span className="lab text-black/40">0{i + 1}</span></div><h3 className="font-display font-bold text-[22px] mt-8">{t}</h3><p className="mt-3 text-black/60 leading-relaxed">{d}</p></div></Reveal>)}</div></Wrap>
  </section>;
}

function GalleryStrip() {
  const [lb, setLb] = useState<number | null>(null); const g = GALLERY.slice(0, 5);
  return <section className="py-24 md:py-32 bg-coal">
    <Wrap className="flex flex-col md:flex-row md:items-end justify-between gap-6"><Reveal><Kicker>Our workshop</Kicker><h2 className="disp text-[42px] md:text-[68px] mt-5">Inside the <span className="text-red">bays.</span></h2></Reveal><Link to="/workshop" className="btn btn-ghost">View the full gallery</Link></Wrap>
    <Wrap className="mt-12 grid grid-cols-2 md:grid-cols-4 md:grid-rows-2 gap-3 md:h-[620px]">
      {g.map((x, i) => <button key={x.k} onClick={() => setLb(i)} aria-label={`Open photo: ${x.t}`} className={`group relative overflow-hidden ${i === 0 ? "col-span-2 row-span-2 aspect-[4/3] md:aspect-auto" : "aspect-square md:aspect-auto"}`}>
        <img src={img(x.k)} alt={x.t} loading="lazy" className="absolute inset-0 h-full w-full object-cover group-hover:scale-105 transition duration-700" /><div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition" />
        <span className="absolute left-3 bottom-3 lab !text-[10px] bg-black/70 px-2.5 py-1.5">{x.t}</span></button>)}
    </Wrap>
    {lb !== null && <Lightbox items={g} start={lb} onClose={() => setLb(null)} />}
  </section>;
}

export function Faq({ light = false }: { light?: boolean }) {
  const [o, setO] = useState(0);
  return <ul className={`border-t ${light ? "border-black/15" : "border-line"}`}>{FAQ.map(([q, a], i) => <li key={q} className={`border-b ${light ? "border-black/15" : "border-line"}`}>
    <button onClick={() => setO(o === i ? -1 : i)} aria-expanded={o === i} aria-controls={`faq-${i}`} className="w-full flex items-center justify-between gap-6 py-5 text-left group"><span className="flex gap-4 items-baseline"><span className="lab text-red">{String(i + 1).padStart(2, "0")}</span><span className="font-bold text-[16.5px] md:text-[18px] group-hover:text-red transition">{q}</span></span><span className={`h-9 w-9 shrink-0 grid place-items-center border transition ${o === i ? "bg-red border-red text-white" : light ? "border-black/20" : "border-line"}`}>{o === i ? <LuMinus size={15} /> : <LuPlus size={15} />}</span></button>
    <div id={`faq-${i}`} className={`grid transition-all duration-500 ${o === i ? "grid-rows-[1fr] pb-6" : "grid-rows-[0fr]"}`}><p className={`overflow-hidden pl-10 leading-relaxed max-w-[760px] ${light ? "text-black/70" : "text-mist"}`}>{a}</p></div>
  </li>)}</ul>;
}

export default function Home() {
  useEffect(() => { }, []);
  return <>
    <Hero />
    <section className="py-24 md:py-32 bg-paper text-black">
      <Wrap className="flex flex-col md:flex-row md:items-end justify-between gap-6"><Reveal><Kicker>Our services</Kicker><h2 className="disp text-[42px] md:text-[68px] mt-5">Everything your<br />car <span className="text-red">needs.</span></h2></Reveal><Reveal delay={100}><Link to="/services" className="btn btn-dark">All services <LuWrench size={15} /></Link></Reveal></Wrap>
      <Wrap className="mt-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">{SERVICES.map((s, i) => <ServiceCard key={s.id} s={s} i={i} light />)}</Wrap>
    </section>
    <Dashboard />
    <About />
    <Why />
    <GalleryStrip />
    <section className="py-24 md:py-32"><Wrap className="flex items-end justify-between gap-6"><Reveal><Kicker>Customer reviews</Kicker><h2 className="disp text-[42px] md:text-[68px] mt-5">What drivers <span className="text-red">say.</span></h2></Reveal><span className="hidden md:flex items-center gap-2 text-mist text-[13px]"><LuStar className="text-red" /> Sample reviews for demonstration</span></Wrap><Wrap className="mt-12"><Reviews /></Wrap></section>
    <section className="py-24 md:py-32 bg-paper text-black"><Wrap className="grid lg:grid-cols-[1fr_1.6fr] gap-12"><Reveal><Kicker>FAQ</Kicker><h2 className="disp text-[42px] md:text-[64px] mt-5">Good <span className="text-red">questions.</span></h2><p className="mt-5 text-black/65">Can't see yours? <Link to="/contact" className="font-bold underline decoration-red decoration-2 underline-offset-4">Send us a message.</Link></p></Reveal><Faq light /></Wrap></section>
    <CtaBand />
  </>;
}
