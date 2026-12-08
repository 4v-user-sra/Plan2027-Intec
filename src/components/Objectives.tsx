import { goals2027Data } from '../data';
import { FadeIn } from './FadeIn';
import { AnimatedCounter } from './AnimatedCounter';
import { Target, Lightbulb, CalendarDays } from 'lucide-react';

export function Objectives() {
  const {
    expansion,
    pillars,
    seasonalityEyebrow,
    seasonalityTitle,
    seasonalityBullets,
    newIdeasTitle,
    newIdeas
  } = goals2027Data;

  return (
    <section
      id="metas-2027"
      className="py-24 md:py-32 px-6 md:px-14 bg-brand-surface/35 text-brand-ivory border-b border-brand-gold/15"
    >
      <div className="max-w-6xl mx-auto">
        <FadeIn>
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-brand-gold mb-3">
            {goals2027Data.eyebrow}
          </p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold text-brand-ivory mb-12 text-balance">
            {goals2027Data.title}
          </h2>
        </FadeIn>

        {/* Expansion Goal Card */}
        <FadeIn delay={0.05} className="mb-10">
          <div className="bg-brand-black/92 border border-brand-gold/40 rounded-[16px] p-8 md:p-11">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-brand-gold mb-3">
                  <Target className="w-4 h-4 text-v4-red" />
                  <span>Meta 2027 · Arujá (Mensal) &amp; Grupo (Anual)</span>
                </div>

                <div className="flex flex-wrap items-baseline gap-x-4 gap-y-2 mb-5">
                  <span className="text-4xl sm:text-6xl font-heading font-bold text-brand-gold-light tracking-tight tabular-nums">
                    <AnimatedCounter value={expansion.numericTarget} prefix="R$ " suffix=" mil/mês" />
                  </span>
                  <span className="text-sm md:text-base font-bold text-brand-gold uppercase tracking-wider tabular-nums">
                    ({expansion.delta})
                  </span>
                </div>

                <div>
                  <div className="flex justify-between text-xs text-brand-ivory/70 mb-2 tabular-nums">
                    <span>Base atual: {expansion.current}</span>
                    <span className="text-brand-gold font-semibold">
                      Meta 2027: {expansion.target}
                    </span>
                  </div>
                  <div className="h-3 w-full rounded-[6px] bg-brand-surface border border-brand-gold/20 overflow-hidden flex">
                    <div className="bg-brand-ivory/35 h-full" style={{ width: '27%' }} />
                    <div className="bg-brand-gold h-full" style={{ width: '73%' }} />
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5 space-y-4 lg:border-l lg:border-brand-gold/20 lg:pl-8 pt-6 lg:pt-0 border-t lg:border-t-0 border-brand-gold/15">
                <div>
                  <div className="text-[11px] font-bold uppercase tracking-wider text-brand-gold mb-1">
                    {expansion.januaryGoalLabel}
                  </div>
                  <p className="text-sm md:text-base text-brand-ivory/95 font-medium leading-relaxed">
                    {expansion.januaryGoal}
                  </p>
                </div>
                <div className="pt-3 border-t border-brand-gold/15">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-v4-red mb-1">
                    Investimento em Mídia
                  </div>
                  <p className="text-sm text-brand-ivory/85 leading-relaxed">
                    {expansion.mediaBudget}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </FadeIn>

        {/* 5 Strategic Pillars */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5 mb-10">
          {pillars.map((pillar, idx) => (
            <FadeIn
              key={pillar.number}
              delay={0.08 + idx * 0.05}
              className="bg-brand-black/92 border border-brand-gold/25 rounded-[14px] p-6"
            >
              <span className="text-3xl font-heading font-bold text-brand-gold tabular-nums block mb-3">
                {pillar.number}.
              </span>
              <h3 className="text-lg font-heading font-bold text-brand-ivory mb-2.5">
                {pillar.title}
              </h3>
              <p className="text-xs sm:text-sm text-brand-ivory/80 leading-relaxed">
                {pillar.detail}
              </p>
            </FadeIn>
          ))}
        </div>

        {/* Seasonality Q1 + New Ideas */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 md:gap-8">
          <FadeIn
            delay={0.14}
            className="lg:col-span-5 bg-brand-black/92 border border-brand-gold/25 rounded-[14px] p-7"
          >
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-brand-gold mb-3">
              <CalendarDays className="w-4 h-4 text-brand-gold" />
              <span>{seasonalityEyebrow}</span>
            </div>
            <h3 className="text-xl font-heading font-bold text-brand-ivory mb-4">
              {seasonalityTitle}
            </h3>
            <ul className="space-y-4 text-sm text-brand-ivory/85 leading-relaxed">
              {seasonalityBullets.map((item) => (
                <li key={item.month} className="pt-3 border-t border-brand-gold/15 first:pt-0 first:border-t-0">
                  <span className="block text-xs font-bold uppercase tracking-wider text-brand-gold-light mb-1">
                    {item.month}
                  </span>
                  <span>{item.detail}</span>
                </li>
              ))}
            </ul>
          </FadeIn>

          <FadeIn
            delay={0.18}
            className="lg:col-span-7 bg-brand-black/92 border border-brand-gold/30 rounded-[14px] p-7"
          >
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-v4-red mb-3">
              <Lightbulb className="w-4 h-4 text-brand-gold-light" />
              <span>Alavancas de Crescimento</span>
            </div>
            <h3 className="text-xl font-heading font-bold text-brand-ivory mb-5">
              {newIdeasTitle}
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {newIdeas.map((idea) => (
                <div
                  key={idea.title}
                  className="bg-brand-surface/75 border border-brand-gold/15 rounded-[10px] p-4"
                >
                  <div className="text-sm font-bold text-brand-gold-light mb-1.5">
                    {idea.title}
                  </div>
                  <p className="text-xs sm:text-sm text-brand-ivory/80 leading-relaxed">
                    {idea.detail}
                  </p>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
