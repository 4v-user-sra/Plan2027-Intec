import { performance2026Data } from '../data';
import { FadeIn } from './FadeIn';
import { AnimatedCounter } from './AnimatedCounter';
import { TrendingUp, Calendar } from 'lucide-react';

export function Results() {
  const { featuredRevenue, cards, milestonesSummary } = performance2026Data;

  return (
    <section
      id="performance-2026"
      className="py-24 md:py-32 px-6 md:px-14 bg-brand-surface/35 text-brand-ivory border-b border-brand-gold/15"
    >
      <div className="max-w-6xl mx-auto">
        <FadeIn>
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-brand-gold mb-3">
            {performance2026Data.eyebrow}
          </p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold text-brand-ivory mb-4 text-balance">
            {performance2026Data.title}
          </h2>
          <p className="text-base md:text-lg text-brand-ivory/75 max-w-3xl leading-relaxed mb-12">
            {performance2026Data.subtitle}
          </p>
        </FadeIn>

        {/* Highlight card: Large animated revenue on left + funnel & channel note on right */}
        <FadeIn delay={0.05} className="mb-8">
          <div className="bg-brand-black/92 border border-brand-gold/35 rounded-[16px] p-8 md:p-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-brand-gold mb-3">
                  <TrendingUp className="w-4 h-4 text-v4-red" />
                  <span>{featuredRevenue.eyebrow}</span>
                </div>

                <div className="text-5xl sm:text-6xl md:text-7xl font-heading font-bold text-brand-gold-light tracking-tight tabular-nums mb-3">
                  <AnimatedCounter
                    value={featuredRevenue.numericValue}
                    decimals={featuredRevenue.decimals}
                    prefix={featuredRevenue.prefix}
                    suffix={featuredRevenue.suffix}
                  />
                </div>

                <p className="text-sm md:text-base text-brand-ivory/85 font-medium mb-3">
                  {featuredRevenue.unitNote}
                </p>

                <p className="text-xs font-medium text-brand-gold/90">
                  {featuredRevenue.highlightTag}
                </p>
              </div>

              <div className="lg:col-span-5 space-y-4 lg:border-l lg:border-brand-gold/20 lg:pl-8 pt-6 lg:pt-0 border-t lg:border-t-0 border-brand-gold/15">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-brand-gold">
                  <Calendar className="w-4 h-4 text-brand-gold" />
                  <span>{featuredRevenue.contextTitle}</span>
                </div>
                <div className="space-y-1.5 text-sm text-brand-ivory/90 font-medium tabular-nums">
                  <p>{featuredRevenue.startDate}</p>
                  <p className="text-brand-gold-light">{featuredRevenue.periodRange}</p>
                </div>
                <p className="text-xs text-brand-ivory/70 leading-relaxed pt-3 border-t border-brand-gold/15">
                  {featuredRevenue.attributionNote}
                </p>
              </div>
            </div>
          </div>
        </FadeIn>

        {/* 6 aligned side-by-side performance squares */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4 md:gap-5">
          {cards.map((card, idx) => (
            <FadeIn
              key={card.label}
              delay={0.07 + idx * 0.04}
              className="bg-brand-black/92 border border-brand-gold/25 rounded-[14px] p-5 flex flex-col justify-between"
            >
              <div>
                <div className="text-[11px] font-bold uppercase tracking-wider text-brand-gold/85 mb-2">
                  {card.label}
                </div>
                <div className="text-xl sm:text-2xl font-heading font-bold text-brand-gold-light tabular-nums mb-2">
                  {card.value}
                </div>
              </div>
              <p className="text-xs text-brand-ivory/70 leading-relaxed pt-3 border-t border-brand-gold/10">
                {card.detail}
              </p>
            </FadeIn>
          ))}
        </div>

        <FadeIn delay={0.18}>
          <p className="mt-6 text-xs text-brand-ivory/75 leading-relaxed">
            {milestonesSummary}
          </p>
        </FadeIn>
      </div>
    </section>
  );
}
