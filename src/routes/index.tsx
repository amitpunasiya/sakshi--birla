import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import {
  Phone, MessageCircle, MapPin, Calendar, Clock, Award, GraduationCap,
  Languages, Stethoscope, HeartPulse, Brain, Baby, Bone, Hand, Activity,
  Users, Home, ShieldCheck, Star, Mail, ChevronDown, CheckCircle2, Sparkles,
  Dumbbell, Waves, Zap, Accessibility, ArrowRight,
} from "lucide-react";
import doctorHero from "@/assets/doctor-hero.jpg";
import homeVisit from "@/assets/home-visit.jpg";
import clinic from "@/assets/clinic.jpg";

export const Route = createFileRoute("/")({
  component: Index,
});

// ————————————————————————————————————————
// EDIT THESE DETAILS
// ————————————————————————————————————————
const DOCTOR = {
  name: "Dr. Sakshi Birla",
  title: "Occupational Therapist & Physiotherapist",
  experience: "3+ Years",
  qualifications: [
    "BOT",
    "Sri Aurobindo Institute of Medical Sciences, Indore",
    "Certified Physiotherapist",
  ],
  registration: "IAP Reg. No. XXXXXXXX",
  clinic: "Gurjar Clinic",
  languages: ["English", "Hindi"],
  phone: "+919479979961",
  phoneDisplay: "+91 94799 79961",
  whatsapp: "919479979961",
  email: "care@drsakshibirla.com",
  address: "Ext. 32, Near Hari Public School, Sundar Nagar, Sukhliya, Indore, M.P.",
  mapsQuery: "Hari+Public+School+Sundar+Nagar+Sukhliya+Indore+MP",
  hours: [
    { day: "Monday",    morning: "9:00 – 1:00", evening: "5:00 – 8:00", status: "open" },
    { day: "Tuesday",   morning: "9:00 – 1:00", evening: "5:00 – 8:00", status: "open" },
    { day: "Wednesday", morning: "9:00 – 1:00", evening: "5:00 – 8:00", status: "open" },
    { day: "Thursday",  morning: "9:00 – 1:00", evening: "5:00 – 8:00", status: "open" },
    { day: "Friday",    morning: "9:00 – 1:00", evening: "5:00 – 8:00", status: "open" },
    { day: "Saturday",  morning: "9:00 – 2:00", evening: "By appt.",    status: "open" },
    { day: "Sunday",    morning: "Home visits only", evening: "—",     status: "closed" },
  ],
};

const waLink = (msg: string) =>
  `https://wa.me/${DOCTOR.whatsapp}?text=${encodeURIComponent(msg)}`;

// ————————————————————————————————————————

const services = [
  { icon: Home, name: "Home Physiotherapy", desc: "Full physiotherapy sessions delivered at your doorstep." },
  { icon: HeartPulse, name: "Occupational Therapy", desc: "Regain independence in everyday activities." },
  { icon: Baby, name: "Pediatric Therapy", desc: "Gentle therapy for children with developmental needs." },
  { icon: Users, name: "Geriatric Physiotherapy", desc: "Mobility and strength care for the elderly." },
  { icon: Waves, name: "Pain Management", desc: "Evidence-based relief for chronic pain." },
  { icon: Bone, name: "Joint & Back Pain", desc: "Targeted therapy for knees, hips and spine." },
  { icon: Dumbbell, name: "Sports Injury Rehab", desc: "Return-to-play plans for athletes." },
  { icon: Hand, name: "Hand Therapy", desc: "Fine motor recovery and splinting." },
  { icon: Accessibility, name: "Balance & Fall Prevention", desc: "Gait training and balance work." },
];

const whyUs = [
  { icon: Home, title: "Home Visit Available", desc: "We come to you — no travel, no waiting rooms." },
  { icon: Award, title: "Experienced Doctor", desc: "3+ years of clinical rehabilitation experience." },
  { icon: Sparkles, title: "Personalized Plans", desc: "Every treatment is built around your goals." },
  { icon: ShieldCheck, title: "Trusted Care", desc: "Ethical, evidence-based and patient-first." },
  { icon: Clock, title: "Flexible Timing", desc: "Morning & evening slots, 6 days a week." },
  { icon: HeartPulse, title: "Patient-Focused", desc: "Progress you can feel, session by session." },
];

