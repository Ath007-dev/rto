import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import {
  Phone,
  MapPin,
  ArrowRight,
  User,
  FolderOpen,
  ShieldCheck,
  Receipt,
  Send,
} from "lucide-react";

const plates = [
  { code: "MH-02", city: "Mumbai" },
  { code: "DL-01", city: "Delhi" },
  { code: "KA-51", city: "Bengaluru" },
  { code: "TS-09", city: "Hyderabad" },
  { code: "HR-26", city: "Gurugram" },
  { code: "WB-02", city: "Kolkata" },
  { code: "TN-07", city: "Chennai" },
  { code: "PB-08", city: "Chandigarh" },
];

function Navbar() {
  return (
    <header className="fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[94%] max-w-6xl">
      <nav className="flex items-center justify-between rounded-2xl border border-white/10 bg-black/60 backdrop-blur-md px-6 py-3">
        <div className="flex items-center gap-8">
          <span className="font-display text-base sm:text-lg tracking-tight">
            Jai Maa Tara <span className="text-coral">Enterprise</span>
          </span>
          <div className="hidden md:flex items-center gap-6 text-sm text-mute">
            <a href="#pipeline" className="hover:text-ink transition-colors">How it works</a>
            <a href="#coverage" className="hover:text-ink transition-colors">Coverage</a>
            <a href="#" className="hover:text-ink transition-colors">Pricing</a>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <a href="#contact" className="text-sm rounded-full border border-white/15 px-4 py-2 hover:border-white/30 transition-colors">Try for free</a>
          <a href="#contact" className="text-sm rounded-full bg-coral px-4 py-2 font-medium hover:bg-coral-dim transition-colors">Book a demo</a>
        </div>
      </nav>
    </header>
  );
}

function CarGlyph() {
  return (
    <svg viewBox="0 0 420 200" className="w-full h-auto glow-coral animate-drift" aria-hidden="true">
      <defs>
        <linearGradient id="carBody" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#ff8a6f" />
          <stop offset="100%" stopColor="#ff5c43" />
        </linearGradient>
      </defs>
      <ellipse cx="30" cy="150" rx="180" ry="4" fill="#ff5c43" opacity="0.25" />
      <path
        d="M40 130 C 55 95, 100 70, 150 68 L 260 66 C 300 66, 320 80, 345 110 L 380 118 C 392 120, 396 128, 392 136 L 384 148 L 40 148 Z"
        fill="url(#carBody)"
      />
      <path d="M155 70 L 245 68 C 268 68 282 78 296 100 L 168 100 Z" fill="#0a0a09" opacity="0.55" />
      <circle cx="110" cy="150" r="22" fill="#0a0a09" stroke="#ff5c43" strokeWidth="4" />
      <circle cx="330" cy="150" r="22" fill="#0a0a09" stroke="#ff5c43" strokeWidth="4" />
      <path d="M0 150 L 40 150" stroke="#ff5c43" strokeWidth="2" className="dash-road" opacity="0.6" />
    </svg>
  );
}

