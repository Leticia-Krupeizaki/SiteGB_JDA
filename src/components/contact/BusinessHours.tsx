'use client';

import { useEffect, useState } from 'react';
import { businessHours } from '@/data/business-hours';
import { academyTimeZone } from '@/lib/schedule';

const jsDayByName: Record<string, number> = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };

/**
 * Horário de atendimento (src/data/business-hours.ts), sobre fundo escuro. O dia de
 * hoje (no fuso de Curitiba) fica em destaque, como no perfil do Google; o site é
 * estático, então o destaque é calculado no navegador ao abrir a página.
 */
export function BusinessHours() {
  const [today, setToday] = useState<number | null>(null);

  useEffect(() => {
    // Sem a forma abreviada `{ timeZone }`: o minificador do Next 15.5 a quebra (ver src/lib/schedule.ts).
    const name = new Intl.DateTimeFormat('en-US', { timeZone: academyTimeZone, weekday: 'short' }).format(new Date());
    setToday(jsDayByName[name] ?? null);
  }, []);

  return (
    <div className="mt-8 border-t border-gb-white/20 pt-6">
      <h3 className="font-display text-lg font-semibold tracking-wide text-gb-line uppercase">Horário de atendimento</h3>
      <dl className="mt-3 space-y-1.5">
        {businessHours.map((day) => {
          const isToday = day.jsDay === today;
          return (
            <div key={day.jsDay} className={`flex justify-between gap-4 ${isToday ? 'font-bold text-gb-white' : 'text-gb-line'}`}>
              <dt>
                {day.label}
                {isToday && <span className="sr-only"> (hoje)</span>}
              </dt>
              <dd className="text-right tabular-nums">
                {day.periods.length === 0
                  ? 'Fechado'
                  : day.periods.map((p) => (
                      <span key={p.opens} className="block">
                        {p.opens}–{p.closes}
                      </span>
                    ))}
              </dd>
            </div>
          );
        })}
      </dl>
    </div>
  );
}
