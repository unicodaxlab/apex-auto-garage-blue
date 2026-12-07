import { useMemo, useRef, type KeyboardEvent } from "react";
import { LuCheck, LuCalendarCheck, LuCircleAlert, LuShieldCheck, LuMessageSquareText, LuClock } from "react-icons/lu";
import { useForm, req, email, phone, minLen } from "./core/forms";
import { SERVICES, BIZ } from "./data";

// Day strip + time grid: structure adapted from 21st.dev "Time Slot Picker" (klyv-ui) — two keyboard-navigable radio groups.
const TIMES = ["08:30", "09:30", "10:30", "11:30", "13:00", "14:00", "15:00", "16:00"];
const iso = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
function buildDays() {
  const out: { date: string; d: Date; sat: boolean }[] = []; const d = new Date(); d.setDate(d.getDate() + 1);
  while (out.length < 10) { if (d.getDay() !== 0) out.push({ date: iso(d), d: new Date(d), sat: d.getDay() === 6 }); d.setDate(d.getDate() + 1); }
  return out;
}
// Demo availability: a fixed pattern so some slots show as taken.
const taken = (date: string, t: string, sat: boolean) => (sat && t >= "13:00") || (Number(date.slice(-2)) * 7 + TIMES.indexOf(t) * 3) % 5 === 0;

