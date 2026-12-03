import {
  ArrowRight,
  CheckCircle2,
  Flame,
  Layers,
  ShieldCheck,
  Trees,
  Waves,
  Sparkles,
  Radar,
} from 'lucide-react';
import type { SiteContent } from '../data/content';

interface SolutionsAndServicesProps {
  solutions: SiteContent['solutions'];
  services: SiteContent['services'];
  valueProps: SiteContent['valueProps'];
}

const SERVICE_ICONS: Record<string, typeof Layers> = {
  lulc: Layers,
  carbon: Trees,
  fire: Flame,
  flood: Waves,
};

const VALUE_ICONS = [Sparkles, Layers, Radar];

export function SolutionsAndServices({
  solutions,
  services,
  valueProps,
}: SolutionsAndServicesProps) {
  return (
    <>
      {/* SECTION 1: Solutions Overview (#062122) */}
      <section id="solutions" className="border-b border-hairline bg-[#062122] py-20 lg:py-28">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-6">
            <span className="text-xs font-semibold tracking-[0.18em] text-[#9EFF34]">
              {solutions.eyebrow}
            </span>
            <h2 className="mt-3 text-3xl text-[#F4E0D9] sm:text-4xl lg:text-5xl">
              {solutions.title}
            </h2>
            <p className="mt-5 text-base leading-relaxed text-[#F4E0D9]/85">{solutions.intro}</p>

            <ul className="mt-7 space-y-3.5">
              {solutions.bullets.map((bullet) => (
                <li key={bullet} className="flex items-start gap-3 text-sm sm:text-base">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#9EFF34]" />
                  <span className="text-[#F4E0D9]/90">{bullet}</span>
                </li>
              ))}
            </ul>

            <div className="mt-9">
              <a
                href="#team"
                className="inline-flex items-center gap-2 rounded-full bg-[#9EFF34] px-7 py-3 text-sm font-semibold text-[#062122] transition-all hover:bg-[#F4E0D9]"
              >
                {solutions.cta}
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative overflow-hidden rounded-2xl border border-hairline bg-[#041617] p-3">
              <div className="relative aspect-[4/3] overflow-hidden rounded-xl">
                <img
                  src="/images/earth-globe.jpg"
                  alt="Earth from low orbit"
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                />
                {/* Crosshair corner HUD accents */}
                <div className="pointer-events-none absolute top-3 left-3 h-4 w-4 border-t-2 border-l-2 border-[#9EFF34]/80" />
                <div className="pointer-events-none absolute top-3 right-3 h-4 w-4 border-t-2 border-r-2 border-[#9EFF34]/80" />
                <div className="pointer-events-none absolute bottom-3 left-3 h-4 w-4 border-b-2 border-l-2 border-[#9EFF34]/80" />
                <div className="pointer-events-none absolute bottom-3 right-3 h-4 w-4 border-b-2 border-r-2 border-[#9EFF34]/80" />
              </div>
              <div className="mt-3 flex items-center justify-between px-2 pb-1 text-[11px] tracking-widest text-[#F4E0D9]/70">
                <span>{solutions.globeCaption}</span>
                <span className="text-[#9EFF34]">WGS84 · EPSG:4326</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: Core Services (#1a5354) */}
      <section id="services" className="border-b border-hairline bg-[#1a5354] py-20 lg:py-28">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          {/* Left Sticky Header */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <span className="text-xs font-semibold tracking-[0.18em] text-[#9EFF34]">
                {services.eyebrow}
              </span>
              <h2 className="mt-3 text-3xl text-[#F4E0D9] sm:text-4xl lg:text-5xl">
                {services.title}
              </h2>
              <p className="mt-5 text-base leading-relaxed text-[#F4E0D9]/85">
                {services.subtitle}
              </p>

              <div className="mt-8 rounded-xl border border-hairline bg-[#062122]/45 p-5">
                <div className="flex items-center gap-2 text-xs font-semibold tracking-widest text-[#9EFF34]">
                  <ShieldCheck className="h-4 w-4" />
                  STACK & RIGOR
                </div>
                <p className="mt-2 text-sm text-[#F4E0D9]/85">
                  Google Earth Engine · Python · R · QGIS · Sentinel · Landsat · GEDI LiDAR · SAR
                </p>
              </div>
            </div>
          </div>

          {/* Right Services Stack */}
          <div className="space-y-5 lg:col-span-7">
            {services.items.map((item) => {
              const Icon = SERVICE_ICONS[item.id] ?? Layers;
              return (
                <article
                  key={item.id}
                  className="group rounded-2xl border border-hairline bg-[#062122]/35 p-6 transition-all duration-300 hover:border-[#9EFF34]/70 hover:bg-[#062122]/60 sm:p-7"
                >
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div className="flex items-center gap-3.5">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#9EFF34]/40 bg-[#062122] text-[#9EFF34] transition-transform duration-300 group-hover:scale-105">
                        <Icon className="h-5 w-5" />
                      </div>
                      <div>
                        <span className="text-[11px] font-semibold tracking-widest text-[#B6FF67]">
                          {item.code}
                        </span>
                        <h3 className="text-xl text-[#F4E0D9] sm:text-2xl">{item.title}</h3>
                      </div>
                    </div>
                    <span className="rounded-full border border-hairline bg-[#1a5354]/60 px-3 py-1 text-xs text-[#F4E0D9]/90">
                      {item.sensors}
                    </span>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-[#F4E0D9]/85 sm:text-base">
                    {item.description}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {item.deliverables.map((del) => (
                      <span
                        key={del}
                        className="rounded-md border border-[#F4E0D9]/20 bg-[#062122]/70 px-2.5 py-1 text-xs text-[#F4E0D9]/90"
                      >
                        + {del}
                      </span>
                    ))}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 3: Value Propositions (#062122) */}
      <section className="border-b border-hairline bg-[#062122] py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <span className="text-xs font-semibold tracking-[0.18em] text-[#9EFF34]">
              {valueProps.eyebrow}
            </span>
            <h2 className="mt-3 text-3xl text-[#F4E0D9] sm:text-4xl lg:text-5xl">
              {valueProps.title}
            </h2>
            <p className="mt-4 text-base text-[#F4E0D9]/80">{valueProps.subtitle}</p>
          </div>

          <div className="mt-14 grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
            {/* Left Satellite Coastal Image */}
            <div className="overflow-hidden rounded-2xl border border-hairline bg-[#041617] p-3 lg:col-span-5">
              <div className="relative h-full min-h-[300px] overflow-hidden rounded-xl">
                <img
                  src="/images/coastal-mangroves.jpg"
                  alt="Coastal mangrove delta satellite view"
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#062122]/90 via-[#062122]/30 to-transparent p-4">
                  <span className="text-xs font-semibold tracking-widest text-[#9EFF34]">
                    SENTINEL-2 · DELTA & MANGROVE
                  </span>
                </div>
              </div>
            </div>

            {/* Right 3 Value Cards */}
            <div className="flex flex-col justify-between gap-5 lg:col-span-7">
              {valueProps.cards.map((card, idx) => {
                const Icon = VALUE_ICONS[idx % VALUE_ICONS.length];
                return (
                  <div
                    key={card.title}
                    className="rounded-2xl border border-hairline bg-[#1a5354]/22 p-6 transition-all hover:border-[#9EFF34]/65 hover:bg-[#1a5354]/38"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#9EFF34]/15 text-[#9EFF34]">
                          <Icon className="h-5 w-5" />
                        </div>
                        <h3 className="text-xl text-[#F4E0D9]">{card.title}</h3>
                      </div>
                      <span className="rounded-full border border-[#9EFF34]/35 bg-[#062122] px-3 py-1 text-xs font-semibold text-[#B6FF67]">
                        {card.metric}
                      </span>
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-[#F4E0D9]/85 sm:text-base">
                      {card.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
