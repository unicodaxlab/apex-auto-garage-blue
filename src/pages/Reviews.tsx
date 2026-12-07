import { useEffect, useRef, useState } from "react";
import { LuStar, LuChevronLeft, LuChevronRight, LuQuote, LuCar, LuInfo, LuPause, LuPlay } from "react-icons/lu";
import { Link } from "../core/router";
import { REVIEWS } from "../data";
import { Wrap, Reveal, Kicker, PageHero, CtaBand } from "../ui";

const Stars = ({ n }: { n: number }) => <span className="flex gap-1" aria-label={`${n} out of 5 stars (sample)`}>{[1, 2, 3, 4, 5].map((i) => <LuStar key={i} size={17} className={i <= n ? "text-red fill-red" : "text-steel"} />)}</span>;

export function Reviews() {
  const [i, setI] = useState(0); const [play, setPlay] = useState(true); const n = REVIEWS.length; const tx = useRef(0);
  useEffect(() => { if (!play) return; const t = setInterval(() => setI((x) => (x + 1) % n), 6000); return () => clearInterval(t); }, [play, n]);
  const go = (d: number) => { setPlay(false); setI((x) => (x + d + n) % n); };
  return <div aria-roledescription="carousel" aria-label="Sample customer reviews">
    <div className="relative overflow-hidden" onTouchStart={(e) => (tx.current = e.touches[0].clientX)} onTouchEnd={(e) => { const d = e.changedTouches[0].clientX - tx.current; if (Math.abs(d) > 45) go(d < 0 ? 1 : -1); }}>
      <div className="flex transition-transform duration-700 ease-[cubic-bezier(.2,.8,.2,1)]" style={{ transform: `translateX(-${i * 100}%)` }}>
        {REVIEWS.map((r, j) => <figure key={j} className="w-full shrink-0 grid md:grid-cols-[auto_1fr] gap-8 md:gap-14 bg-coal border border-line p-8 md:p-14 cut" aria-roledescription="slide" aria-label={`${j + 1} of ${n}`} aria-hidden={i !== j}>
          <div className="flex md:flex-col items-center md:items-start gap-5"><span className="h-20 w-20 grid place-items-center bg-red text-white font-display text-[28px]">{r.n.split(" ").map((w) => w[0]).join("")}</span><div><p className="font-bold text-[17px]">{r.n}</p><p className="text-mist text-[13.5px] flex items-center gap-2 mt-1"><LuCar size={14} />{r.car}</p></div></div>
          <div><div className="flex items-center justify-between"><Stars n={r.r} /><LuQuote size={36} className="text-red/40" /></div><blockquote className="mt-6 text-[20px] md:text-[28px] leading-snug font-semibold">“{r.t}”</blockquote><figcaption className="mt-6 lab !text-[10px] text-mist flex items-center gap-2"><LuInfo size={12} />Sample review · demonstration content</figcaption></div>
        </figure>)}
      </div>
    </div>
    <div className="mt-6 flex items-center justify-between gap-4">
      <div className="flex gap-2">{REVIEWS.map((_, j) => <button key={j} onClick={() => { setPlay(false); setI(j); }} aria-label={`Show review ${j + 1}`} aria-current={i === j} className={`h-1.5 transition-all ${i === j ? "w-12 bg-red" : "w-6 bg-steel hover:bg-mist"}`} />)}</div>
      <div className="flex gap-2"><button onClick={() => setPlay(!play)} aria-label={play ? "Pause carousel" : "Play carousel"} className="h-12 w-12 grid place-items-center border border-line hover:border-red">{play ? <LuPause size={16} /> : <LuPlay size={16} />}</button><button onClick={() => go(-1)} aria-label="Previous review" className="h-12 w-12 grid place-items-center border border-line hover:bg-red hover:border-red"><LuChevronLeft /></button><button onClick={() => go(1)} aria-label="Next review" className="h-12 w-12 grid place-items-center border border-line hover:bg-red hover:border-red"><LuChevronRight /></button></div>
    </div>
  </div>;
}

export default function ReviewsPage() {
  return <>
    <PageHero kicker="Customer reviews" k="a-mechanic-face" title={<>What drivers <span className="text-red">say.</span></>} sub="The reviews on this page are sample demonstration content, written to show the layout. They are not genuine customer testimonials." />
    <section className="py-20"><Wrap><Reviews /></Wrap></section>
    <section className="py-20 bg-coal"><Wrap><Kicker>All sample reviews</Kicker>
      <div className="mt-10 grid md:grid-cols-2 lg:grid-cols-3 gap-4">{REVIEWS.map((r, i) => <Reveal key={r.n} delay={(i % 3) * 80}><figure className="h-full bg-black border border-line p-7 flex flex-col"><Stars n={r.r} /><blockquote className="mt-5 text-white/85 leading-relaxed flex-1">“{r.t}”</blockquote><figcaption className="mt-6 pt-5 border-t border-line flex justify-between items-center"><span className="font-bold">{r.n}</span><span className="text-[13px] text-mist">{r.car}</span></figcaption></figure></Reveal>)}</div>
      <p className="mt-8 text-[13px] text-mist max-w-[640px]">When the garage goes live, replace these with real reviews (with each customer's permission) or embed a verified review platform. INTEGRATION: see <code className="text-white">REVIEWS</code> in <code className="text-white">src/data.ts</code>.</p>
      <Link to="/contact" className="btn btn-red mt-8">Tell us about your visit</Link></Wrap></section>
    <CtaBand />
  </>;
}
