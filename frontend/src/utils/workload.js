export function summarizeWorkload(events, dailyLimit) {
  if (!Array.isArray(events)) throw new TypeError('Events must be an array');
  if (!Number.isInteger(dailyLimit) || dailyLimit < 1) throw new RangeError('Invalid daily limit');
  const days = new Map();
  for (const event of events) {
    if (!event || typeof event.date !== 'string') throw new TypeError('Invalid event date');
    if (!/^\d{4}-\d{2}-\d{2}$/.test(event.date)) throw new TypeError('Invalid event date');
    const minutes = event.minutes ?? 0;
    if (!Number.isInteger(minutes) || minutes < 0) throw new RangeError('Invalid minutes');
    if (!days.has(event.date)) days.set(event.date, {date:event.date, pending:0, completed:0, minutes:0});
    const day = days.get(event.date);
    if (event.completed) day.completed++;
    else { day.pending++; day.minutes += minutes; }
  }
  return [...days.values()].sort((a,b)=>a.date.localeCompare(b.date)).map(day=>({
    ...day,
    available: Math.max(0,dailyLimit-day.minutes),
    overload: Math.max(0,day.minutes-dailyLimit)
  }));
}
