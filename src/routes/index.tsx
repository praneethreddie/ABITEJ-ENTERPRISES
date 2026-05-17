import { createFileRoute } from "@tanstack/react-router";
import HeroVideo from "@/components/HeroVideo";
import {
  Sprout,
  Flower2,
  Droplets,
  TreePine,
  Scissors,
  Trees,
  Phone,
  Mail,
  Clock,
  MapPin,
  CheckCircle2,
  Award,
  Users,
  Sparkles,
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

const services = [
  {
    icon: Sprout,
    title: "Landscape Development",
    desc: "End-to-end ground engineering — site assessment, soil prep, land grading, installation & long-term maintenance.",
  },
  {
    icon: Flower2,
    title: "Garden Design & Planting",
    desc: "From traditional Indian gardens to lush tropical retreats — custom designs, seasonal schemes & structural beds.",
  },
  {
    icon: Droplets,
    title: "Irrigation & Sprinklers",
    desc: "Smart hydraulic layouts, drip lines, automated pop-up sprinklers & timer programming for water efficiency.",
  },
  {
    icon: TreePine,
    title: "Plant & Tree Supply",
    desc: "Bulk B2B and residential botanical logistics — native & exotic species sourced from trusted nurseries.",
  },
  {
    icon: Scissors,
    title: "Lawn Mowing & Maintenance",
    desc: "Scheduled mowing, edge trimming, fertilization, weed control, soil aeration and overseeding.",
  },
  {
    icon: Trees,
    title: "Tree Trimming & Removal",
    desc: "Crown shaping, structural pruning, hazardous deadwood removal, felling and clean stump grinding.",
  },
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
  return (
    <div className="relative w-full font-body" style={{ backgroundColor: "#0b1410", color: "#eef3ee" }}>
      {/* ============== HERO ============== */}
      <section
        id="home"
        className="relative min-h-screen w-full overflow-hidden"
      >
        <HeroVideo />

        {/* Navigation */}
        <nav className="relative z-10">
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

            <a
              href="#contact"
              className="rounded-full px-5 py-2.5 text-sm font-medium transition-transform duration-200 hover:scale-[1.03]"
              style={{ backgroundColor: "#b9d77a", color: "#0b1410" }}
            >
              Free Consultation
            </a>
          </div>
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
            style={{ lineHeight: 0.95, letterSpacing: "-2.46px" }}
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
              style={{ backgroundColor: "#b9d77a", color: "#0b1410" }}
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
      <section className="relative z-10 py-16 md:py-20 px-6" style={{ backgroundColor: "#0f1c16" }}>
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
                style={{ color: "#b9d77a" }}
              >
                {s.v}
              </div>
              <div className="mt-2 text-sm uppercase tracking-widest text-white/60">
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
            <span className="text-xs uppercase tracking-[0.3em] text-white/50">
              What we do
            </span>
            <h2
              className="font-display text-4xl md:text-6xl mt-4 text-white"
              style={{ letterSpacing: "-1.2px", lineHeight: 1 }}
            >
              Six disciplines.{" "}
              <em className="italic" style={{ color: "#b9d77a" }}>
                One green vision.
              </em>
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((s) => (
              <div
                key={s.title}
                className="group p-8 rounded-2xl transition-all hover:-translate-y-1"
                style={{
                  backgroundColor: "#0f1c16",
                  border: "1px solid rgba(255,255,255,0.08)",
                }}
              >
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center mb-6"
                  style={{ backgroundColor: "rgba(185,215,122,0.15)" }}
                >
                  <s.icon className="w-6 h-6" style={{ color: "#b9d77a" }} />
                </div>
                <h3 className="font-display text-2xl text-white mb-3">
                  {s.title}
                </h3>
                <p className="text-sm leading-relaxed text-white/65">
                  {s.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============== ABOUT ============== */}
      <section
        id="about"
        className="relative py-24 md:py-32 px-6"
        style={{ backgroundColor: "#0f1c16" }}
      >
        <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <span className="text-xs uppercase tracking-[0.3em] text-white/50">
              Our story
            </span>
            <h2
              className="font-display text-4xl md:text-6xl mt-4 text-white"
              style={{ letterSpacing: "-1.2px", lineHeight: 1 }}
            >
              Engineered green,{" "}
              <em className="italic" style={{ color: "#b9d77a" }}>
                since 2005.
              </em>
            </h2>
            <p className="mt-6 text-white/70 leading-relaxed">
              Founded by <strong className="text-white">KML Reddy</strong>,
              ABITEJ ENTERPRISES has been the trusted landscape development
              partner for residences, commercial campuses and farmhouses across
              Telangana and Andhra Pradesh. Backed by a Head Horticulturist and
              a certified Irrigation Engineer, every project is delivered with
              precision and care.
            </p>
            <blockquote
              className="mt-8 pl-6 italic font-display text-2xl text-white/90"
              style={{ borderLeft: "2px solid #b9d77a" }}
            >
              “Quality is not just what we deliver — it is who we are. Every
              project is a promise kept.”
              <footer className="not-italic text-sm text-white/50 mt-3 font-body">
                — KML Reddy, Founder & Director
              </footer>
            </blockquote>
          </div>

          <div className="grid grid-cols-2 gap-5">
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
                  backgroundColor: "#0b1410",
                  border: "1px solid rgba(255,255,255,0.08)",
                }}
              >
                <c.icon className="w-6 h-6 mb-4" style={{ color: "#b9d77a" }} />
                <div className="font-display text-xl text-white">{c.t}</div>
                <div className="text-xs text-white/55 mt-1">{c.d}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============== PROCESS ============== */}
      <section id="process" className="relative py-24 md:py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl mb-16">
            <span className="text-xs uppercase tracking-[0.3em] text-white/50">
              How we work
            </span>
            <h2
              className="font-display text-4xl md:text-6xl mt-4 text-white"
              style={{ letterSpacing: "-1.2px", lineHeight: 1 }}
            >
              Four steps,{" "}
              <em className="italic" style={{ color: "#b9d77a" }}>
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
                  backgroundColor: "#0f1c16",
                  border: "1px solid rgba(255,255,255,0.08)",
                }}
              >
                <div
                  className="font-display text-5xl mb-6"
                  style={{ color: "#b9d77a" }}
                >
                  {p.n}
                </div>
                <h3 className="font-display text-2xl text-white mb-3">
                  {p.title}
                </h3>
                <p className="text-sm text-white/65 leading-relaxed">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============== PROJECTS / TESTIMONIALS ============== */}
      <section
        id="projects"
        className="relative py-24 md:py-32 px-6"
        style={{ backgroundColor: "#0f1c16" }}
      >
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl mb-16">
            <span className="text-xs uppercase tracking-[0.3em] text-white/50">
              Verified projects
            </span>
            <h2
              className="font-display text-4xl md:text-6xl mt-4 text-white"
              style={{ letterSpacing: "-1.2px", lineHeight: 1 }}
            >
              Trusted across{" "}
              <em className="italic" style={{ color: "#b9d77a" }}>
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
                  backgroundColor: "#0b1410",
                  border: "1px solid rgba(255,255,255,0.08)",
                }}
              >
                <div className="text-xs uppercase tracking-widest" style={{ color: "#b9d77a" }}>
                  {p.type}
                </div>
                <p className="font-display text-2xl text-white mt-4 leading-snug">
                  “{p.quote}”
                </p>
                <div className="mt-auto pt-8">
                  <div className="text-white font-medium">{p.name}</div>
                  <div className="text-xs text-white/55">{p.location}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============== CONTACT ============== */}
      <section id="contact" className="relative py-24 md:py-32 px-6">
        <div className="max-w-5xl mx-auto text-center">
          <span className="text-xs uppercase tracking-[0.3em] text-white/50">
            Get in touch
          </span>
          <h2
            className="font-display text-4xl md:text-7xl mt-4 text-white"
            style={{ letterSpacing: "-1.6px", lineHeight: 1 }}
          >
            Let's shape your{" "}
            <em className="italic" style={{ color: "#b9d77a" }}>
              green canvas.
            </em>
          </h2>
          <p className="mt-6 text-white/70 max-w-xl mx-auto">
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
                  className="p-6 rounded-2xl block transition-colors hover:bg-white/[0.03]"
                  style={{
                    backgroundColor: "#0f1c16",
                    border: "1px solid rgba(255,255,255,0.08)",
                  }}
                >
                  <c.icon className="w-5 h-5 mb-3" style={{ color: "#b9d77a" }} />
                  <div className="text-[10px] uppercase tracking-widest text-white/50">
                    {c.label}
                  </div>
                  <div className="text-white mt-1 text-sm break-words">
                    {c.value}
                  </div>
                </Wrap>
              );
            })}
          </div>

          <a
            href="tel:+919849821628"
            className="inline-block mt-14 rounded-full px-12 py-5 text-base transition-transform duration-200 hover:scale-[1.03]"
            style={{ backgroundColor: "#b9d77a", color: "#0b1410" }}
          >
            Call Now for a Free Consultation
          </a>
        </div>
      </section>

      {/* ============== FOOTER ============== */}
      <footer
        className="relative px-6 py-10 text-center text-xs text-white/50"
        style={{
          borderTop: "1px solid rgba(255,255,255,0.08)",
          backgroundColor: "#0b1410",
        }}
      >
        © {new Date().getFullYear()} ABITEJ ENTERPRISES · Where nature meets
        craftsmanship.
      </footer>
    </div>
  );
}
