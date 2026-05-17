import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import HeroVideo from "@/components/HeroVideo";
import ExpandOnHover from "@/components/ui/expand-cards";
import {
  Phone,
  Mail,
  Clock,
  MapPin,
  CheckCircle2,
  Award,
  Users,
  Sparkles,
  Menu,
  X,
} from "lucide-react";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      {
        title:
          "ABITEJ ENTERPRISES — Premium Landscaping in Telangana & Andhra Pradesh",
      },
      {
        name: "description",
        content:
          "Since 2005, ABITEJ ENTERPRISES has crafted 500+ landscapes across Hyderabad, Vijayawada & Warangal. Landscape development, garden design, irrigation, lawn care & more.",
      },
    ],
  }),
});

const navItems = [
  { label: "Home", href: "#home" },
  { label: "Services", href: "#services" },
  { label: "About", href: "#about" },
  { label: "Process", href: "#process" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];



const process = [
  {
    n: "01",
    title: "Free Consultation",
    desc: "A zero-cost on-site visit to assess your space and understand your vision.",
  },
  {
    n: "02",
    title: "Custom Proposal",
    desc: "A detailed layout plan paired with a transparent quote mapped to your budget.",
  },
  {
    n: "03",
    title: "Expert Execution",
    desc: "Precision construction and installation by our specialized layout teams.",
  },
  {
    n: "04",
    title: "Ongoing Care",
    desc: "Optional long-term maintenance contracts to manage your landscape year-round.",
  },
];

const projects = [
  {
    name: "Ramesh K.",
    location: "Hyderabad, TG",
    type: "Residential Garden Transformation",
    quote:
      "Our barren backyard is now a luxury estate garden. Craftsmanship of the highest order.",
  },
  {
    name: "Priya S.",
    location: "Vijayawada, AP",
    type: "Commercial Campus Development",
    quote:
      "Rapid execution across a large-scale structural build — delivered exactly as promised.",
  },
  {
    name: "Arjun M.",
    location: "Warangal, TG",
    type: "Farmhouse Infrastructure & Water Management",
    quote:
      "Their automated irrigation framework has cut my water bills dramatically. Truly engineers of green.",
  },
];

function Index() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="relative w-full font-body" style={{ backgroundColor: "#ffffff", color: "#1a1a2e" }}>
      {/* ============== HERO ============== */}
      <section
        id="home"
        className="relative min-h-screen w-full overflow-hidden"
      >
        <HeroVideo />

        {/* Navigation */}
        <nav className="relative z-20">
          <div className="max-w-7xl mx-auto flex justify-between items-center px-6 md:px-10 py-6">
            <a
              href="#home"
              className="font-display text-2xl md:text-3xl tracking-tight text-white"
            >
              Abitej<span style={{ color: "#b9d77a" }}>.</span>
              <sup className="text-[10px] ml-0.5">®</sup>
            </a>

            <ul className="hidden lg:flex items-center gap-8">
              {navItems.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    className="text-sm text-white/80 hover:text-white transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>

            <div className="flex items-center gap-4">
              <a
                href="#contact"
                className="hidden sm:inline-block rounded-full px-5 py-2.5 text-sm font-medium transition-transform duration-200 hover:scale-[1.03]"
                style={{ backgroundColor: "#b9d77a", color: "#1a1a2e" }}
              >
                Free Consultation
              </a>

              {/* Hamburger Button */}
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="lg:hidden flex items-center justify-center p-2 text-white hover:text-[#b9d77a] transition-colors focus:outline-none cursor-pointer"
                aria-label="Toggle navigation menu"
              >
                {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>

          {/* Mobile Drawer Menu */}
          {isMenuOpen && (
            <div className="absolute top-20 left-6 right-6 z-50 p-6 rounded-3xl bg-[#0c0e12]/95 backdrop-blur-lg border border-white/10 flex flex-col gap-6 lg:hidden shadow-2xl transition-all duration-300">
              <ul className="flex flex-col gap-2">
                {navItems.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      onClick={() => setIsMenuOpen(false)}
                      className="text-base font-medium text-white/90 hover:text-[#b9d77a] transition-colors block py-2.5 border-b border-white/5"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
              <a
                href="#contact"
                onClick={() => setIsMenuOpen(false)}
                className="rounded-full w-full py-3.5 text-center text-sm font-semibold transition-transform duration-200 block shadow-lg"
                style={{ backgroundColor: "#b9d77a", color: "#1a1a2e" }}
              >
                Free Consultation
              </a>
            </div>
          )}
        </nav>

        {/* Hero content */}
        <div className="relative z-10 flex flex-col items-center justify-center text-center px-6 pt-20 md:pt-28 pb-32">
          <span
            className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs tracking-widest uppercase mb-8 animate-fade-rise backdrop-blur-md"
            style={{
              border: "1px solid rgba(255,255,255,0.25)",
              color: "rgba(255,255,255,0.9)",
              backgroundColor: "rgba(255,255,255,0.06)",
            }}
          >
            <Sparkles className="w-3.5 h-3.5" /> Est. 2005 · 500+ Projects ·
            Telangana & AP
          </span>

          <h1
            className="font-display font-normal text-5xl sm:text-7xl md:text-[7.5rem] max-w-6xl text-white animate-fade-rise"
            style={{ lineHeight: 0.95, letterSpacing: "clamp(-2.5px, -0.3vw, -0.8px)" }}
          >
            Where{" "}
            <em className="italic" style={{ color: "#b9d77a" }}>
              nature
            </em>{" "}
            meets{" "}
            <em className="italic" style={{ color: "#b9d77a" }}>
              craftsmanship.
            </em>
          </h1>

          <p className="text-base sm:text-lg max-w-2xl mt-8 leading-relaxed text-white/80 animate-fade-rise-delay">
            ABITEJ ENTERPRISES transforms raw plots across Hyderabad, Vijayawada
            and Warangal into engineered green masterpieces — from landscape
            development to irrigation, planting and year-round care.
          </p>

          <div className="flex flex-col sm:flex-row items-center gap-4 mt-12 animate-fade-rise-delay-2">
            <a
              href="#contact"
              className="rounded-full px-10 py-4 text-base transition-transform duration-200 hover:scale-[1.03]"
              style={{ backgroundColor: "#b9d77a", color: "#1a1a2e" }}
            >
              Get a Free Site Visit
            </a>
            <a
              href="#services"
              className="rounded-full px-10 py-4 text-base transition-colors text-white"
              style={{ border: "1px solid rgba(255,255,255,0.35)" }}
            >
              Explore Services
            </a>
          </div>
        </div>
      </section>

      {/* ============== STATS ============== */}
      <section className="relative z-10 py-16 md:py-20 px-6" style={{ backgroundColor: "#f7f8f6" }}>
        <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {[
            { v: "19+", l: "Years Active" },
            { v: "500+", l: "Projects Completed" },
            { v: "98%", l: "Client Satisfaction" },
            { v: "2", l: "States Served" },
          ].map((s) => (
            <div key={s.l}>
              <div
                className="font-display text-5xl md:text-6xl"
                style={{ color: "#6b8f3c" }}
              >
                {s.v}
              </div>
              <div className="mt-2 text-sm uppercase tracking-widest" style={{ color: "#6b7280" }}>
                {s.l}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ============== SERVICES ============== */}
      <section id="services" className="relative py-24 md:py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl mb-16">
            <span className="text-xs uppercase tracking-[0.3em]" style={{ color: "#6b7280" }}>
              What we do
            </span>
            <h2
              className="font-display text-4xl md:text-6xl mt-4"
              style={{ letterSpacing: "-1.2px", lineHeight: 1, color: "#1a1a2e" }}
            >
              Six disciplines.{" "}
              <em className="italic" style={{ color: "#6b8f3c" }}>
                One green vision.
              </em>
            </h2>
          </div>

          <ExpandOnHover />
        </div>
      </section>

      {/* ============== ABOUT ============== */}
      <section
        id="about"
        className="relative py-24 md:py-32 px-6"
        style={{ backgroundColor: "#f7f8f6" }}
      >
        <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <span className="text-xs uppercase tracking-[0.3em]" style={{ color: "#6b7280" }}>
              Our story
            </span>
            <h2
              className="font-display text-4xl md:text-6xl mt-4"
              style={{ letterSpacing: "-1.2px", lineHeight: 1, color: "#1a1a2e" }}
            >
              Engineered green,{" "}
              <em className="italic" style={{ color: "#6b8f3c" }}>
                since 2005.
              </em>
            </h2>
            <p className="mt-6 leading-relaxed" style={{ color: "#4b5563" }}>
              Founded by <strong style={{ color: "#1a1a2e" }}>KML Reddy</strong>,
              ABITEJ ENTERPRISES has been the trusted landscape development
              partner for residences, commercial campuses and farmhouses across
              Telangana and Andhra Pradesh. Backed by a Head Horticulturist and
              a certified Irrigation Engineer, every project is delivered with
              precision and care.
            </p>
            <blockquote
              className="mt-8 pl-6 italic font-display text-2xl"
              style={{ borderLeft: "2px solid #b9d77a", color: "#1a1a2e" }}
            >
              “Quality is not just what we deliver — it is who we are. Every
              project is a promise kept.”
              <footer className="not-italic text-sm mt-3 font-body" style={{ color: "#6b7280" }}>
                — KML Reddy, Founder & Director
              </footer>
            </blockquote>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
            {[
              { icon: Award, t: "Founder-led", d: "KML Reddy at the helm" },
              { icon: Users, t: "Specialist team", d: "Horticulturist + Engineer" },
              { icon: CheckCircle2, t: "98% satisfaction", d: "Across 500+ builds" },
              { icon: MapPin, t: "TG & AP", d: "Hyderabad · Vijayawada · Warangal" },
            ].map((c) => (
              <div
                key={c.t}
                className="p-6 rounded-2xl"
                style={{
                  backgroundColor: "#ffffff",
                  border: "1px solid #e5e7eb",
                }}
              >
                <c.icon className="w-6 h-6 mb-4" style={{ color: "#6b8f3c" }} />
                <div className="font-display text-xl" style={{ color: "#1a1a2e" }}>{c.t}</div>
                <div className="text-xs mt-1" style={{ color: "#6b7280" }}>{c.d}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============== PROCESS ============== */}
      <section id="process" className="relative py-24 md:py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl mb-16">
            <span className="text-xs uppercase tracking-[0.3em]" style={{ color: "#6b7280" }}>
              How we work
            </span>
            <h2
              className="font-display text-4xl md:text-6xl mt-4"
              style={{ letterSpacing: "-1.2px", lineHeight: 1, color: "#1a1a2e" }}
            >
              Four steps,{" "}
              <em className="italic" style={{ color: "#6b8f3c" }}>
                zero guesswork.
              </em>
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {process.map((p) => (
              <div
                key={p.n}
                className="p-8 rounded-2xl h-full"
                style={{
                  backgroundColor: "#f7f8f6",
                  border: "1px solid #e5e7eb",
                }}
              >
                <div
                  className="font-display text-5xl mb-6"
                  style={{ color: "#6b8f3c" }}
                >
                  {p.n}
                </div>
                <h3 className="font-display text-2xl mb-3" style={{ color: "#1a1a2e" }}>
                  {p.title}
                </h3>
                <p className="text-sm leading-relaxed" style={{ color: "#6b7280" }}>{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============== PROJECTS / TESTIMONIALS ============== */}
      <section
        id="projects"
        className="relative py-24 md:py-32 px-6"
        style={{ backgroundColor: "#f7f8f6" }}
      >
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl mb-16">
            <span className="text-xs uppercase tracking-[0.3em]" style={{ color: "#6b7280" }}>
              Verified projects
            </span>
            <h2
              className="font-display text-4xl md:text-6xl mt-4"
              style={{ letterSpacing: "-1.2px", lineHeight: 1, color: "#1a1a2e" }}
            >
              Trusted across{" "}
              <em className="italic" style={{ color: "#6b8f3c" }}>
                two states.
              </em>
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {projects.map((p) => (
              <div
                key={p.name}
                className="p-8 rounded-2xl flex flex-col"
                style={{
                  backgroundColor: "#ffffff",
                  border: "1px solid #e5e7eb",
                }}
              >
                <div className="text-xs uppercase tracking-widest" style={{ color: "#6b8f3c" }}>
                  {p.type}
                </div>
                <p className="font-display text-2xl mt-4 leading-snug" style={{ color: "#1a1a2e" }}>
                  “{p.quote}”
                </p>
                <div className="mt-auto pt-8">
                  <div className="font-medium" style={{ color: "#1a1a2e" }}>{p.name}</div>
                  <div className="text-xs" style={{ color: "#6b7280" }}>{p.location}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============== CONTACT ============== */}
      <section id="contact" className="relative py-24 md:py-32 px-6">
        <div className="max-w-5xl mx-auto text-center">
          <span className="text-xs uppercase tracking-[0.3em]" style={{ color: "#6b7280" }}>
            Get in touch
          </span>
          <h2
            className="font-display text-4xl md:text-7xl mt-4"
            style={{ letterSpacing: "-1.6px", lineHeight: 1, color: "#1a1a2e" }}
          >
            Let's shape your{" "}
            <em className="italic" style={{ color: "#6b8f3c" }}>
              green canvas.
            </em>
          </h2>
          <p className="mt-6 max-w-xl mx-auto" style={{ color: "#6b7280" }}>
            We respond to every enquiry within 24 hours with an initial
            assessment or quote.
          </p>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-14 text-left">
            {[
              {
                icon: Phone,
                label: "Phone / WhatsApp",
                value: "+91 98498 21628",
                href: "tel:+919849821628",
              },
              {
                icon: Mail,
                label: "Email",
                value: "Abitejenterprises@Gmail.com",
                href: "mailto:Abitejenterprises@gmail.com",
              },
              {
                icon: Clock,
                label: "Hours",
                value: "Mon–Sat · 9 AM – 7 PM",
              },
              {
                icon: MapPin,
                label: "Service Area",
                value: "Telangana & Andhra Pradesh",
              },
            ].map((c) => {
              const Wrap: any = c.href ? "a" : "div";
              return (
                <Wrap
                  key={c.label}
                  href={c.href}
                  className="p-6 rounded-2xl block transition-colors"
                  style={{
                    backgroundColor: "#f7f8f6",
                    border: "1px solid #e5e7eb",
                  }}
                >
                  <c.icon className="w-5 h-5 mb-3" style={{ color: "#6b8f3c" }} />
                  <div className="text-[10px] uppercase tracking-widest" style={{ color: "#6b7280" }}>
                    {c.label}
                  </div>
                  <div className="mt-1 text-sm break-words" style={{ color: "#1a1a2e" }}>
                    {c.value}
                  </div>
                </Wrap>
              );
            })}
          </div>

          <a
            href="tel:+919849821628"
            className="inline-block mt-14 rounded-full px-12 py-5 text-base transition-transform duration-200 hover:scale-[1.03]"
            style={{ backgroundColor: "#b9d77a", color: "#1a1a2e" }}
          >
            Call Now for a Free Consultation
          </a>
        </div>
      </section>

      {/* ============== FOOTER ============== */}
      <footer
        className="relative px-6 py-10 text-center text-xs"
        style={{
          borderTop: "1px solid #e5e7eb",
          backgroundColor: "#f7f8f6",
          color: "#6b7280",
        }}
      >
        © {new Date().getFullYear()} ABITEJ ENTERPRISES · Where nature meets
        craftsmanship.
      </footer>
    </div>
  );
}
