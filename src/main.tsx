import { StrictMode, useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import { RouterProvider, useRoute, match } from "./core/router";
import { svc } from "./data";
import { Header, Footer, BackTop, Wrap } from "./ui";
import Home from "./pages/Home";
import ReviewsPage from "./pages/Reviews";
import { Services, ServiceDetail, About, Workshop, Contact, Book, Legal } from "./pages/Pages";

function Loader() {
  const [gone, setGone] = useState(false);
  useEffect(() => { const t = setTimeout(() => setGone(true), 1100); return () => clearTimeout(t); }, []);
  return <div aria-hidden className={`fixed inset-0 z-[100] bg-black grid place-items-center transition-opacity duration-700 ${gone ? "opacity-0 pointer-events-none" : ""}`}>
    <div className="text-center"><svg width="64" height="64" viewBox="0 0 40 40" className="mx-auto"><path d="M20 3 37 35H3Z" fill="none" stroke="#2D7FF0" strokeWidth="2.5" strokeDasharray="100" style={{ animation: "dr 1s ease both" }} /></svg>
      <p className="disp text-[22px] mt-4 tracking-[.08em]">APEX AUTO GARAGE</p><span className="mt-4 mx-auto block h-[3px] w-40 bg-steel overflow-hidden"><span className="block h-full bg-red" style={{ animation: "ld 1s cubic-bezier(.2,.8,.2,1) both" }} /></span></div>
    <style>{"@keyframes ld{from{width:0}to{width:100%}}@keyframes dr{from{stroke-dashoffset:100}to{stroke-dashoffset:0}}"}</style></div>;
}

const T: Record<string, string> = { "/services": "Services", "/about": "About Us", "/workshop": "Our Workshop", "/reviews": "Reviews", "/contact": "Contact", "/book": "Book an Appointment", "/privacy": "Privacy Policy", "/terms": "Terms & Conditions" };
function App() {
  const { path } = useRoute(); const sd = match("/services/:id", path);
  const page = path === "/" ? <Home /> : path === "/services" ? <Services /> : sd ? <ServiceDetail id={sd.id} /> : path === "/about" ? <About /> : path === "/workshop" ? <Workshop /> : path === "/reviews" ? <ReviewsPage /> : path === "/contact" ? <Contact /> : path === "/book" ? <Book /> : path === "/privacy" ? <Legal kind="privacy" /> : path === "/terms" ? <Legal kind="terms" /> : null;
  useEffect(() => { const t = sd ? svc(sd.id)?.title : T[path]; document.title = t ? `${t} · Apex Auto Garage (concept)` : "Apex Auto Garage · Expert Care. Every Mile. (concept, design 2)"; }, [path]); // eslint-disable-line
  return <>
    <Loader />
    <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:z-[95] focus:top-3 focus:left-3 bg-red text-white px-4 py-2" onClick={(e) => { e.preventDefault(); document.getElementById("main")?.focus(); }}>Skip to content</a>
    <Header />
    <main id="main" tabIndex={-1} key={path} className="page outline-none min-h-[60vh]">{page ?? <Wrap className="py-40 text-center"><p className="disp text-[120px] text-red">404</p><p className="disp text-[34px]">Wrong turn.</p><a href="#/" className="btn btn-red mt-10">Back to the workshop</a></Wrap>}</main>
    <Footer />
    <BackTop />
    <div className="hidden md:block fixed left-4 bottom-4 z-30 bg-black/85 border border-line px-3 py-1.5 text-[10px] tracking-[.14em] uppercase text-mist pointer-events-none">Concept by unicodax Lab · fictional garage</div>
  </>;
}
createRoot(document.getElementById("root")!).render(<StrictMode><RouterProvider><App /></RouterProvider></StrictMode>);