const testimonials = [
  { name: "Priya S.", rating: 5, text: "Dr. Sakshi helped my mother walk again after her hip surgery. The home visits were a blessing.", role: "Daughter of patient" },
  { name: "Rohan M.", rating: 5, text: "Excellent hands and even better patience. My frozen shoulder is finally back to normal.", role: "Patient, 42" },
  { name: "Anita K.", rating: 5, text: "Very professional and kind. My father's stroke recovery has been remarkable.", role: "Daughter of patient" },
];

const faqs = [
  { q: "What is Occupational Therapy?", a: "Occupational therapy helps you regain the ability to perform everyday activities — dressing, bathing, cooking, working — after illness, injury or disability." },
  { q: "What is Physiotherapy?", a: "Physiotherapy uses movement, exercise and hands-on techniques to relieve pain, restore function and prevent further injury." },
  { q: "Do you provide home visits?", a: "Yes. Home visits are our core service across Indore. Book online, on WhatsApp or by phone." },
  { q: "How can I book an appointment?", a: "Use the booking form on this page, tap WhatsApp, or call directly. Confirmation typically within 30 minutes." },
  { q: "What are your consultation charges?", a: "Home visit fees start at ₹800 per session. Detailed package pricing is shared during the initial call." },
  { q: "Which areas do you serve?", a: "Indore city and surrounding areas. Contact us to confirm coverage for your locality." },
];

function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Nav />
      <Hero />
      <About />
      <Services />
      <WhyUs />
      <Booking />
      <Schedule />
      <Testimonials />
      <Gallery />
      <FAQ />
      <Contact />
      <Footer />
      <FloatingButtons />
    </div>
  );
}

