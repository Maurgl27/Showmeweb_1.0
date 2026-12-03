import { ArrowRight, Compass, Layers } from 'lucide-react';
import type { SiteContent } from '../data/content';

interface HeroProps {
  t: SiteContent['hero'];
}

export function Hero({ t }: HeroProps) {
  return (
    <section
      id="top"
      className="relative flex min-h-[88vh] flex-col justify-between overflow-hidden border-b border-hairline bg-[#062122]"
    >
      {/* Full-bleed satellite backdrop */}
      <div className="pointer-events-none absolute inset-0 z-0">
        <img
          src="/images/portfolio-flood-carbon.jpg"
          alt=""
          className="h-full w-full object-cover object-center opacity-70 scale-[1.01]"
        />
        <div className="absolute inset-0 bg-gradient-to-tr from-[#062122]/95 via-[#062122]/65 to-[#1a5354]/45" />
        <div className="geo-grid-bg absolute inset-0 opacity-60" />
      </div>

      {/* Main Content */}
      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col justify-between px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        {/* Top row: Badge left, subheadline right (homage to original showmewhere.com layout) */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-start">
          <div className="inline-flex w-fit items-center gap-2.5 rounded-full border border-[#9EFF34]/40 bg-[#062122]/75 px-3.5 py-1.5 text-xs font-medium tracking-wider text-[#B6FF67] backdrop-blur-sm">
            <span className="h-2 w-2 rounded-full bg-[#9EFF34] animate-orbit-pulse" />
            {t.badge}
          </div>

          <p className="max-w-md text-sm leading-relaxed text-[#F4E0D9]/95 sm:text-base lg:text-right">
            {t.subheadline}
          </p>
        </div>

        {/* Bottom-left Hero Headline & CTAs */}
        <div className="mt-14 max-w-3xl lg:mt-20">
          <h1 className="animate-fade-up text-4xl font-semibold text-[#F4E0D9] sm:text-5xl lg:text-[3.75rem]">
            {t.headline}
          </h1>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#services"
              className="inline-flex items-center gap-2 rounded-full bg-[#F4E0D9] px-7 py-3.5 text-sm font-semibold text-[#062122] shadow-lg transition-all hover:bg-[#9EFF34] hover:text-[#062122]"
            >
              {t.ctaPrimary}
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="#portfolio"
              className="inline-flex items-center gap-2 rounded-full border border-[#F4E0D9]/55 bg-[#062122]/65 px-7 py-3.5 text-sm font-medium text-[#F4E0D9] backdrop-blur-sm transition-all hover:border-[#9EFF34] hover:text-[#9EFF34]"
            >
              <Layers className="h-4 w-4 text-[#9EFF34]" />
              {t.ctaSecondary}
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Orbital Telemetry Bar */}
      <div className="relative z-10 border-t border-hairline bg-[#062122]/85 backdrop-blur-md">
        <div className="mx-auto grid max-w-7xl grid-cols-1 divide-y divide-[#F4E0D9]/15 px-4 sm:grid-cols-3 sm:divide-x sm:divide-y-0 sm:px-6 lg:px-8">
          {t.telemetry.map((item) => (
            <div key={item.label} className="flex items-center gap-3 py-4 sm:px-5 first:sm:pl-0">
              <Compass className="h-4 w-4 shrink-0 text-[#9EFF34]" />
              <div className="min-w-0">
                <div className="text-[11px] tracking-widest text-[#F4E0D9]/60">{item.label}</div>
                <div className="truncate text-sm font-medium text-[#F4E0D9]">{item.value}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