function Slots({ day, time, onDay, onTime, bad }: { day: string; time: string; onDay: (d: string) => void; onTime: (t: string) => void; bad: { day?: string; time?: string } }) {
  const days = useMemo(buildDays, []); const dRefs = useRef<(HTMLButtonElement | null)[]>([]); const tRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const di = Math.max(0, days.findIndex((x) => x.date === day)); const cur = days.find((x) => x.date === day);
  const rove = (e: KeyboardEvent, i: number, n: number, ok: (j: number) => boolean, act: (j: number) => void) => {
    const dlt = ({ ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 } as Record<string, number>)[e.key]; if (dlt === undefined) return; e.preventDefault();
    for (let o = 1; o <= n; o++) { const j = (((i + dlt * o) % n) + n) % n; if (ok(j)) return act(j); }
  };
  return <div className="space-y-4">
    <div role="radiogroup" aria-label="Preferred date" className="flex gap-2 overflow-x-auto no-bar pb-1">
      {days.map((x, i) => { const sel = x.date === day; const free = TIMES.filter((t) => !taken(x.date, t, x.sat)).length; return <button key={x.date} ref={(n) => { dRefs.current[i] = n; }} type="button" role="radio" aria-checked={sel} tabIndex={(day ? sel : i === 0) ? 0 : -1}
        aria-label={`${x.d.toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" })}, ${free} times free`}
        onClick={() => onDay(x.date)} onKeyDown={(e) => rove(e, i, days.length, () => true, (j) => { onDay(days[j].date); dRefs.current[j]?.focus(); })}
        className={`shrink-0 w-[68px] py-2.5 border text-center transition ${sel ? "bg-red border-red text-white" : bad.day ? "border-[#FF8A80]" : "border-line bg-coal hover:border-mist"}`}>
        <span className="lab !text-[10px] block opacity-80">{x.d.toLocaleDateString("en-GB", { weekday: "short" })}</span>
        <span className="font-display text-[22px] block leading-tight">{x.d.getDate()}</span>
        <span className="text-[10px] uppercase tracking-widest opacity-70">{x.d.toLocaleDateString("en-GB", { month: "short" })}</span>
      </button>; })}
    </div>
    {bad.day && <p className="text-[12.5px] text-[#FF7A70] flex items-center gap-1.5" role="alert"><LuCircleAlert size={13} />{bad.day}</p>}
    <div>
      <p className="text-[13px] text-mist mb-2">{cur ? cur.d.toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" }) : "Choose a date to see times"}</p>
      <div role="radiogroup" aria-label="Preferred time" className="grid grid-cols-4 gap-2">
        {TIMES.map((t, i) => { const off = !cur || taken(cur.date, t, cur.sat); const sel = time === t && !!cur; return <button key={t} ref={(n) => { tRefs.current[i] = n; }} type="button" role="radio" aria-checked={sel} disabled={off} tabIndex={sel || (!time && !off && i === TIMES.findIndex((x) => cur && !taken(cur.date, x, cur.sat))) ? 0 : -1}
          onClick={() => onTime(t)} onKeyDown={(e) => rove(e, i, TIMES.length, (j) => !!cur && !taken(cur.date, TIMES[j], cur.sat), (j) => { onTime(TIMES[j]); tRefs.current[j]?.focus(); })}
          className={`h-11 border font-mono text-[14px] transition ${sel ? "bg-white text-black border-white font-semibold" : bad.time && !off ? "border-[#FF8A80]" : "border-line bg-coal hover:border-mist"} disabled:opacity-30 disabled:line-through disabled:cursor-not-allowed`}>{t}{off && cur && <span className="sr-only">, unavailable</span>}</button>; })}
      </div>
      {bad.time && <p className="mt-2 text-[12.5px] text-[#FF7A70] flex items-center gap-1.5" role="alert"><LuCircleAlert size={13} />{bad.time}</p>}
      <p className="mt-2 text-[11.5px] text-mist">Crossed-out times are shown as taken (demo availability). Times are UK local time.</p>
    </div>
  </div>;
}

const Err = ({ m }: { m?: string }) => m ? <p className="mt-1.5 text-[12.5px] text-[#FF7A70] flex items-center gap-1.5" role="alert"><LuCircleAlert size={13} />{m}</p> : null;
const regRule = (v: string) => (/^[A-Z0-9 ]{2,8}$/i.test(v.trim()) ? null : "Enter a valid registration, e.g. AB12 CDE");

export function BookingForm({ service = "" }: { service?: string }) {
  const f = useForm({ service, name: "", email: "", phone: "", car: "", reg: "", day: "", time: "", msg: "", consent: "" }, {
    service: [req("Please choose a service")], name: [req("Please enter your name")], email: [req("Please enter your email"), email], phone: [req("Please enter a phone number"), phone],
    car: [req("Please enter the make and model")], reg: [req("Please enter the registration"), regRule], day: [req("Please choose a date")], time: [req("Please choose a time")],
    msg: [req("Tell us briefly what the car needs"), minLen(10, "Please add a little more detail (10+ characters)")], consent: [req("Please tick to confirm")] });
  const s = SERVICES.find((x) => x.id === f.v.service);
  if (f.state === "done") {
    const when = new Date(f.v.day).toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" });
    return <div className="min-w-0 bg-coal border border-line p-7 md:p-10 animate-rise" role="status">
      <span className="h-14 w-14 grid place-items-center bg-red text-white"><LuCalendarCheck size={26} /></span>
      <h3 className="disp text-[34px] md:text-[44px] mt-6">Request received</h3>
      <p className="mt-3 text-white/80">Thanks, {f.v.name.split(" ")[0]}. Here's the request as entered in this demonstration:</p>
      <dl className="mt-6 grid sm:grid-cols-2 gap-px bg-line border border-line">{[["Service", s?.title], ["Vehicle", `${f.v.car} · ${f.v.reg.toUpperCase()}`], ["Preferred date", when], ["Preferred time", f.v.time], ["Phone", f.v.phone], ["Email", f.v.email]].map(([k, v]) => <div key={k} className="bg-black p-4"><dt className="lab !text-[10px] text-mist">{k}</dt><dd className="mt-1 font-semibold">{v}</dd></div>)}</dl>
      <p className="mt-6 text-[13.5px] text-mist border-l-2 border-red pl-4"><b className="text-white">This is a demonstration interface.</b> No appointment has been booked, no notification or email was sent and nothing was stored. In a live build, the garage would contact you to confirm the time.</p>
      <button onClick={f.reset} className="btn btn-ghost mt-8">Make another request</button>
    </div>;
  }
  return <form onSubmit={f.submit} noValidate className="min-w-0 bg-coal border border-line p-5 md:p-8 space-y-7">
    <fieldset><legend className="lab text-white mb-3"><span className="text-red mr-2">01</span>Service</legend>
      <select value={f.v.service} onChange={f.set("service")} aria-label="Service" aria-invalid={!!f.err.service} className={`field ${f.err.service ? "bad" : ""}`}><option value="">Select a service…</option>{SERVICES.map((x) => <option key={x.id} value={x.id}>{x.title}</option>)}</select><Err m={f.err.service} />
      {s && <p className="mt-2 text-[12.5px] text-mist flex items-center gap-2"><LuClock size={13} />{s.time}</p>}</fieldset>
    <fieldset><legend className="lab text-white mb-3"><span className="text-red mr-2">02</span>Your details</legend>
      <div className="grid sm:grid-cols-2 gap-4">
        <label className="sm:col-span-2"><span className="text-[13px] text-mist">Full name *</span><input value={f.v.name} onChange={f.set("name")} autoComplete="name" className={`field mt-1 ${f.err.name ? "bad" : ""}`} aria-invalid={!!f.err.name} /><Err m={f.err.name} /></label>
        <label><span className="text-[13px] text-mist">Email *</span><input type="email" value={f.v.email} onChange={f.set("email")} autoComplete="email" className={`field mt-1 ${f.err.email ? "bad" : ""}`} aria-invalid={!!f.err.email} /><Err m={f.err.email} /></label>
        <label><span className="text-[13px] text-mist">Phone *</span><input type="tel" value={f.v.phone} onChange={f.set("phone")} autoComplete="tel" placeholder="07700 900123" className={`field mt-1 ${f.err.phone ? "bad" : ""}`} aria-invalid={!!f.err.phone} /><Err m={f.err.phone} /></label>
      </div></fieldset>
    <fieldset><legend className="lab text-white mb-3"><span className="text-red mr-2">03</span>Your vehicle</legend>
      <div className="grid sm:grid-cols-[1.4fr_1fr] gap-4">
        <label><span className="text-[13px] text-mist">Make &amp; model *</span><input value={f.v.car} onChange={f.set("car")} placeholder="e.g. Ford Focus 1.0" className={`field mt-1 ${f.err.car ? "bad" : ""}`} aria-invalid={!!f.err.car} /><Err m={f.err.car} /></label>
        <label><span className="text-[13px] text-mist">Registration *</span><input value={f.v.reg} onChange={(e) => f.put("reg", e.target.value.toUpperCase())} placeholder="AB12 CDE" maxLength={8} className={`field mt-1 font-display tracking-[.12em] !bg-[#F2C230] !text-black !border-[#F2C230] text-center text-[20px] ${f.err.reg ? "!border-[#FF8A80]" : ""}`} aria-invalid={!!f.err.reg} /><Err m={f.err.reg} /></label>
      </div></fieldset>
    <fieldset><legend className="lab text-white mb-3"><span className="text-red mr-2">04</span>Preferred date &amp; time</legend>
      <Slots day={f.v.day} time={f.v.time} onDay={(d) => { f.put("day", d); f.put("time", ""); }} onTime={(t) => f.put("time", t)} bad={{ day: f.err.day, time: f.err.time }} /></fieldset>
    <fieldset><legend className="lab text-white mb-3"><span className="text-red mr-2">05</span>The problem or request</legend>
      <textarea value={f.v.msg} onChange={f.set("msg")} rows={4} aria-label="Describe the problem or request" placeholder="e.g. Grinding noise from the front left when braking, started last week." className={`field ${f.err.msg ? "bad" : ""}`} aria-invalid={!!f.err.msg} /><Err m={f.err.msg} /></fieldset>
    <label className="flex items-start gap-3 text-[13.5px] text-white/80 cursor-pointer"><input type="checkbox" checked={!!f.v.consent} onChange={(e) => f.put("consent", e.target.checked ? "y" : "")} className="mt-1 h-4 w-4 accent-[#2D7FF0]" />I understand this is a request. The garage will contact me to confirm the time and any costs before work starts.</label><Err m={f.err.consent} />
    {Object.values(f.err).some(Boolean) && <p className="text-[13px] text-[#FF7A70] border border-[#FF8A80]/40 bg-[#FF8A80]/5 p-3" role="alert">Please check the highlighted fields.</p>}
    <button className="btn btn-red w-full !h-14 !text-[14px]" disabled={f.state === "sending"}>{f.state === "sending" ? "Sending request…" : "Request appointment"}</button>
    <p className="text-[11.5px] text-mist text-center">Demonstration form: nothing is sent or stored.</p>
  </form>;
}

// Split layout adapted from 21st.dev "Appointment Booking Split" (olewandowski1): reassurance points beside the form.
export function BookingSplit({ service = "" }: { service?: string }) {
  return <div className="grid lg:grid-cols-[.85fr_1.15fr] gap-10 lg:gap-14 items-start">
    <div className="lg:sticky lg:top-28 min-w-0">
      <p className="text-white/75 text-[16.5px] leading-relaxed">Tell us what the car needs and when suits you. We'll call back to confirm the slot and talk you through the likely cost.</p>
      <dl className="mt-8 space-y-3">{[[LuShieldCheck, "Nothing without your OK", "We explain what we find and agree any extra work before we do it."], [LuMessageSquareText, "Plain-English updates", "A call or message when we've inspected the car, and a written summary at the end."], [LuCheck, "Quality parts", "Reliable replacement parts, explained on your invoice."]].map(([I, t, d]) => { const Ic = I as typeof LuCheck; return <div key={t as string} className="flex gap-4 bg-coal border border-line p-5"><Ic size={20} className="text-red shrink-0 mt-0.5" /><div><dt className="font-bold">{t as string}</dt><dd className="text-[14px] text-mist mt-1">{d as string}</dd></div></div>; })}</dl>
      <div className="mt-8 border-t border-line pt-6"><p className="lab text-mist">Prefer to call?</p><a href={BIZ.phoneHref} className="font-display text-[30px] block mt-2 hover:text-red transition">{BIZ.phone}</a><p className="text-[12px] text-mist mt-1">Placeholder number (Ofcom drama range)</p></div>
    </div>
    <BookingForm service={service} />
  </div>;
}
