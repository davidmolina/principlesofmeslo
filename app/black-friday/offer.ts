const offerStarts = Date.parse('2026-11-27T00:01:00-08:00');
const offerEnds = Date.parse('2026-11-28T00:00:00-08:00');

export function getOfferStatus(now = Date.now()) {
  if (now < offerStarts) return 'upcoming';
  if (now >= offerEnds) return 'ended';
  return 'open';
}
