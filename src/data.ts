// APEX AUTO GARAGE: fictional garage. Every detail below is demonstration content and is meant to be edited.
// INTEGRATION: if prices or services come from a CMS later, replace these arrays with that source.

export const BIZ = {
  name: "APEX AUTO GARAGE",
  tagline: "EXPERT CARE. EVERY MILE.",
  phone: "01632 960 000", // Ofcom drama range: replace with the real number
  phoneHref: "tel:+441632960000",
  email: "hello@apexautogarage.example",
  address: ["Unit 00, Example Industrial Estate", "Your Town, AB1 2CD"],
  hours: [["Monday – Friday", "08:00 – 18:00"], ["Saturday", "08:30 – 13:00"], ["Sunday", "Closed"]] as [string, string][],
};

export type Service = {
  id: string; title: string; short: string; img: string; icon: string;
  items: string[]; intro: string; signs: string[]; process: string[]; time: string;
};

export const SERVICES: Service[] = [
  { id: "servicing", title: "Car Servicing", short: "Interim, full and major services to keep your car reliable and efficient.", img: "s-engine-mechanic", icon: "wrench",
    items: ["Interim servicing", "Full servicing", "Major servicing", "Oil and filter changes", "Fluid inspections", "Scheduled maintenance"],
    intro: "Regular servicing catches small issues before they become expensive ones. We follow a clear checklist for each service level and talk you through anything we find.",
    signs: ["Service light on the dashboard", "It's been 12 months or 12,000 miles", "Oil looks dark or is low", "Buying a used car with no history"],
    process: ["We confirm the right service level for your car and mileage", "Checks, oil and filters done to the checklist", "We call before any extra work", "You get a written summary of what we did"], time: "Usually 2–4 hours, depending on the service" },
  { id: "brakes", title: "Brake Repairs", short: "Pads, discs, fluid and ABS checks so you can stop with confidence.", img: "s-brake", icon: "disc",
    items: ["Brake pad replacement", "Brake disc replacement", "Brake fluid replacement", "Brake inspections", "ABS diagnostics"],
    intro: "Brakes are the most important safety system on your car. We measure, inspect and explain before replacing anything.",
    signs: ["Squealing or grinding when braking", "Pedal feels soft or spongy", "Car pulls to one side", "ABS warning light"],
    process: ["Wheels off and a full visual inspection", "Pad and disc thickness measured", "Clear quote for what's needed", "Road test after every brake job"], time: "Pads usually 1–2 hours; discs and pads 2–3 hours" },
  { id: "diagnostics", title: "Engine Diagnostics", short: "Warning lights, fault codes and performance issues, found accurately.", img: "s-diagnostic", icon: "scan",
    items: ["Check-engine warning lights", "Computer diagnostics", "Fault-code scanning", "Engine performance issues", "Electrical troubleshooting"],
    intro: "A fault code tells us where to look, not always what's wrong. We combine computer diagnostics with hands-on testing to find the real cause.",
    signs: ["Engine management light is on", "Loss of power or rough idle", "Higher fuel use than normal", "Car won't start reliably"],
    process: ["Scan for stored and live fault codes", "Test the related components", "Explain the cause and your options", "Clear codes once the fix is confirmed"], time: "Initial diagnosis usually about 1 hour" },
  { id: "tyres", title: "Tyres & Wheel Alignment", short: "Replacement, puncture repairs, balancing and alignment.", img: "s-tyre-hands", icon: "circle",
    items: ["Tyre replacement", "Puncture repairs", "Wheel balancing", "Wheel alignment", "Tyre inspections"],
    intro: "Good tyres and correct alignment improve grip, braking and fuel economy, and stop tyres wearing out early.",
    signs: ["Tread close to the legal limit", "Steering wheel off-centre", "Vibration at speed", "Uneven wear on the edges"],
    process: ["Tread depth and condition checked", "Repair or replacement options explained", "Fitted and balanced", "Alignment checked and adjusted if needed"], time: "Usually 30–90 minutes" },
  { id: "electrical", title: "Battery & Electrical", short: "Battery tests, alternators, starter motors and electrical faults.", img: "s-battery", icon: "battery",
    items: ["Battery testing", "Battery replacement", "Alternator checks", "Starter motor repairs", "Electrical fault diagnosis"],
    intro: "Modern cars rely on stable power. We test the whole charging system, not just the battery, so the problem doesn't come back.",
    signs: ["Slow cranking on cold mornings", "Battery light on", "Lights dimming", "Electrics behaving oddly"],
    process: ["Battery and charging system tested", "Faults traced with a meter and wiring checks", "Replacement or repair quoted", "Retested before you collect"], time: "Battery test 15 minutes; repairs vary" },
  { id: "suspension", title: "Suspension & Steering", short: "Shocks, springs and steering for a safe, comfortable ride.", img: "s-suspension", icon: "spring",
    items: ["Shock absorber replacement", "Suspension inspections", "Steering repairs", "Spring replacement", "Handling and alignment issues"],
    intro: "Worn suspension affects braking distance, tyre wear and how the car handles. We inspect every joint and component on the lift.",
    signs: ["Knocking over bumps", "Car bounces or wallows", "Heavy or loose steering", "Uneven tyre wear"],
    process: ["Inspection on the lift", "Worn parts shown to you", "Replacement quoted in writing", "Alignment checked afterwards"], time: "Usually 2–4 hours" },
  { id: "air-con", title: "Air Conditioning", short: "Inspections, servicing and cooling performance checks.", img: "s-ac", icon: "snow",
    items: ["AC inspections", "AC servicing", "Refrigerant recharging (by qualified technicians)", "Leak detection", "Cooling performance checks"],
    intro: "Air conditioning also clears your windscreen faster in winter. We check pressures and performance, then service the system as needed.",
    signs: ["Air isn't as cold as it was", "Musty smell from the vents", "Windscreen slow to demist", "Noise when AC is on"],
    process: ["Vent temperature and system check", "Leak test", "Service and recharge where appropriate", "Performance retested"], time: "Usually about 1 hour" },
  { id: "mechanical", title: "General Mechanical Repairs", short: "Engine, cooling, exhaust, belts, hoses and general repairs.", img: "g-wrench-hands", icon: "cog",
    items: ["Engine repairs", "Cooling system repairs", "Radiator repairs", "Exhaust repairs", "Belts and hoses", "General mechanical troubleshooting"],
    intro: "From a blowing exhaust to an overheating engine, we diagnose first and agree the price with you before starting work.",
    signs: ["Temperature gauge running high", "Coolant leaks under the car", "Exhaust sounds louder", "Squeal from the engine bay"],
    process: ["Diagnosis and inspection", "Written estimate", "Repair with quality parts", "Test drive and handover"], time: "Depends on the repair; we'll give you an estimate" },
];
export const svc = (id: string) => SERVICES.find((s) => s.id === id);