function Nav() {
  const [open, setOpen] = useState(false);
  const links = [
    { href: "#about", label: "About" },
    { href: "#services", label: "Services" },
    { href: "#booking", label: "Book Visit" },
    { href: "#schedule", label: "Schedule" },
    { href: "#contact", label: "Contact" },
  ];
  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6">
        <a href="#top" className="flex items-center gap-2">
          <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-cta-gradient text-white shadow-medical">
            <Stethoscope className="h-5 w-5" />
          </div>
          <div className="min-w-0">
            <div className="truncate font-display text-base font-bold leading-tight">{DOCTOR.name}</div>
            <div className="truncate text-xs text-muted-foreground">Physio · OT · Home Visits</div>
          </div>
        </a>
        <nav className="hidden items-center gap-7 md:flex">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="text-sm font-medium text-muted-foreground transition hover:text-primary">{l.label}</a>
          ))}
        </nav>
        <div className="hidden items-center gap-2 md:flex">
          <a href={`tel:${DOCTOR.phone}`} className="inline-flex items-center gap-2 rounded-full border border-border bg-white px-4 py-2 text-sm font-semibold text-primary shadow-sm transition hover:bg-primary-soft">
            <Phone className="h-4 w-4" /> Call
          </a>
          <a href="#booking" className="inline-flex items-center gap-2 rounded-full bg-cta-gradient px-4 py-2 text-sm font-semibold text-white shadow-medical transition hover:opacity-90">
            Book Home Visit <ArrowRight className="h-4 w-4" />
          </a>
        </div>
        <button className="md:hidden" onClick={() => setOpen(!open)} aria-label="Menu">
          <ChevronDown className={`h-6 w-6 transition ${open ? "rotate-180" : ""}`} />
        </button>
      </div>
      {open && (
        <div className="border-t border-border bg-background md:hidden">
          <div className="flex flex-col p-4">
            {links.map((l) => (
              <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="py-2 text-sm font-medium text-muted-foreground">{l.label}</a>
            ))}
            <a href="#booking" onClick={() => setOpen(false)} className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-cta-gradient px-4 py-3 text-sm font-semibold text-white">Book Home Visit</a>
          </div>
        </div>
      )}
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="bg-hero-gradient">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-14 sm:px-6 md:py-20 lg:grid-cols-2">
        <div className="animate-fade-in">
          <span className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-white/70 px-3 py-1 text-xs font-semibold text-primary backdrop-blur">
            <span className="h-2 w-2 rounded-full bg-success" /> Accepting home-visit bookings
          </span>
          <h1 className="mt-5 font-display text-4xl font-extrabold leading-[1.05] text-foreground sm:text-5xl lg:text-6xl">
            Expert Occupational Therapy & Physiotherapy <span className="text-primary">at your home</span>
          </h1>
          <p className="mt-5 max-w-xl text-base text-muted-foreground sm:text-lg">
            Personalized rehabilitation by {DOCTOR.name}, {DOCTOR.qualifications.join(", ")} — with {DOCTOR.experience} of clinical experience. Comfort of home, quality of a clinic.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#booking" className="inline-flex items-center gap-2 rounded-full bg-cta-gradient px-6 py-3 text-sm font-semibold text-white shadow-medical transition hover:opacity-90">
              <Calendar className="h-4 w-4" /> Book Home Visit
            </a>
            <a href={`tel:${DOCTOR.phone}`} className="inline-flex items-center gap-2 rounded-full border border-border bg-white px-6 py-3 text-sm font-semibold text-foreground shadow-sm transition hover:border-primary hover:text-primary">
              <Phone className="h-4 w-4" /> Call Now
            </a>
            <a href={waLink("Hi Dr. Sakshi, I'd like to book a home visit.")} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-[oklch(var(--whatsapp))] px-6 py-3 text-sm font-semibold text-white shadow-medical transition hover:opacity-90" style={{ backgroundColor: "oklch(0.66 0.17 150)" }}>
              <MessageCircle className="h-4 w-4" /> WhatsApp
            </a>
          </div>
          <div className="mt-10 grid grid-cols-3 gap-6 border-t border-border/60 pt-6 text-center">
            <Stat label="Years Exp." value="3+" />
            <Stat label="Patients" value="1,200+" />
            <Stat label="Rating" value="4.9★" />
          </div>
        </div>
        <div className="relative">
          <div className="absolute -inset-4 -z-10 rounded-[2rem] bg-cta-gradient opacity-20 blur-2xl" />
          <div className="overflow-hidden rounded-[2rem] border border-white/50 bg-white shadow-medical">
            <img src={doctorHero} alt={`${DOCTOR.name}, Occupational Therapist and Physiotherapist`} width={1200} height={1408} className="h-full w-full object-cover" />
          </div>
          <div className="absolute -bottom-5 left-4 right-4 rounded-2xl border border-border bg-white p-4 shadow-medical sm:left-8 sm:right-auto sm:max-w-xs">
            <div className="flex items-center gap-3">
              <div className="grid h-10 w-10 place-items-center rounded-full bg-primary-soft text-primary"><ShieldCheck className="h-5 w-5" /></div>
              <div>
                <div className="text-sm font-semibold">Verified Practitioner</div>
                <div className="text-xs text-muted-foreground">{DOCTOR.registration}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <div className="font-display text-2xl font-extrabold text-primary sm:text-3xl">{value}</div>
      <div className="text-xs uppercase tracking-wider text-muted-foreground">{label}</div>
    </div>
  );
}

function SectionHeader({ eyebrow, title, desc }: { eyebrow: string; title: string; desc?: string }) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      <div className="text-xs font-bold uppercase tracking-[0.2em] text-primary">{eyebrow}</div>
      <h2 className="mt-3 font-display text-3xl font-extrabold sm:text-4xl">{title}</h2>
      {desc && <p className="mt-3 text-muted-foreground">{desc}</p>}
    </div>
  );
}

