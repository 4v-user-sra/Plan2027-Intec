import { winsSectionData } from '../data';
import { FadeIn } from './FadeIn';
import { Award, Flame } from 'lucide-react';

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

        {/* 3 winning creatives & offers */}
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

                {/* Highlight frame for winning format/context */}
                <div className="mb-5 rounded-[10px] border border-brand-gold/30 bg-brand-black/75 p-5 flex flex-col items-center justify-center text-center min-h-[110px]">
                  <Flame className="w-5 h-5 text-brand-gold/80 mb-2" />
                  <span className="text-xs font-medium text-brand-ivory/80 leading-relaxed">
                    {item.visualHighlight}
                  </span>
                </div>

                <h3 className="text-xl font-heading font-bold text-brand-ivory mb-2.5">
                  {item.title}
                </h3>
                <p className="text-sm text-brand-ivory/80 leading-relaxed mb-6">
                  {item.offerTested}
                </p>
              </div>

              <div className="grid grid-cols-1 gap-3 pt-4 border-t border-brand-gold/15">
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

        {/* Business context & own-channel protection card */}
        <FadeIn delay={0.18}>
          <div className="bg-brand-surface/92 border border-brand-gold/35 rounded-[16px] p-7 md:p-9">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-brand-gold mb-2">
              <Award className="w-4 h-4 text-v4-red" />
              <span>{businessContext.eyebrow}</span>
            </div>
            <h3 className="text-2xl font-heading font-bold text-brand-ivory mb-3">
              {businessContext.title}
            </h3>
            <p className="text-sm md:text-base text-brand-ivory/80 leading-relaxed max-w-4xl mb-6">
              {businessContext.description}
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-5 border-t border-brand-gold/15">
              {businessContext.highlights.map((h) => (
                <div key={h.label}>
                  <div className="text-[11px] font-bold uppercase tracking-wider text-brand-gold/80 mb-1.5">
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
