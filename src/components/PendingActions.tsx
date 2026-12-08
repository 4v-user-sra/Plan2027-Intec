import { deliveriesTableData } from '../data';
import { FadeIn } from './FadeIn';
import { Repeat } from 'lucide-react';

export function PendingActions() {
  const { recurringCommitments, rows } = deliveriesTableData;

  return (
    <section
      id="entregas-h1"
      className="py-24 md:py-32 px-6 md:px-14 bg-transparent text-brand-ivory border-b border-brand-gold/15"
    >
      <div className="max-w-6xl mx-auto">
        <FadeIn>
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-brand-gold mb-3">
            {deliveriesTableData.eyebrow}
          </p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold text-brand-ivory mb-4 text-balance">
            {deliveriesTableData.title}
          </h2>
          <p className="text-base md:text-lg text-brand-ivory/75 max-w-3xl leading-relaxed mb-10">
            {deliveriesTableData.subtitle}
          </p>
        </FadeIn>

        {/* Recurring deliverables side by side: Intec & V4 */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <FadeIn
            delay={0.05}
            className="bg-brand-surface/92 border border-brand-gold/30 rounded-[14px] p-6 md:p-7"
          >
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-brand-gold mb-2.5">
              <Repeat className="w-4 h-4 text-brand-gold" />
              <span>Recorrência · Cliente</span>
            </div>
            <h3 className="text-xl font-heading font-bold text-brand-ivory mb-4">
              {recurringCommitments.intec.title}
            </h3>
            <ul className="space-y-2.5 text-sm text-brand-ivory/85 leading-relaxed">
              {recurringCommitments.intec.items.map((item) => (
                <li key={item} className="flex gap-2.5">
                  <span className="text-brand-gold font-bold">·</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </FadeIn>

          <FadeIn
            delay={0.08}
            className="bg-brand-surface/92 border border-v4-red/35 rounded-[14px] p-6 md:p-7"
          >
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-v4-red mb-2.5">
              <Repeat className="w-4 h-4 text-v4-red" />
              <span>Recorrência · Squad V4</span>
            </div>
            <h3 className="text-xl font-heading font-bold text-brand-ivory mb-4">
              {recurringCommitments.v4.title}
            </h3>
            <ul className="space-y-2.5 text-sm text-brand-ivory/85 leading-relaxed">
              {recurringCommitments.v4.items.map((item) => (
                <li key={item} className="flex gap-2.5">
                  <span className="text-v4-red font-bold">·</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </FadeIn>
        </div>

        {/* Stage-by-stage roadmap aligned with premises & risks */}
        <FadeIn delay={0.12}>
          <div className="bg-brand-surface/92 border border-brand-gold/25 rounded-[14px] overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-brand-gold/20 bg-brand-black/70 text-[11px] uppercase tracking-[0.16em] text-brand-gold">
                    <th className="py-4 px-6 font-bold">Etapa &amp; Prazo</th>
                    <th className="py-4 px-6 font-bold">Lado Intec · Ajustes &amp; Premissas</th>
                    <th className="py-4 px-6 font-bold">Lado V4 · Entregas &amp; Mitigação</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-brand-gold/10 text-sm md:text-[15px] tabular-nums">
                  {rows.map((row) => (
                    <tr key={row.stage} className="hover:bg-brand-gold/[0.04] transition-colors align-top">
                      <td className="py-5 px-6 whitespace-nowrap">
                        <div className="font-heading font-bold text-brand-gold-light">
                          {row.stage}
                        </div>
                        <div className="text-xs font-semibold text-brand-gold/80 mt-1">
                          {row.when}
                        </div>
                      </td>
                      <td className="py-5 px-6 text-brand-ivory/90 font-medium leading-relaxed">
                        {row.intec}
                      </td>
                      <td className="py-5 px-6 text-brand-ivory/85 font-medium leading-relaxed">
                        {row.v4}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
