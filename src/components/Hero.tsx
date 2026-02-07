import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden">
      {/* Layered background */}
      <div className="absolute inset-0 bg-charcoal-900" />
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at 30% 50%, rgba(107, 66, 38, 0.3) 0%, transparent 60%), radial-gradient(ellipse at 70% 80%, rgba(184, 115, 51, 0.15) 0%, transparent 50%)",
        }}
      />
      {/* Subtle texture overlay */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(90deg, #D4A574 0px, transparent 1px, transparent 40px), repeating-linear-gradient(0deg, #D4A574 0px, transparent 1px, transparent 80px)",
        }}
      />

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-4xl px-6 text-center">
        <h1
          className="animate-fade-in-up mb-6 font-heading text-5xl leading-tight text-wood-100 sm:text-6xl md:text-7xl"
        >
          Precision Craftsmanship,
          <br />
          <span className="text-copper-400">Natural Beauty</span>
        </h1>

        <p
          className="animate-fade-in-up mx-auto mb-10 max-w-xl text-lg leading-relaxed text-wood-300 sm:text-xl"
          style={{ animationDelay: "150ms" }}
        >
          Laser-cut signs, wall art, and custom pieces crafted from quality
          materials in our workshop. Where technology meets artistry.
        </p>

        <div
          className="animate-fade-in-up flex flex-col items-center gap-4 sm:flex-row sm:justify-center"
          style={{ animationDelay: "300ms" }}
        >
          <Link
            href="/shop"
            className="rounded-lg bg-copper-600 px-8 py-3.5 text-sm font-semibold text-cream transition-all duration-150 hover:bg-copper-500 active:scale-95"
          >
            Browse Our Work
          </Link>
          <Link
            href="#contact"
            className="rounded-lg border border-wood-400 px-8 py-3.5 text-sm font-semibold text-wood-200 transition-all duration-150 hover:border-copper-400 hover:text-copper-400"
          >
            Custom Orders
          </Link>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2">
        <div className="flex animate-bounce flex-col items-center gap-1">
          <span className="text-xs tracking-widest text-wood-500 uppercase">
            Scroll
          </span>
          <svg
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="none"
            stroke="currentColor"
            className="text-wood-500"
            strokeWidth="1.5"
          >
            <path d="M4 6l4 4 4-4" />
          </svg>
        </div>
      </div>
    </section>
  );
}
