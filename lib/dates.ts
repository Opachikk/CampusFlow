export const startOfToday = () => {
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  return d;
};

export const dateFor = (offset: number) => {
  const d = startOfToday();
  d.setDate(d.getDate() + offset);
  return d;
};

export const dow = (d: Date) => d.toLocaleDateString('en-US', { weekday: 'short' });
export const dowLong = (d: Date) => d.toLocaleDateString('en-US', { weekday: 'long' });
export const monthShort = (d: Date) => d.toLocaleDateString('en-US', { month: 'short' });

export const fmtTime = (hhmm: string) => {
  const [h, m] = hhmm.split(':').map(Number);
  const suffix = h >= 12 ? 'PM' : 'AM';
  const hh = h % 12 === 0 ? 12 : h % 12;
  return `${hh}:${String(m).padStart(2, '0')} ${suffix}`;
};

export const relativeDay = (offset: number) =>
  offset === 0 ? 'Today' : offset === 1 ? 'Tomorrow' : `In ${offset} days`;

export const toIcsStamp = (d: Date, hhmm: string) => {
  const [h, m] = hhmm.split(':').map(Number);
  const x = new Date(d);
  x.setHours(h, m, 0, 0);
  const p = (n: number) => String(n).padStart(2, '0');
  return `${x.getFullYear()}${p(x.getMonth() + 1)}${p(x.getDate())}T${p(x.getHours())}${p(x.getMinutes())}00`;
};
