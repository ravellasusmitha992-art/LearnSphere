export function nextReview(date, rating, repetitions = 0) {
  if (!Number.isInteger(repetitions) || repetitions < 0) throw new RangeError('Invalid repetitions');
  if (!['again','hard','good','easy'].includes(rating)) throw new RangeError('Invalid rating');
  if (typeof date !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(date)) throw new TypeError('Invalid date');
  const day = new Date(`${date}T00:00:00Z`);
  if (!Number.isFinite(day.getTime()) || day.toISOString().slice(0,10)!==date) throw new RangeError('Invalid date');
  const base = {again:1,hard:2,good:4,easy:7}[rating];
  const interval = rating === 'again' ? 1 : Math.min(180,base * 2 ** Math.min(repetitions,8));
  day.setUTCDate(day.getUTCDate()+interval);
  return {date:day.toISOString().slice(0,10),interval,repetitions:rating==='again'?0:repetitions+1};
}
