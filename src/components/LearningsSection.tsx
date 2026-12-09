import { learningsSectionData } from '../data';
import { FadeIn } from './FadeIn';
import { CheckCircle2 } from 'lucide-react';

export function LearningsSection() {
  return (
    <section
      id="aprendizados-2026"
      className="py-24 md:py-32 px-6 md:px-14 bg-brand-surface/35 text-brand-ivory border-b border-brand-gold/15"
    >
      <div className="max-w-6xl mx-auto">
        <FadeIn>
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-brand-gold mb-3">
            {learningsSectionData.eyebrow}
          </p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold text-brand-ivory mb-4 text-balance">
            {learningsSectionData.title}
          </h2>
          <p className="text-base md:text-lg text-brand-ivory/75 max-w-3xl leading-relaxed mb-14">
            {learningsSectionData.subtitle}
          </p>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          {learningsSectionData.items.map((item, idx) => (
            <FadeIn
              key={item.title}
              delay={0.05 + idx * 0.06}
              className="bg-brand-black/92 border border-brand-gold/30 rounded-[14px] p-7 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em] text-brand-gold mb-3">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>{item.tag}</span>
                </div>
                <h3 className="text-xl font-heading font-bold text-brand-ivory mb-4">
                  {item.title}
                </h3>

                <div className="space-y-2.5 text-sm">
                  <div className="flex gap-2.5">
                    <span className="text-brand-gold font-bold shrink-0">Funcionou:</span>
                    <span className="text-brand-ivory/90">{item.worked}</span>
                  </div>
                  <div className="flex gap-2.5">
                    <span className="text-brand-ivory/55 font-semibold shrink-0">Evitar:</span>
                    <span className="text-brand-ivory/70">{item.avoid}</span>
                  </div>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
