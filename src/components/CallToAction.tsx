import AnimateOnScroll from "./AnimateOnScroll";

export default function CallToAction() {
  return (
    <section id="contact" className="bg-charcoal-800 py-24">
      <div className="mx-auto max-w-4xl px-6 text-center">
        <AnimateOnScroll>
          <h2 className="mb-4 font-heading text-3xl text-wood-100 sm:text-4xl">
            Have Something Custom in Mind?
          </h2>
        </AnimateOnScroll>

        <AnimateOnScroll delay={100}>
          <p className="mx-auto mb-8 max-w-2xl leading-relaxed text-charcoal-400">
            Whether it&apos;s a personalized sign, a unique piece of wall art, or
            a batch of branded merchandise — we love bringing ideas to life. Send
            us your design or describe your vision, and we&apos;ll make it happen.
          </p>
        </AnimateOnScroll>

        <AnimateOnScroll delay={200}>
          <div className="mb-12 flex flex-wrap justify-center gap-6 text-sm text-wood-300">
            <div className="flex items-center gap-2">
              <svg
                width="18"
                height="18"
                viewBox="0 0 18 18"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                className="text-copper-400"
              >
                <path d="M3 9l4 4 8-8" />
              </svg>
              Custom designs welcome
            </div>
            <div className="flex items-center gap-2">
              <svg
                width="18"
                height="18"
                viewBox="0 0 18 18"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                className="text-copper-400"
              >
                <path d="M3 9l4 4 8-8" />
              </svg>
              Bulk order pricing
            </div>
            <div className="flex items-center gap-2">
              <svg
                width="18"
                height="18"
                viewBox="0 0 18 18"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                className="text-copper-400"
              >
                <path d="M3 9l4 4 8-8" />
              </svg>
              Free design consultation
            </div>
          </div>
        </AnimateOnScroll>

        <AnimateOnScroll delay={300}>
          <a
            href="mailto:hello@treecitylaser.com"
            className="inline-block rounded-lg bg-copper-600 px-8 py-3.5 text-sm font-semibold text-cream transition-all duration-150 hover:bg-copper-500 active:scale-95"
          >
            Get in Touch
          </a>
        </AnimateOnScroll>
      </div>
    </section>
  );
}
