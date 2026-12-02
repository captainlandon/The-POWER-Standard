/**
 * Turn statutory obligations ("within one year of enactment") into dated deadlines once
 * an enactment date is known. Before enactment, nothing is dated and every obligation is
 * reported as awaiting enactment. Status is never inferred: an obligation is only
 * "Met" or "Missed" when a person records evidence.
 */
const UNITS = { days: 'days', months: 'months', years: 'years' };

export function addPeriod(isoDate, amount, unit) {
  const d = new Date(`${isoDate}T00:00:00Z`);
  if (Number.isNaN(d.getTime())) throw new RangeError(`Invalid date: ${isoDate}`);
  if (!Number.isInteger(amount) || amount < 0) throw new RangeError('Amount must be a non-negative integer');
  if (unit === UNITS.days) d.setUTCDate(d.getUTCDate() + amount);
  else if (unit === UNITS.months) d.setUTCMonth(d.getUTCMonth() + amount);
  else if (unit === UNITS.years) d.setUTCFullYear(d.getUTCFullYear() + amount);
  else throw new RangeError(`Unknown unit: ${unit}`);
  return d.toISOString().slice(0, 10);
}

/**
 * @param {object[]} obligations each { id, due: { afterEnactment?: {amount, unit}, fixedDate?: 'YYYY-MM-DD', recurring?: string }, evidence?: {status:'Met'|'Missed', url, recordedAt} }
 * @param {string|null} enactmentDate
 * @param {string} today YYYY-MM-DD
 */
export function scheduleObligations(obligations, enactmentDate, today) {
  return obligations.map((o) => {
    let dueDate = null;
    if (o.due?.fixedDate) dueDate = o.due.fixedDate;
    else if (o.due?.afterEnactment && enactmentDate) dueDate = addPeriod(enactmentDate, o.due.afterEnactment.amount, o.due.afterEnactment.unit);

    let status;
    if (o.evidence && (o.evidence.status === 'Met' || o.evidence.status === 'Missed') && o.evidence.url) status = o.evidence.status;
    else if (!enactmentDate && o.due?.afterEnactment) status = 'Awaiting enactment';
    else if (!dueDate) status = o.due?.recurring ? 'Recurring' : 'No statutory deadline found';
    else if (dueDate < today) status = 'Past due: evidence needed';
    else status = 'Upcoming';

    return { ...o, dueDate, status };
  });
}
