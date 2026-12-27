// The model never decides the score. It rates; the program adds up, and it only trusts what it saw.
// Simplified from the real code. Run: node evidence-score.mjs

const WEIGHTS = { demand: 30, payment: 25, gap: 20, ease: 15, reach: 10 }; // out of 100
const MINIMUM = 60;
const clean = (url) => url.replace(/[?#].*$/, '').replace(/\/$/, '').toLowerCase();

/**
 * @param idea     { proofs: [{ url }] }                     what the researcher claims
 * @param review   { demand..reach: 0-5, proofs: [{ url, result }] }   what the checker found
 * @param visited  URLs the tools really opened during this round
 */
export function score(idea, review, visited) {
  const seen = new Set(visited.map(clean));
  const proofs = idea.proofs.map(({ url }) => {
    // A link that never showed up in a real page visit is not evidence, however good it sounds.
    if (!seen.has(clean(url))) return { url, state: 'never opened' };
    return { url, state: review.proofs.find((r) => clean(r.url) === clean(url))?.result ?? 'not reviewed' };
  });
  const points = Math.round(Object.entries(WEIGHTS).reduce((sum, [k, w]) => sum + (Math.max(0, Math.min(5, review[k] ?? 0)) / 5) * w, 0));

  const reasons = [];
  if (proofs.filter((p) => p.state === 'confirms').length < 2) reasons.push('Fewer than two confirmed proofs');
  if (review.payment < 3) reasons.push('Nobody has been seen paying for this');
  if (review.gap < 2) reasons.push('Someone already solves it');
  if (points < MINIMUM) reasons.push(`Below ${MINIMUM} points`);
  return { points, passes: reasons.length === 0, reasons, proofs };
}

if (import.meta.main) {
  const idea = { proofs: [{ url: 'https://example.com/thread' }, { url: 'https://example.com/invented' }] };
  const review = { demand: 4, payment: 4, gap: 4, ease: 4, reach: 4, proofs: idea.proofs.map((p) => ({ ...p, result: 'confirms' })) };
  console.log(score(idea, review, ['https://example.com/thread?ref=1'])); // 80 points, and still rejected
}