function Hero() {
  return (
    <section className="relative pt-40 pb-28 px-6 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-[#1a1410] via-[#0a0a09] to-black -z-10" />
      <div className="absolute -left-20 top-1/3 w-[420px] opacity-90 -z-10">
        <CarGlyph />
      </div>

      <div className="max-w-3xl mx-auto text-center relative">
        <motion.span
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="inline-block text-sm tracking-wide text-coral bg-[#f0e4d8] rounded-full px-5 py-2 mb-8"
        >
          <span className="relative inline-block">
            Not another RTO agent
            <span
              className="absolute left-[-4px] right-[-4px] top-1/2 h-[1.5px] bg-coral/70 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
          </span>
        </motion.span>
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.25 }}
          className="font-body font-semibold text-4xl sm:text-6xl leading-[1.05] text-ink"
        >
          Welcome to Jai Maa Tara Enterprises
          <br />
          <span className="font-display italic font-medium text-coral">We handle the paperwork.</span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-6 text-lg text-mute max-w-xl mx-auto"
        >
          Registration, licensing and ownership transfers — tracked and filed for you, without a single trip to the counter.
        </motion.p>

        <div id="contact" className="mt-10 rounded-2xl border border-white/10 bg-panel/80 backdrop-blur-md p-5 sm:p-6 text-left">
          <p className="text-xs uppercase tracking-widest text-mute mb-4">Reach us directly</p>
          <div className="grid sm:grid-cols-2 gap-4">
            <div className="flex items-center gap-3 rounded-xl bg-black/40 border border-white/10 px-4 py-3">
              <MapPin className="text-coral shrink-0" size={20} />
              <div>
                <p className="text-sm text-ink">1/1 Kumardhubi bazar</p>
                <p className="text-xs text-mute">Dhanbad, Jharkhand 828203</p>
              </div>
            </div>
            <a href="tel:+919988800459" className="flex items-center gap-3 rounded-xl bg-black/40 border border-white/10 px-4 py-3 hover:border-coral/50 transition-colors group">
              <Phone className="text-coral shrink-0" size={20} />
              <div className="flex-1">
                <p className="text-sm text-ink">+91 99888 00459</p>
                <p className="text-xs text-mute">Call for same-day pickup</p>
              </div>
              <ArrowRight size={16} className="text-mute group-hover:text-coral group-hover:translate-x-0.5 transition-all" />
            </a>
          </div>
        </div>

        <div className="mt-8 flex items-center justify-center gap-4">
          <a href="#contact" className="rounded-full bg-coral px-6 py-3 font-medium hover:bg-coral-dim transition-colors">
            Book a demo
          </a>
          <a href="#pipeline" className="rounded-full border border-white/15 px-6 py-3 font-medium hover:border-white/30 transition-colors">
            See how it works
          </a>
        </div>
      </div>
    </section>
  );
}

function Plate({ code, city }) {
  return (
    <div className="flex-shrink-0 mx-3 rounded-lg border border-white/10 bg-gradient-to-b from-[#1c1a15] to-[#0e0c09] px-5 py-3 min-w-[150px]">
      <p className="font-plate text-coral text-lg tracking-wider">{code}</p>
      <p className="text-xs text-mute mt-0.5">{city}</p>
    </div>
  );
}

function CoverageMarquee() {
  const doubled = [...plates, ...plates];
  return (
    <section id="coverage" className="py-20 px-6 border-t border-white/5">
      <h2 className="text-center font-display text-2xl sm:text-3xl text-coral mb-12">
        Seamless processing across 1,300+ RTOs nationwide
      </h2>
      <div className="relative overflow-hidden mask-fade">
        <div className="flex w-max animate-marquee">
          {doubled.map((p, i) => (
            <Plate key={i} {...p} />
          ))}
        </div>
      </div>
    </section>
  );
}

function PipelineNode({ icon: Icon, label, sub, align = "left", active, done }) {
  return (
    <div className={`flex items-center gap-3 max-w-[85%] ${align === "right" ? "flex-row-reverse text-right ml-auto" : "mr-auto"}`}>
      <motion.div
        animate={
          active
            ? { scale: [1, 1.08, 1], boxShadow: ["0 0 0 rgba(255,92,67,0)", "0 0 20px rgba(255,92,67,0.35)", "0 0 0 rgba(255,92,67,0)"] }
            : { scale: 1, boxShadow: "0 0 0 rgba(255,92,67,0)" }
        }
        transition={{ duration: 1.2, repeat: active ? Infinity : 0 }}
        className={`shrink-0 w-11 h-11 rounded-full flex items-center justify-center transition-colors duration-500 ${
          active
            ? "bg-coral/25 border-2 border-coral"
            : done
              ? "bg-coral/20 border border-coral/60"
              : "bg-coral/10 border border-coral/25"
        }`}
      >
        <Icon size={18} className={`transition-colors duration-500 ${active || done ? "text-coral" : "text-coral/50"}`} />
      </motion.div>
      <div className={`transition-opacity duration-500 ${active || done ? "opacity-100" : "opacity-45"}`}>
        <p className={`text-sm font-medium transition-colors duration-500 ${active ? "text-ink" : "text-ink/80"}`}>{label}</p>
        <p className="text-xs text-mute">{sub}</p>
      </div>
    </div>
  );
}

