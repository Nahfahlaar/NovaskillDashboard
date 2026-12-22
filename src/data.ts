export const periods = [
  { name: 'Июнь', warm: 92, hot: 9 },
  { name: 'Июль', warm: 127, hot: 14 },
  { name: 'Август', warm: 176, hot: 18 },
];
export const funnelData = {
  warm: [
    { name: 'Начали диалог', value: 64 },
    { name: 'Заказ / предоплата', value: 18 },
    { name: 'Полная оплата · 14 дней', value: 7 },
  ],
  hot: [
    { name: 'Начали диалог', value: 82 },
    { name: 'Заказ / предоплата', value: 61 },
    { name: 'Полная оплата · 14 дней', value: 43 },
  ],
};
export const weeklyHours = 48 * 7;
export function staffing(shifts: number, usableHours: number, reserve: number) {
  const base = Math.ceil(weeklyHours / (shifts * usableHours));
  const required = Math.ceil(base * (1 + reserve / 100));
  return { base, required };
}
