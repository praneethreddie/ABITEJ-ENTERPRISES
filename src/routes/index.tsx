import { createFileRoute } from "@tanstack/react-router";
import HeroVideo from "@/components/HeroVideo";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "Aethera — Beyond silence, we build the eternal." },
      {
        name: "description",
        content:
          "Aethera builds digital havens for brilliant minds, fearless makers, and thoughtful souls.",
      },
    ],
  }),
});

const navItems = [
  { label: "Home", active: true },
  { label: "Studio" },
  { label: "About" },
  { label: "Journal" },
  { label: "Reach Us" },
];

function Index() {
  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-white font-body">
      <HeroVideo />

      {/* Navigation */}
      <nav className="relative z-10">
        <div className="max-w-7xl mx-auto flex justify-between items-center px-8 py-6">
          <a
            href="/"
            className="font-display text-3xl tracking-tight"
            style={{ color: "#000000" }}
          >
            Aethera<sup className="text-xs">®</sup>
          </a>

          <ul className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <li key={item.label}>
                <a
                  href="#"
                  className="text-sm transition-colors hover:opacity-70"
                  style={{ color: item.active ? "#000000" : "#6F6F6F" }}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <button
            className="rounded-full px-6 py-2.5 text-sm transition-transform duration-200 hover:scale-[1.03]"
            style={{ backgroundColor: "#000000", color: "#FFFFFF" }}
          >
            Begin Journey
          </button>
        </div>
      </nav>

      {/* Hero */}
      <section
        className="relative z-10 flex flex-col items-center justify-center text-center px-6 pb-40"
        style={{ paddingTop: "calc(8rem - 75px)" }}
      >
        <h1
          className="font-display font-normal text-5xl sm:text-7xl md:text-8xl max-w-7xl animate-fade-rise"
          style={{
            color: "#000000",
            lineHeight: 0.95,
            letterSpacing: "-2.46px",
          }}
        >
          Beyond{" "}
          <em className="italic" style={{ color: "#6F6F6F" }}>
            silence,
          </em>{" "}
          we build{" "}
          <em className="italic" style={{ color: "#6F6F6F" }}>
            the eternal.
          </em>
        </h1>

        <p
          className="text-base sm:text-lg max-w-2xl mt-8 leading-relaxed animate-fade-rise-delay"
          style={{ color: "#6F6F6F" }}
        >
          Building platforms for brilliant minds, fearless makers, and thoughtful
          souls. Through the noise, we craft digital havens for deep work and
          pure flows.
        </p>

        <button
          className="rounded-full px-14 py-5 text-base mt-12 transition-transform duration-200 hover:scale-[1.03] animate-fade-rise-delay-2"
          style={{ backgroundColor: "#000000", color: "#FFFFFF" }}
        >
          Begin Journey
        </button>
      </section>
    </div>
  );
}
