import type { Service } from "@/types";

interface ServiceCardProps {
  service: Service;
}

const materialIcons: Record<string, string> = {
  wood: "M4 2l4 4H4V2zM2 8h8v12H2V8z",
  acrylic: "M3 3h18v18H3V3zm2 2v14h14V5H5z",
  leather: "M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10 10-4.5 10-10S17.5 2 12 2z",
  paper: "M6 2h8l6 6v14H6V2zm8 0v6h6",
  fabric: "M2 4l4-2 4 2 4-2 4 2 4-2v18l-4 2-4-2-4 2-4-2-4 2V4z",
  metal: "M12 2L2 7v10l10 5 10-5V7L12 2z",
};

export default function ServiceCard({ service }: ServiceCardProps) {
  return (
    <div className="flex flex-col gap-4 rounded-xl border-l-4 border-copper-600 bg-white p-6 shadow-sm transition-shadow hover:shadow-md md:flex-row md:gap-6">
      {/* Material icon */}
      <div
        className="flex h-16 w-16 flex-shrink-0 items-center justify-center rounded-lg"
        style={{ background: service.placeholderGradient }}
      >
        <svg
          width="28"
          height="28"
          viewBox="0 0 24 24"
          fill="none"
          stroke="white"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d={materialIcons[service.materialType] || materialIcons.wood} />
        </svg>
      </div>

      {/* Content */}
      <div className="flex-1">
        <div className="mb-2 flex flex-wrap items-baseline gap-3">
          <h3 className="font-heading text-lg text-charcoal-900">
            {service.name}
          </h3>
          <span className="rounded-full bg-wood-100 px-2.5 py-0.5 text-xs font-medium text-wood-700">
            {service.materialType}
          </span>
        </div>

        <p className="mb-3 text-sm leading-relaxed text-charcoal-600">
          {service.description}
        </p>

        {/* Features */}
        <ul className="mb-4 grid gap-1.5 sm:grid-cols-2">
          {service.features.map((feature) => (
            <li
              key={feature}
              className="flex items-start gap-2 text-sm text-charcoal-700"
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="none"
                className="mt-0.5 flex-shrink-0 text-copper-600"
              >
                <path
                  d="M3 8l3 3 7-7"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              {feature}
            </li>
          ))}
        </ul>

        {/* Price and CTA */}
        <div className="flex flex-wrap items-center gap-4">
          {service.basePrice !== null ? (
            <span className="text-sm text-charcoal-600">
              From{" "}
              <span className="font-heading text-base text-charcoal-900">
                ${(service.basePrice / 100).toFixed(2)}
              </span>{" "}
              {service.priceUnit}
            </span>
          ) : (
            <span className="text-sm text-charcoal-600">
              Custom pricing available
            </span>
          )}
          <span className="text-xs text-charcoal-400">
            {service.turnaroundDays}
          </span>
          <button className="ml-auto rounded-lg border border-copper-600 px-4 py-2 text-sm font-medium text-copper-600 transition-colors hover:bg-copper-600 hover:text-cream">
            Request a Quote
          </button>
        </div>
      </div>
    </div>
  );
}