function Pipeline() {
  const nodes = [
    { icon: User, label: "Car owner", sub: "Starts the request", align: "left" },
    { icon: FolderOpen, label: "Form 20 & 21 uploaded", sub: "Documents verified instantly", align: "right" },
    { icon: ShieldCheck, label: "RTO inspector approval", sub: "Digitally routed for sign-off", align: "left" },
    { icon: Receipt, label: "Tax & fitness paid", sub: "Fees settled on your behalf", align: "right" },
    { icon: Send, label: "RC smart card dispatched", sub: "Delivered to your address", align: "left" },
  ];

  const trackRef = useRef(null);
  const inView = useInView(trackRef, { once: false, amount: 0.4 });
  const [activeStep, setActiveStep] = useState(-1);

  useEffect(() => {
    if (!inView) {
      setActiveStep(-1);
      return;
    }

    setActiveStep(0);
    const interval = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % nodes.length);
    }, 2200);

    return () => clearInterval(interval);
  }, [inView, nodes.length]);

  const lineProgress = activeStep < 0 ? 0 : (activeStep + 1) / nodes.length;

  return (
    <section id="pipeline" className="py-24 px-6 border-t border-white/5">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-block text-xs tracking-widest uppercase text-coral border border-coral/30 rounded-full px-4 py-1.5 mb-6">
            The pipeline
          </span>
          <h2 className="font-body font-semibold text-3xl sm:text-4xl text-ink leading-tight">
            Your paperwork,
            <br />
            <span className="font-display italic text-coral">tracked live.</span>
          </h2>
          <p className="mt-5 text-mute max-w-md">
            Watch your documents move through state approvals, inspections and smart-card printing — without stepping outside.
          </p>
          {activeStep >= 0 && (
            <motion.p
              key={activeStep}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-6 text-sm text-coral/90 flex items-center gap-2"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-coral opacity-60" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-coral" />
              </span>
              Live: {nodes[activeStep].label}
            </motion.p>
          )}
        </motion.div>

        <motion.div
          ref={trackRef}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="rounded-2xl border border-white/10 bg-panel/70 backdrop-blur-md p-6 sm:p-8"
        >
          <div className="flex items-center gap-1.5 mb-6">
            <span className="w-2.5 h-2.5 rounded-full bg-white/20" />
            <span className="w-2.5 h-2.5 rounded-full bg-white/20" />
            <span className="w-2.5 h-2.5 rounded-full bg-white/20" />
          </div>
          <div className="space-y-8 relative py-2">
            <div className="absolute left-[21px] top-4 bottom-4 w-px bg-coral/15" />
            <motion.div
              className="absolute left-[21px] top-4 w-px border-l-2 border-dashed border-coral/50 origin-top"
              initial={{ scaleY: 0 }}
              animate={{ scaleY: lineProgress }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              style={{ height: "calc(100% - 2rem)" }}
            />
            {nodes.map((n, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: n.align === "right" ? 28 : -28 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.55, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
              >
                <PipelineNode
                  {...n}
                  active={i === activeStep}
                  done={activeStep >= 0 && i < activeStep}
                />
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="py-10 px-6 border-t border-white/5 text-center text-sm text-mute">
      <p>
        Jai Maa Tara <span className="text-coral">Enterprise</span> — RTO paperwork, handled. &copy; {year}
      </p>
    </footer>
  );
}

export default function App() {
  return (
    <div className="min-h-screen bg-base text-ink font-body">
      <Navbar />
      <Hero />
      <CoverageMarquee />
      <Pipeline />
      <Footer />
    </div>
  );
}
