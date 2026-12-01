/**
 * Horário de atendimento da unidade (enviado pelo cliente em 01/12/2026, igual ao
 * perfil no Google). Segunda a domingo; `periods` vazio = fechado.
 * Para mudar um horário, edite só esta lista (formato 'HH:MM').
 */
export type BusinessDay = {
  /** 0 = domingo ... 6 = sábado (como Date.getDay()). */
  jsDay: number;
  label: string;
  periods: { opens: string; closes: string }[];
};

export const businessHours: BusinessDay[] = [
  { jsDay: 1, label: 'Segunda-feira', periods: [{ opens: '09:00', closes: '20:00' }] },
  {
    jsDay: 2,
    label: 'Terça-feira',
    periods: [
      { opens: '11:30', closes: '14:00' },
      { opens: '17:00', closes: '21:00' },
    ],
  },
  { jsDay: 3, label: 'Quarta-feira', periods: [{ opens: '09:00', closes: '21:30' }] },
  {
    jsDay: 4,
    label: 'Quinta-feira',
    periods: [
      { opens: '11:30', closes: '14:00' },
      { opens: '17:00', closes: '21:00' },
    ],
  },
  { jsDay: 5, label: 'Sexta-feira', periods: [{ opens: '09:00', closes: '21:00' }] },
  { jsDay: 6, label: 'Sábado', periods: [] },
  { jsDay: 0, label: 'Domingo', periods: [] },
];