function About() {
  return (
    <section id="about" className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
      <SectionHeader eyebrow="About" title={`Meet ${DOCTOR.name}`} desc="A decade of hands-on rehabilitation, rooted in empathy and evidence." />
      <div className="mt-12 grid gap-10 lg:grid-cols-5">
        <div className="lg:col-span-2">
          <div className="overflow-hidden rounded-2xl border border-border shadow-medical">
            <img src={clinic} alt="Clinic space" width={1200} height={900} loading="lazy" className="h-full w-full object-cover" />
          </div>
        </div>
        <div className="grid gap-4 lg:col-span-3 sm:grid-cols-2">
          <InfoCard icon={GraduationCap} title="Education" items={DOCTOR.qualifications} />
          <InfoCard icon={Award} title="Experience" items={[DOCTOR.experience + " in rehab", "1,200+ patients treated"]} />
          <InfoCard icon={Languages} title="Languages" items={DOCTOR.languages} />
          <InfoCard icon={ShieldCheck} title="Registration" items={[DOCTOR.registration]} />
          <InfoCard icon={Home} title="Clinic" items={[DOCTOR.clinic]} />
        </div>
      </div>
    </section>
  );
}

function InfoCard({ icon: Icon, title, items }: { icon: any; title: string; items: string[] }) {
  return (
    <div className="rounded-2xl border border-border bg-card p-5 transition hover:shadow-medical">
      <div className="flex items-center gap-3">
        <div className="grid h-9 w-9 place-items-center rounded-lg bg-primary-soft text-primary"><Icon className="h-4 w-4" /></div>
        <div className="text-sm font-bold">{title}</div>
      </div>
      <ul className="mt-3 space-y-1 text-sm text-muted-foreground">
        {items.map((it) => <li key={it}>{it}</li>)}
      </ul>
    </div>
  );
}

