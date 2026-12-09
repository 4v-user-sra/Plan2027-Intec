import { winsSectionData } from '../data';
import { FadeIn } from './FadeIn';
import { Award } from 'lucide-react';

export function WinsSection() {
  const { creatives, businessContext } = winsSectionData;

  return (
    <section
      id="vitorias-2026"
      className="py-24 md:py-32 px-6 md:px-14 bg-transparent text-brand-ivory border-b border-brand-gold/15"
    >
      <div className="max-w-6xl mx-auto">
        <FadeIn>
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-brand-gold mb-3">
            {winsSectionData.eyebrow}
          </p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold text-brand-ivory mb-4 text-balance">
            {winsSectionData.title}
          </h2>
          <p className="text-base md:text-lg text-brand-ivory/75 max-w-3xl leading-relaxed mb-14">
            {winsSectionData.subtitle}
          </p>
        </FadeIn>

        {/* 3 winning creatives & offers with visual bar indicators */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8 mb-10">
          {creatives.map((item, idx) => (
            <FadeIn
              key={item.id}
              delay={0.05 + idx * 0.06}
              className="bg-brand-surface/92 border border-brand-gold/25 rounded-[14px] p-7 flex flex-col justify-between"
            >
              <div>
                <div className="text-[11px] font-bold uppercase tracking-[0.18em] text-brand-gold mb-3">
                  {item.badge}
                </div>

                <div className="mb-5 pb-4 border-b border-brand-gold/15">
                  <div className="text-2xl font-heading font-bold text-brand-gold-light tabular-nums">
                    {item.visualStat}
                  </div>
                </div>

                <h3 className="text-xl font-heading font-bold text-brand-ivory mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-brand-ivory/75 leading-relaxed mb-5">
                  {item.offerTested}
                </p>

                {item.imageSrc && (
                  <div className="mb-6 rounded-[10px] border border-brand-gold/20 bg-brand-black/90 p-2 h-64 flex items-center justify-center overflow-hidden">
                    <img
                      src={item.imageSrc}
                      alt={item.imageAlt ?? item.title}
                      loading="lazy"
                      className="max-h-full max-w-full w-auto h-auto object-contain rounded-[6px]"
                    />
                  </div>
                )}

                {item.strategyHighlights && (
                  <div className="mb-6 rounded-[10px] border border-brand-gold/20 bg-brand-black/90 p-5 min-h-[16rem] flex flex-col justify-center space-y-3.5">
                    {item.strategyHighlights.map((point) => (
                      <div key={point.title} className="border-l-2 border-brand-gold/60 pl-3">
                        <div className="text-xs font-bold uppercase tracking-wider text-brand-gold-light mb-0.5">
                          {point.title}
                        </div>
                        <p className="text-xs text-brand-ivory/80 leading-relaxed">
                          {point.text}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="grid grid-cols-1 gap-2.5 pt-4 border-t border-brand-gold/15">
                {item.metrics.map((metric) => (
                  <div
                    key={metric.label}
                    className="flex items-baseline justify-between gap-3 text-sm"
                  >
                    <span className="text-xs text-brand-ivory/70">{metric.label}</span>
                    <span className="font-heading font-bold tabular-nums text-right text-brand-gold-light">
                      {metric.value}
                    </span>
                  </div>
                ))}
              </div>
            </FadeIn>
          ))}
        </div>

        {/* Next visual validations strip */}
        <FadeIn delay={0.18}>
          <div className="bg-brand-surface/92 border border-brand-gold/30 rounded-[16px] p-7 md:p-8">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-brand-gold mb-2">
              <Award className="w-4 h-4 text-brand-gold" />
              <span>{businessContext.eyebrow}</span>
            </div>
            <h3 className="text-xl font-heading font-bold text-brand-ivory mb-5">
              {businessContext.title}
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-5 border-t border-brand-gold/15">
              {businessContext.highlights.map((h) => (
                <div key={h.label}>
                  <div className="text-[11px] font-bold uppercase tracking-wider text-brand-gold/85 mb-1">
                    {h.label}
                  </div>
                  <div className="text-sm font-medium text-brand-gold-light leading-relaxed">
                    {h.value}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
