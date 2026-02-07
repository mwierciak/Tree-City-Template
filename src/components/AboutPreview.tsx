import AnimateOnScroll from "./AnimateOnScroll";

export default function AboutPreview() {
  return (
    <section className="bg-cream py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid items-center gap-12 md:grid-cols-2">
          {/* Image placeholder */}
          <AnimateOnScroll>
            <div
              className="aspect-[4/3] rounded-xl"
              style={{
                background:
                  "linear-gradient(145deg, #3D2B1F 0%, #6B4226 40%, #A0845C 100%)",
              }}
            />
          </AnimateOnScroll>

          {/* Text */}
          <AnimateOnScroll delay={150}>
            <div>
              <div className="mb-6 h-0.5 w-12 bg-copper-600" />
              <h2 className="mb-6 font-heading text-3xl text-charcoal-900 sm:text-4xl">
                Crafted With Care
              </h2>
              <p className="mb-4 leading-relaxed text-charcoal-600">
                At Tree City Laser, every piece begins with intention. We
                combine the precision of modern laser technology with the warmth
                of traditional craftsmanship to create pieces that feel both
                refined and handmade.
              </p>
              <p className="mb-6 leading-relaxed text-charcoal-600">
                From Baltic birch signage to intricate wall art, we work with
                quality materials sourced for their beauty and durability. Each
                cut, each engrave, each finish is considered — because the
                details are what make a piece worth keeping.
              </p>
              <div className="flex gap-8">
                <div>
                  <p className="font-heading text-2xl text-copper-600">500+</p>
                  <p className="text-sm text-charcoal-400">Pieces Crafted</p>
                </div>
                <div>
                  <p className="font-heading text-2xl text-copper-600">6</p>
                  <p className="text-sm text-charcoal-400">Material Types</p>
                </div>
                <div>
                  <p className="font-heading text-2xl text-copper-600">0.1mm</p>
                  <p className="text-sm text-charcoal-400">Precision</p>
                </div>
              </div>
            </div>
          </AnimateOnScroll>
        </div>
      </div>
    </section>
  );
}
