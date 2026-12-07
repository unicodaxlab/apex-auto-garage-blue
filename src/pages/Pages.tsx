import { useState } from "react";
import { LuArrowRight, LuCheck, LuClock, LuTriangleAlert, LuListChecks, LuPhone, LuMapPin, LuMail, LuNavigation, LuCircleAlert, LuShieldCheck, LuEye, LuWrench, LuUsers } from "react-icons/lu";
import { Link, useRoute } from "../core/router";
import { useForm, req, email, optPhone, minLen } from "../core/forms";
import { SERVICES, GALLERY, BIZ, svc } from "../data";
import { Wrap, Reveal, Kicker, ServiceCard, img, CtaBand, Lightbox, PageHero, ICONS } from "../ui";
import { BookingSplit } from "../Booking";
import { WHY, Faq } from "./Home";

export function Services() {
  return <>
    <PageHero kicker="Services" k="s-engine-mechanic" title={<>Expert care, <span className="text-red">every mile.</span></>} sub="Eight core services carried out by experienced technicians with modern diagnostic equipment. Choose one to see what's included, or book straight away." />
    <div className="sticky top-[76px] z-30 bg-black/95 backdrop-blur border-b border-line"><Wrap className="flex gap-2 overflow-x-auto no-bar py-3">{SERVICES.map((s) => { const I = ICONS[s.icon]; return <a key={s.id} href={`#/services#${s.id}`} className="shrink-0 flex items-center gap-2 h-10 px-4 border border-line hover:border-red text-[13px] font-semibold transition"><I size={15} className="text-red" />{s.title}</a>; })}</Wrap></div>
    <section className="py-20"><Wrap className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">{SERVICES.map((s, i) => <ServiceCard key={s.id} s={s} i={i} />)}</Wrap></section>
    <section className="pb-24">{SERVICES.map((s, i) => { const I = ICONS[s.icon]; return <div key={s.id} id={s.id} className="scroll-mt-40 border-t border-line">
      <Wrap className={`py-16 grid lg:grid-cols-2 gap-10 items-center`}>
        <Reveal className={i % 2 ? "lg:order-2" : ""}><div className="aspect-[16/10] overflow-hidden cut"><img src={img(s.img)} alt={s.title} loading="lazy" className="h-full w-full object-cover" /></div></Reveal>
        <Reveal delay={100}><div className="flex items-center gap-4"><span className="h-12 w-12 grid place-items-center bg-red"><I size={22} /></span><span className="lab text-mist">Service 0{i + 1}</span></div>
          <h2 className="disp text-[36px] md:text-[52px] mt-5">{s.title}</h2><p className="mt-4 text-mist leading-relaxed max-w-[520px]">{s.intro}</p>
          <ul className="mt-6 grid sm:grid-cols-2 gap-2.5">{s.items.map((x) => <li key={x} className="flex items-start gap-2.5 text-[14.5px]"><LuCheck className="text-red mt-0.5 shrink-0" size={17} />{x}</li>)}</ul>
          <div className="mt-8 flex flex-wrap gap-3"><Link to={`/book?service=${s.id}`} className="btn btn-red">Book service</Link><Link to={`/services/${s.id}`} className="btn btn-ghost">Learn more</Link></div></Reveal>
      </Wrap></div>; })}</section>
    <CtaBand />
  </>;
}