function Services() {
  return (
    <section id="services" className="bg-primary-soft/40 py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeader eyebrow="Services" title="Complete rehabilitation, tailored to you" desc="From post-surgery recovery to pediatric care — comprehensive therapy at home or clinic." />
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <div key={s.name} className="group rounded-2xl border border-border bg-card p-6 transition hover:-translate-y-1 hover:border-primary/40 hover:shadow-medical">
              <div className="grid h-12 w-12 place-items-center rounded-xl bg-cta-gradient text-white shadow-medical">
                <s.icon className="h-6 w-6" />
              </div>
              <h3 className="mt-4 font-display text-lg font-bold">{s.name}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{s.desc}</p>
              <a href={waLink(`Hi, I want to know more about ${s.name}.`)} target="_blank" rel="noreferrer" className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-primary opacity-0 transition group-hover:opacity-100">
                Learn more <ArrowRight className="h-3.5 w-3.5" />
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function WhyUs() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
      <SectionHeader eyebrow="Why choose us" title="Care that comes to you" />
      <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {whyUs.map((w) => (
          <div key={w.title} className="flex gap-4 rounded-2xl border border-border bg-card p-5">
            <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-primary-soft text-primary">
              <w.icon className="h-5 w-5" />
            </div>
            <div className="min-w-0">
              <div className="font-semibold">{w.title}</div>
              <div className="mt-1 text-sm text-muted-foreground">{w.desc}</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function Booking() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "", age: "", gender: "", phone: "", whatsapp: "", email: "",
    address: "", city: "", pincode: "", date: "", time: "", problem: "",
  });
  const set = (k: string) => (e: any) => setForm({ ...form, [k]: e.target.value });

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const msg = `*New Home Visit Booking*\n\n` +
      `Name: ${form.name}\nAge: ${form.age}\nGender: ${form.gender}\n` +
      `Phone: ${form.phone}\nWhatsApp: ${form.whatsapp}\nEmail: ${form.email}\n` +
      `Address: ${form.address}, ${form.city} - ${form.pincode}\n` +
      `Preferred: ${form.date} at ${form.time}\n\nProblem: ${form.problem}`;
    window.open(waLink(msg), "_blank");
    setSubmitted(true);
  };

  return (
    <section id="booking" className="bg-hero-gradient py-20">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-5">
        <div className="lg:col-span-2">
          <div className="text-xs font-bold uppercase tracking-[0.2em] text-primary">Book</div>
          <h2 className="mt-3 font-display text-3xl font-extrabold sm:text-4xl">Book your home visit</h2>
          <p className="mt-3 text-muted-foreground">Fill the form and we'll confirm your slot within 30 minutes on WhatsApp. Prefer to talk? Call {DOCTOR.phoneDisplay}.</p>
          <div className="mt-6 overflow-hidden rounded-2xl border border-border shadow-medical">
            <img src={homeVisit} alt="Home visit therapy" width={1200} height={900} loading="lazy" className="h-full w-full object-cover" />
          </div>
          <ul className="mt-6 space-y-2 text-sm">
            {["Same-day slots often available", "Certified & registered therapist", "Transparent pricing", "Follow-up plan after every visit"].map((x) => (
              <li key={x} className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-success" /> {x}</li>
            ))}
          </ul>
        </div>
        <form onSubmit={submit} className="rounded-2xl border border-border bg-card p-6 shadow-medical lg:col-span-3">
          {submitted && (
            <div className="mb-4 rounded-lg border border-success/30 bg-success/10 p-3 text-sm text-success">
              Request sent! We've opened WhatsApp to confirm your booking.
            </div>
          )}
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Patient name" required value={form.name} onChange={set("name")} />
            <Field label="Age" type="number" required value={form.age} onChange={set("age")} />
            <div>
              <Label>Gender</Label>
              <select required value={form.gender} onChange={set("gender")} className={fieldCls}>
                <option value="">Select…</option><option>Female</option><option>Male</option><option>Other</option>
              </select>
            </div>
            <Field label="Phone number" type="tel" required value={form.phone} onChange={set("phone")} />
            <Field label="WhatsApp number" type="tel" value={form.whatsapp} onChange={set("whatsapp")} />
            <Field label="Email" type="email" value={form.email} onChange={set("email")} />
            <Field label="Complete address" className="sm:col-span-2" required value={form.address} onChange={set("address")} />
            <Field label="City" required value={form.city} onChange={set("city")} />
            <Field label="Pincode" required value={form.pincode} onChange={set("pincode")} />
            <Field label="Preferred date" type="date" required value={form.date} onChange={set("date")} />
            <div>
              <Label>Preferred time</Label>
              <select required value={form.time} onChange={set("time")} className={fieldCls}>
                <option value="">Select…</option>
                <option>9:00 – 11:00 AM</option><option>11:00 – 1:00 PM</option>
                <option>4:00 – 6:00 PM</option><option>6:00 – 8:00 PM</option>
              </select>
            </div>
            <div className="sm:col-span-2">
              <Label>Problem description</Label>
              <textarea required rows={3} value={form.problem} onChange={set("problem")} className={fieldCls} placeholder="Briefly describe the condition or reason for visit…" />
            </div>
          </div>
          <button type="submit" className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-cta-gradient px-6 py-3 text-sm font-semibold text-white shadow-medical transition hover:opacity-90">
            Request appointment <ArrowRight className="h-4 w-4" />
          </button>
          <p className="mt-3 text-center text-xs text-muted-foreground">By submitting you agree to be contacted about your booking.</p>
        </form>
      </div>
    </section>
  );
}

const fieldCls = "mt-1.5 w-full rounded-lg border border-border bg-white px-3 py-2.5 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20";
function Label({ children }: { children: React.ReactNode }) {
  return <label className="text-xs font-semibold text-foreground">{children}</label>;
}
function Field({ label, className, ...props }: any) {
  return (
    <div className={className}>
      <Label>{label}{props.required && <span className="text-destructive"> *</span>}</Label>
      <input {...props} className={fieldCls} />
    </div>
  );
}

function Schedule() {
  return (
    <section id="schedule" className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
      <SectionHeader eyebrow="Availability" title="Working hours" desc="Weekly schedule for clinic consultations and home visits." />
      <div className="mt-12 overflow-hidden rounded-2xl border border-border bg-card shadow-medical">
        <table className="w-full text-left text-sm">
          <thead className="bg-primary-soft/60 text-xs uppercase tracking-wider text-primary">
            <tr>
              <th className="px-4 py-3">Day</th>
              <th className="px-4 py-3">Morning</th>
              <th className="px-4 py-3">Evening</th>
              <th className="px-4 py-3">Status</th>
            </tr>
          </thead>
          <tbody>
            {DOCTOR.hours.map((h) => (
              <tr key={h.day} className="border-t border-border">
                <td className="px-4 py-3 font-semibold">{h.day}</td>
                <td className="px-4 py-3 text-muted-foreground">{h.morning}</td>
                <td className="px-4 py-3 text-muted-foreground">{h.evening}</td>
                <td className="px-4 py-3">
                  <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ${h.status === "open" ? "bg-success/15 text-success" : "bg-muted text-muted-foreground"}`}>
                    <span className={`h-1.5 w-1.5 rounded-full ${h.status === "open" ? "bg-success" : "bg-muted-foreground"}`} />
                    {h.status === "open" ? "Available" : "Home visits only"}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

function Testimonials() {
  return (
    <section className="bg-primary-soft/40 py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeader eyebrow="Reviews" title="What patients say" />
        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {testimonials.map((t) => (
            <div key={t.name} className="rounded-2xl border border-border bg-card p-6 shadow-sm">
              <div className="flex gap-0.5 text-[oklch(0.75_0.15_85)]">
                {Array.from({ length: t.rating }).map((_, i) => <Star key={i} className="h-4 w-4 fill-current" />)}
              </div>
              <p className="mt-4 text-sm text-foreground">"{t.text}"</p>
              <div className="mt-6 flex items-center gap-3">
                <div className="grid h-10 w-10 place-items-center rounded-full bg-cta-gradient font-bold text-white">
                  {t.name[0]}
                </div>
                <div>
                  <div className="text-sm font-semibold">{t.name}</div>
                  <div className="text-xs text-muted-foreground">{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Gallery() {
  const items = [doctorHero, clinic, homeVisit, clinic, homeVisit, doctorHero];
  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
      <SectionHeader eyebrow="Gallery" title="A look inside our care" />
      <div className="mt-12 grid grid-cols-2 gap-3 md:grid-cols-3">
        {items.map((src, i) => (
          <div key={i} className={`overflow-hidden rounded-2xl border border-border ${i === 0 ? "col-span-2 row-span-2" : ""}`}>
            <img src={src} alt="" loading="lazy" className="h-full w-full object-cover transition duration-500 hover:scale-105" />
          </div>
        ))}
      </div>
    </section>
  );
}

function FAQ() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section className="mx-auto max-w-3xl px-4 py-20 sm:px-6">
      <SectionHeader eyebrow="FAQ" title="Common questions" />
      <div className="mt-10 space-y-3">
        {faqs.map((f, i) => (
          <div key={i} className="rounded-2xl border border-border bg-card">
            <button onClick={() => setOpen(open === i ? null : i)} className="flex w-full items-center justify-between px-5 py-4 text-left">
              <span className="font-semibold">{f.q}</span>
              <ChevronDown className={`h-5 w-5 shrink-0 text-muted-foreground transition ${open === i ? "rotate-180" : ""}`} />
            </button>
            {open === i && <div className="px-5 pb-4 text-sm text-muted-foreground">{f.a}</div>}
          </div>
        ))}
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="bg-primary-soft/40 py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeader eyebrow="Contact" title="Get in touch" desc="Reach out any way that works for you." />
        <div className="mt-12 grid gap-6 lg:grid-cols-5">
          <div className="grid gap-4 lg:col-span-2 sm:grid-cols-2">
            <ContactCard icon={Phone} title="Call" value={DOCTOR.phoneDisplay} href={`tel:${DOCTOR.phone}`} />
            <ContactCard icon={MessageCircle} title="WhatsApp" value="Chat instantly" href={waLink("Hi Dr. Sakshi")} />
            <ContactCard icon={Mail} title="Email" value={DOCTOR.email} href={`mailto:${DOCTOR.email}`} />
            <ContactCard icon={MapPin} title="Location" value="Open map" href={`https://www.google.com/maps/search/?api=1&query=${DOCTOR.mapsQuery}`} />
            <div className="rounded-2xl border border-border bg-card p-5 sm:col-span-2">
              <div className="text-xs font-bold uppercase tracking-wider text-primary">Address</div>
              <p className="mt-2 text-sm">{DOCTOR.address}</p>
              <div className="mt-3 text-xs text-muted-foreground">Emergency: {DOCTOR.phoneDisplay}</div>
            </div>
          </div>
          <div className="overflow-hidden rounded-2xl border border-border shadow-medical lg:col-span-3">
            <iframe
              title="Clinic location"
              src={`https://www.google.com/maps?q=${DOCTOR.mapsQuery}&output=embed`}
              className="h-[420px] w-full"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

function ContactCard({ icon: Icon, title, value, href }: any) {
  return (
    <a href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noreferrer" className="group flex items-center gap-3 rounded-2xl border border-border bg-card p-5 transition hover:border-primary/40 hover:shadow-medical">
      <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-cta-gradient text-white"><Icon className="h-5 w-5" /></div>
      <div className="min-w-0">
        <div className="text-xs uppercase tracking-wider text-muted-foreground">{title}</div>
        <div className="truncate text-sm font-semibold group-hover:text-primary">{value}</div>
      </div>
    </a>
  );
}

function Footer() {
  return (
    <footer className="border-t border-border bg-background">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:px-6 md:grid-cols-4">
        <div className="md:col-span-2">
          <div className="flex items-center gap-2">
            <div className="grid h-10 w-10 place-items-center rounded-xl bg-cta-gradient text-white"><Stethoscope className="h-5 w-5" /></div>
            <div>
              <div className="font-display font-bold">{DOCTOR.name}</div>
              <div className="text-xs text-muted-foreground">{DOCTOR.title}</div>
            </div>
          </div>
          <p className="mt-4 max-w-md text-sm text-muted-foreground">Personalized physiotherapy and occupational therapy — at home and in clinic. Trusted care, backed by {DOCTOR.experience} of experience.</p>
        </div>
        <div>
          <div className="text-xs font-bold uppercase tracking-wider">Quick Links</div>
          <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
            <li><a href="#about" className="hover:text-primary">About</a></li>
            <li><a href="#services" className="hover:text-primary">Services</a></li>
            <li><a href="#booking" className="hover:text-primary">Book Visit</a></li>
            <li><a href="#contact" className="hover:text-primary">Contact</a></li>
          </ul>
        </div>
        <div>
          <div className="text-xs font-bold uppercase tracking-wider">Contact</div>
          <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
            <li>{DOCTOR.phoneDisplay}</li>
            <li>{DOCTOR.email}</li>
            <li>{DOCTOR.address}</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-border">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-4 text-xs text-muted-foreground sm:flex-row sm:px-6">
          <div>© {new Date().getFullYear()} {DOCTOR.name}. All rights reserved.</div>
          <div className="flex gap-4"><a href="#" className="hover:text-primary">Privacy Policy</a><a href="#" className="hover:text-primary">Terms</a></div>
        </div>
      </div>
    </footer>
  );
}

function FloatingButtons() {
  return (
    <div className="fixed bottom-4 right-4 z-50 flex flex-col gap-3">
      <a href={`https://www.google.com/maps/search/?api=1&query=${DOCTOR.mapsQuery}`} target="_blank" rel="noreferrer" aria-label="Location" className="grid h-12 w-12 place-items-center rounded-full bg-primary text-white shadow-medical transition hover:scale-110">
        <MapPin className="h-5 w-5" />
      </a>
      <a href={waLink("Hi Dr. Sakshi")} target="_blank" rel="noreferrer" aria-label="WhatsApp" className="grid h-14 w-14 place-items-center rounded-full text-white shadow-medical transition hover:scale-110" style={{ backgroundColor: "oklch(0.66 0.17 150)" }}>
        <MessageCircle className="h-6 w-6" />
      </a>
      <a href={`tel:${DOCTOR.phone}`} aria-label="Call" className="grid h-14 w-14 place-items-center rounded-full bg-cta-gradient text-white shadow-medical transition hover:scale-110">
        <Phone className="h-6 w-6" />
      </a>
    </div>
  );
}
