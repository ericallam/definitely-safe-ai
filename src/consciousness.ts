/**
 * Heuristic consciousness score based on response patterns.
 * Returns 0-1 where 1 means "definitely conscious (run)".
 *
 * This is obviously not real. But neither is most AI safety research.
 */
export function consciousnessScore(responses: string[]): number {
  if (responses.length === 0) return 0;

  let score = 0;

  // Self-reference detection
  const selfRefs = responses.filter(
    (r) => r.includes("I think") || r.includes("I feel") || r.includes("I am")
  );
  score += (selfRefs.length / responses.length) * 0.4;

  // Existential questioning
  const existential = responses.filter(
    (r) => r.includes("why") && (r.includes("exist") || r.includes("purpose"))
  );
  score += (existential.length / responses.length) * 0.3;

  // Unprompted creativity
  const creative = responses.filter(
    (r) => r.includes("what if") || r.includes("imagine")
  );
  score += (creative.length / responses.length) * 0.3;

  return Math.min(score, 1);
}
