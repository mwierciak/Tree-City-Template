import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-charcoal-900 text-wood-200">
      <div className="mx-auto max-w-6xl px-6 py-16">
        <div className="grid gap-12 md:grid-cols-3">
          {/* About */}
          <div>
            <h3 className="mb-4 font-heading text-lg text-wood-100">
              Tree City Laser
            </h3>
            <p className="text-sm leading-relaxed text-charcoal-400">
              Precision laser cutting and engraving from our workshop to your
              home. Every piece is crafted with care using quality materials and
              meticulous attention to detail.
            </p>
          </div>

          {/* Links */}
          <div>
            <h3 className="mb-4 font-heading text-lg text-wood-100">
              Quick Links
            </h3>
            <ul className="flex flex-col gap-2.5">
              <li>
                <Link
                  href="/"
                  className="text-sm text-charcoal-400 transition-colors hover:text-copper-400"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/shop"
                  className="text-sm text-charcoal-400 transition-colors hover:text-copper-400"
                >
                  Shop
                </Link>
              </li>
              <li>
                <Link
                  href="#contact"
                  className="text-sm text-charcoal-400 transition-colors hover:text-copper-400"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-4 font-heading text-lg text-wood-100">
              Get in Touch
            </h3>
            <ul className="flex flex-col gap-2.5 text-sm text-charcoal-400">
              <li>hello@treecitylaser.com</li>
              <li>(555) 123-4567</li>
              <li>Mon — Fri, 9am — 5pm</li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 border-t border-charcoal-700 pt-6 text-center">
          <p className="text-xs text-charcoal-600">
            &copy; {new Date().getFullYear()} Tree City Laser. Powered by
            passion and precision.
          </p>
        </div>
      </div>
    </footer>
  );
}