export const GALLERY = [
  { k: "h-workshop", t: "The workshop floor", c: "Workshop" },
  { k: "g-lift-silver", t: "A car on the lift", c: "Lifts" },
  { k: "s-diagnostic", t: "Computer diagnostics", c: "Diagnostics" },
  { k: "s-brake", t: "Brake work", c: "Repairs" },
  { k: "s-engine-mechanic", t: "Engine work", c: "Repairs" },
  { k: "g-tools", t: "The tool wall", c: "Workshop" },
  { k: "g-underside", t: "Underside inspection", c: "Lifts" },
  { k: "g-bench", t: "The workbench", c: "Workshop" },
  { k: "g-classic-lift", t: "Classic car on the lift", c: "Lifts" },
  { k: "a-mechanic-face", t: "Under the car", c: "Repairs" },
  { k: "g-exterior-night", t: "After hours", c: "Exterior" },
  { k: "h-hero", t: "Evening in the workshop", c: "Workshop" },
];

// Sample reviews: demonstration content, not real customers.
export const REVIEWS = [
  { n: "Sarah M.", car: "Family hatchback", r: 5, t: "They explained exactly what the noise was and showed me the worn pad before replacing anything. No surprises on the bill." },
  { n: "James T.", car: "Diesel estate", r: 5, t: "Engine light had been on for weeks. Diagnosed properly, fixed the same day and they cleared it once it was confirmed." },
  { n: "Priya K.", car: "Compact SUV", r: 5, t: "Booking online was easy and they called to confirm the time. Car came back clean with a written summary of the service." },
  { n: "Daniel R.", car: "Sports coupe", r: 4, t: "Alignment and new tyres. Steering feels straight again. Would have liked a slightly earlier slot but the work was spot on." },
  { n: "Olivia W.", car: "Small city car", r: 5, t: "Battery kept dying. They tested the alternator too instead of just selling me a battery. Really appreciated that." },
];

export const FAQ: [string, string][] = [
  ["How often should I service my car?", "Most manufacturers recommend a service every 12 months or around 12,000 miles, whichever comes first. Your handbook or service schedule has the exact interval, and we're happy to check it for your car."],
  ["How long does a full service take?", "A full service usually takes between 2 and 4 hours, depending on the car. We'll give you a collection time when you drop it off."],
  ["Can I book a diagnostic check?", "Yes. Choose Engine Diagnostics on the booking form and tell us about any warning lights or symptoms."],
  ["Do you work on all car brands?", "We work on most everyday makes and models. Some specialist or very new vehicles need manufacturer-only tools, so tell us your make and model when you book and we'll confirm."],
  ["Can I request a repair estimate?", "Yes. Describe the problem in the booking or contact form. For most repairs we need to inspect the car first, then we give you a written estimate before any work starts."],
  ["Do you offer tyre replacement?", "Yes, including puncture repairs, wheel balancing and alignment checks."],
  ["Can I bring my own replacement parts?", "Please ask us first. We can't always offer a warranty on our labour when customer-supplied parts are used, so we'll explain the options before you buy anything."],
  ["Do you offer APK inspections?", "APK is the Dutch periodic vehicle inspection and is only carried out by RDW-approved stations. This demonstration site doesn't list it as a service. If your garage is approved, add it here; otherwise point customers to an approved station."],
];