export function ServiceDetail({ id }: { id: string }) {
  const s = svc(id);
  if (!s) return <Wrap className="py-40 text-center"><p className="disp text-[60px]">Service not found</p><Link to="/services" className="btn btn-red mt-8">All services</Link></Wrap>;
  const i = SERVICES.indexOf(s); const next = SERVICES[(i + 1) % SERVICES.length]; const I = ICONS[s.icon];
  return <>
    <PageHero kicker={`Service 0${i + 1} / 08`} k={s.img} title={s.title} sub={s.short}>
      <div className="mt-8 flex flex-wrap gap-3"><Link to={`/book?service=${s.id}`} className="btn btn-red">Book this service <LuArrowRight /></Link><a href={BIZ.phoneHref} className="btn btn-ghost"><LuPhone size={15} />Ask a question</a></div>
    </PageHero>
    <section className="py-20"><Wrap className="grid lg:grid-cols-[1.3fr_1fr] gap-12">
      <div>
        <nav aria-label="Breadcrumb" className="text-[13px] text-mist flex gap-2"><Link to="/" className="ul">Home</Link>/<Link to="/services" className="ul">Services</Link>/<span className="text-white">{s.title}</span></nav>
        <p className="mt-8 text-[19px] leading-relaxed text-white/85">{s.intro}</p>
        <h2 className="disp text-[30px] mt-12 flex items-center gap-3"><LuListChecks className="text-red" />What's included</h2>
        <ul className="mt-6 grid sm:grid-cols-2 gap-px bg-line border border-line">{s.items.map((x, j) => <li key={x} className={`bg-black p-5 flex gap-3 font-semibold ${j === s.items.length - 1 && j % 2 === 0 ? "sm:col-span-2" : ""}`}><LuCheck className="text-red shrink-0 mt-0.5" />{x}</li>)}</ul>
        <h2 className="disp text-[30px] mt-12 flex items-center gap-3"><LuTriangleAlert className="text-red" />Signs you may need it</h2>
        <ul className="mt-6 grid sm:grid-cols-2 gap-3">{s.signs.map((x) => <li key={x} className="border border-line p-4 text-mist flex gap-3"><span className="h-2 w-2 bg-red mt-2 shrink-0" />{x}</li>)}</ul>
        <h2 className="disp text-[30px] mt-12">How it works</h2>
        <ol className="mt-6 space-y-3">{s.process.map((x, j) => <li key={x} className="flex gap-5 items-start border-b border-line pb-4"><span className="font-display text-[28px] text-red leading-none w-10">{j + 1}</span><span className="pt-1">{x}</span></li>)}</ol>
      </div>
      <aside className="lg:sticky lg:top-28 self-start space-y-4">
        <div className="bg-coal border border-line p-7"><I size={30} className="text-red" /><p className="lab text-mist mt-6">Typical time</p><p className="mt-2 text-[18px] font-bold flex gap-2"><LuClock className="text-red mt-1 shrink-0" size={18} />{s.time}</p><p className="lab text-mist mt-6">Price</p><p className="mt-2 text-white/80 text-[15px]">Quoted after we inspect the car. We agree the price with you before starting.</p><Link to={`/book?service=${s.id}`} className="btn btn-red w-full mt-7">Book {s.title}</Link></div>
        <Link to={`/services/${next.id}`} className="group block border border-line p-6 hover:border-red transition"><p className="lab text-mist">Next service</p><p className="font-display font-bold text-[20px] mt-2 flex items-center justify-between">{next.title}<LuArrowRight className="group-hover:translate-x-1 transition" /></p></Link>
      </aside>
    </Wrap></section>
    <CtaBand />
  </>;
}

export function About() {
  return <>
    <PageHero kicker="About us" k="h-workshop" title={<>More than a garage. <span className="text-red">Your trusted automotive partner.</span></>} sub="An independent automotive workshop focused on vehicle safety, dependable repairs, transparent communication and quality workmanship." />
    <section className="py-24"><Wrap className="grid lg:grid-cols-2 gap-14 items-center">
      <Reveal><Kicker>Our story</Kicker><h2 className="disp text-[40px] md:text-[60px] mt-5">Built on one <span className="text-red">simple rule.</span></h2>
        <p className="mt-6 text-white/80 leading-relaxed text-[16.5px]">Explain everything, fix it properly, and never surprise anyone with the bill. Apex Auto Garage was set up as an independent workshop for drivers who want a straight answer about their car.</p>
        <p className="mt-4 text-mist leading-relaxed">Every car gets the same process: listen to the driver, inspect and diagnose, explain the options in plain English, then repair with quality parts and test before handover. (This story is placeholder copy for the fictional brand; replace it with the real garage's history.)</p></Reveal>
      <Reveal delay={120} className="grid grid-cols-2 gap-3"><div className="aspect-[3/4] overflow-hidden"><img src={img("g-wrench-hands")} alt="A technician working in the engine bay" loading="lazy" className="h-full w-full object-cover" /></div><div className="aspect-[3/4] overflow-hidden mt-12"><img src={img("a-mechanic-face")} alt="A mechanic inspecting the underside of a car" loading="lazy" className="h-full w-full object-cover" /></div></Reveal>
    </Wrap></section>
    <section className="py-24 bg-paper text-black"><Wrap><Kicker>Our values</Kicker><h2 className="disp text-[40px] md:text-[60px] mt-5">What we <span className="text-red">stand for.</span></h2>
      <div className="mt-12 grid md:grid-cols-2 lg:grid-cols-4 gap-4">{[[LuShieldCheck, "Safety first", "Brakes, tyres, steering and suspension are checked with safety as the priority."], [LuEye, "Transparency", "Clear explanations and written estimates before additional work."], [LuWrench, "Quality workmanship", "Careful, tidy work, tested before the car goes home."], [LuUsers, "Customer first", "Friendly updates, honest advice and work that suits your budget."]].map(([I, t, d], i) => { const Ic = I as typeof LuEye; return <Reveal key={t as string} delay={i * 80}><div className="bg-white border border-black/10 p-7 h-full hover:border-red transition"><Ic size={28} className="text-red" /><h3 className="font-display font-bold text-[20px] mt-6">{t as string}</h3><p className="mt-3 text-black/65 leading-relaxed">{d as string}</p></div></Reveal>; })}</div></Wrap></section>
    <section className="py-24"><Wrap className="grid lg:grid-cols-[1.2fr_1fr] gap-12 items-center">
      <Reveal><div className="aspect-[16/10] overflow-hidden cut"><img src={img("s-diagnostic")} alt="Diagnostic equipment connected to a car" loading="lazy" className="h-full w-full object-cover" /></div></Reveal>
      <Reveal delay={100}><Kicker>Diagnostic equipment</Kicker><h2 className="disp text-[36px] md:text-[52px] mt-5">The right tools, <span className="text-red">used properly.</span></h2><p className="mt-5 text-mist leading-relaxed">Computer diagnostics read fault codes and live data. Then we test the components themselves, because a code points to where to look, not always to what's wrong.</p><Link to="/services/diagnostics" className="btn btn-ghost mt-8">About diagnostics</Link></Reveal>
    </Wrap></section>
    <section className="py-24 bg-coal"><Wrap><Kicker>Why choose us</Kicker><div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">{WHY.map(([I, t, d], i) => <Reveal key={t} delay={(i % 3) * 80}><div className="bg-black border border-line p-7 h-full"><I size={26} className="text-red" /><h3 className="font-bold text-[18px] mt-5">{t}</h3><p className="mt-2 text-mist">{d}</p></div></Reveal>)}</div></Wrap></section>
    <CtaBand />
  </>;
}

export function Workshop() {
  const cats = ["All", ...Array.from(new Set(GALLERY.map((g) => g.c)))]; const [c, setC] = useState("All"); const [lb, setLb] = useState<number | null>(null);
  const list = GALLERY.filter((g) => c === "All" || g.c === c);
  return <>
    <PageHero kicker="Our workshop" k="g-lift-silver" title={<>Clean bays. <span className="text-red">Proper kit.</span></>} sub="Lifts, diagnostic equipment and a well-organised tool wall. Tap any photo to open the full-screen gallery." />
    <section className="py-16"><Wrap>
      <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter photos">{cats.map((x) => <button key={x} role="tab" aria-selected={c === x} onClick={() => setC(x)} className={`h-11 px-5 border text-[13px] font-semibold transition ${c === x ? "bg-red border-red" : "border-line hover:border-mist"}`}>{x} <span className="opacity-60 ml-1">{x === "All" ? GALLERY.length : GALLERY.filter((g) => g.c === x).length}</span></button>)}</div>
      <div key={c} className="mt-10 columns-1 sm:columns-2 lg:columns-3 gap-3 [&>*]:mb-3">{list.map((g, i) => <button key={g.k} onClick={() => setLb(i)} aria-label={`Open photo: ${g.t}`} className="group relative block w-full overflow-hidden break-inside-avoid animate-rise" style={{ animationDelay: `${i * 50}ms` }}>
        <img src={img(g.k)} alt={g.t} loading="lazy" className={`w-full object-cover group-hover:scale-105 transition duration-700 ${i % 3 === 1 ? "aspect-[4/5]" : "aspect-[16/11]"}`} />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent opacity-80 group-hover:opacity-100 transition" />
        <span className="absolute left-4 bottom-4 text-left"><span className="lab !text-[10px] text-red block">{g.c}</span><span className="font-bold">{g.t}</span></span></button>)}</div>
      <p className="mt-6 text-[12px] text-mist">Photography: Unsplash (free licence), used to illustrate this fictional garage. Replace with photos of your own workshop.</p>
    </Wrap></section>
    {lb !== null && <Lightbox items={list} start={lb} onClose={() => setLb(null)} />}
    <CtaBand />
  </>;
}

const Err = ({ m }: { m?: string }) => m ? <p className="mt-1.5 text-[12.5px] text-[#FF7A70] flex items-center gap-1.5" role="alert"><LuCircleAlert size={13} />{m}</p> : null;
export function Contact() {
  const f = useForm({ name: "", email: "", phone: "", topic: "General question", msg: "" }, { name: [req("Please enter your name")], email: [req("Please enter your email"), email], phone: [optPhone], msg: [req("Please write a message"), minLen(10)] });
  return <>
    <PageHero kicker="Contact" k="g-exterior-night" title={<>Talk to the <span className="text-red">workshop.</span></>} sub="Questions, estimates or directions. All contact details below are editable placeholders for this fictional garage." />
    <section className="py-20"><Wrap className="grid lg:grid-cols-[1fr_1.3fr] gap-12">
      <div className="space-y-4">
        {[[LuMapPin, "Address", BIZ.address.join(", "), "Placeholder address"], [LuPhone, "Phone", BIZ.phone, "Ofcom drama range placeholder"], [LuMail, "Email", BIZ.email, "Placeholder email"]].map(([I, t, v, n]) => { const Ic = I as typeof LuMail; return <div key={t as string} className="flex gap-5 bg-coal border border-line p-6"><span className="h-12 w-12 grid place-items-center bg-red shrink-0"><Ic size={20} /></span><div><p className="lab text-mist">{t as string}</p><p className="mt-1.5 font-bold text-[17px] break-words">{v as string}</p><p className="text-[12px] text-mist mt-1">{n as string}</p></div></div>; })}
        <div className="bg-coal border border-line p-6"><p className="lab text-mist flex items-center gap-2"><LuClock size={14} />Opening hours</p><table className="mt-3 w-full"><tbody>{BIZ.hours.map(([d, h]) => <tr key={d} className="border-t border-line"><td className="py-3">{d}</td><td className="py-3 text-right font-mono">{h}</td></tr>)}</tbody></table></div>
        <div className="grid sm:grid-cols-2 gap-3"><a href="https://www.google.com/maps" target="_blank" rel="noreferrer" className="btn btn-ghost"><LuNavigation size={15} />Get directions</a><Link to="/book" className="btn btn-red">Book appointment</Link></div>
        <p className="text-[11.5px] text-mist">Directions opens Google Maps. INTEGRATION: add the garage's real address to the link.</p>
      </div>
      <div>{f.state === "done" ? <div className="bg-coal border border-line p-8 md:p-10 animate-rise" role="status"><span className="h-14 w-14 grid place-items-center bg-red"><LuCheck size={24} /></span><h2 className="disp text-[38px] mt-6">Message ready, {f.v.name.split(" ")[0]}.</h2><p className="mt-4 text-white/80">This is a demonstration: <b>your message was not sent</b> and nothing was stored. In a live build, the garage would reply by email or phone.</p><button onClick={f.reset} className="btn btn-ghost mt-8">Write another</button></div>
        : <form onSubmit={f.submit} noValidate className="bg-coal border border-line p-6 md:p-8 grid sm:grid-cols-2 gap-5">
          <h2 className="disp text-[30px] sm:col-span-2">Send a message</h2>
          <label><span className="text-[13px] text-mist">Name *</span><input value={f.v.name} onChange={f.set("name")} autoComplete="name" className={`field mt-1 ${f.err.name ? "bad" : ""}`} /><Err m={f.err.name} /></label>
          <label><span className="text-[13px] text-mist">Email *</span><input type="email" value={f.v.email} onChange={f.set("email")} autoComplete="email" className={`field mt-1 ${f.err.email ? "bad" : ""}`} /><Err m={f.err.email} /></label>
          <label><span className="text-[13px] text-mist">Phone (optional)</span><input type="tel" value={f.v.phone} onChange={f.set("phone")} className={`field mt-1 ${f.err.phone ? "bad" : ""}`} /><Err m={f.err.phone} /></label>
          <label><span className="text-[13px] text-mist">Topic</span><select value={f.v.topic} onChange={f.set("topic")} className="field mt-1">{["General question", "Repair estimate", "Existing booking", "Something else"].map((x) => <option key={x}>{x}</option>)}</select></label>
          <label className="sm:col-span-2"><span className="text-[13px] text-mist">Message *</span><textarea rows={5} value={f.v.msg} onChange={f.set("msg")} className={`field mt-1 ${f.err.msg ? "bad" : ""}`} /><Err m={f.err.msg} /></label>
          <button className="btn btn-red sm:col-span-2" disabled={f.state === "sending"}>{f.state === "sending" ? "Sending…" : "Send message"}</button>
        </form>}</div>
    </Wrap></section>
    <section className="relative h-[52vh] min-h-[380px] overflow-hidden border-y border-line bg-coal grid-bg" aria-label="Map placeholder">
      <svg className="absolute inset-0 h-full w-full" preserveAspectRatio="none" viewBox="0 0 100 100" aria-hidden><path d="M0 70 L35 62 L52 48 L100 40" stroke="#2F3135" strokeWidth="2.4" fill="none" /><path d="M20 0 L30 100 M70 0 L58 100 M0 25 L100 30" stroke="#24262a" strokeWidth="1.2" fill="none" /><path d="M0 70 L35 62 L52 48 L100 40" stroke="#2D7FF0" strokeWidth=".4" strokeDasharray="1.5 1.5" fill="none" /></svg>
      <div className="absolute left-1/2 top-[45%] -translate-x-1/2 -translate-y-full text-center"><div className="bg-red text-white px-4 py-2 font-display text-[15px] whitespace-nowrap">APEX AUTO GARAGE</div><div className="mx-auto w-0 h-0 border-x-8 border-x-transparent border-t-[10px] border-t-red" /><span className="relative mx-auto mt-1 block h-4 w-4"><span className="absolute inset-0 rounded-full bg-red animate-ping opacity-60" /><span className="absolute inset-0 rounded-full bg-red" /></span></div>
      <p className="absolute left-5 bottom-5 bg-black/85 border border-line px-4 py-2.5 text-[12px] text-mist">Map placeholder · INTEGRATION: embed Google Maps or Mapbox here</p>
    </section>
    <section className="py-24 bg-paper text-black"><Wrap className="grid lg:grid-cols-[1fr_1.6fr] gap-12"><div><Kicker>FAQ</Kicker><h2 className="disp text-[40px] md:text-[56px] mt-5">Before you <span className="text-red">call.</span></h2></div><Faq light /></Wrap></section>
  </>;
}

export function Book() {
  const { query } = useRoute(); const pre = query.service && svc(query.service) ? query.service : "";
  return <>
    <section className="relative border-b border-line overflow-hidden"><img src={img("g-underside")} alt="" className="absolute inset-0 h-full w-full object-cover opacity-25" /><div className="absolute inset-0 bg-gradient-to-r from-black via-black/90 to-black/60" />
      <Wrap className="relative py-16 md:py-20"><Kicker>Book an appointment</Kicker><h1 className="disp text-[46px] md:text-[86px] mt-5">Request <span className="text-red">your slot.</span></h1><p className="mt-4 text-white/75 max-w-[580px]">Five quick steps. We'll contact you to confirm the time before anything is booked.</p></Wrap></section>
    <section className="py-16 md:py-20"><Wrap><BookingSplit service={pre} /></Wrap></section>
  </>;
}

export function Legal({ kind }: { kind: "privacy" | "terms" }) {
  const p = kind === "privacy";
  const body: [string, string][] = p ? [["Placeholder policy", "This is a demonstration privacy policy for a fictional business. Replace it with a policy written for the real garage before launch."], ["What this demo collects", "Nothing. Forms on this site check what you type in your browser and show a confirmation, but nothing is sent or stored."], ["In a live build", "Explain what booking and contact details are collected, why, how long they are kept, who processes them, and how customers can ask for access or deletion under UK GDPR."], ["Contact", `Questions about privacy: ${BIZ.email} (placeholder).`]]
    : [["Placeholder terms", "These are demonstration terms for a fictional business. Replace them with terms written for the real garage."], ["Appointment requests", "A request made on this website is not a confirmed booking. The garage confirms the time and the estimated cost before starting any work."], ["Estimates", "Estimates are given after inspection. Additional work is only carried out with the customer's agreement."], ["Parts", "Explain the policy on customer-supplied parts and on warranties for parts and labour."]];
  return <Wrap className="py-20 max-w-[860px]"><Kicker>Legal</Kicker><h1 className="disp text-[46px] md:text-[72px] mt-5">{p ? "Privacy policy" : "Terms & conditions"}</h1><p className="mt-3 text-mist text-[13px]">Demonstration content · last updated December 2026</p>
    <div className="mt-12 space-y-8">{body.map(([h, t]) => <section key={h} className="border-t border-line pt-6"><h2 className="font-display font-bold text-[20px]">{h}</h2><p className="mt-3 text-white/80 leading-relaxed">{t}</p></section>)}</div></Wrap>;
}
