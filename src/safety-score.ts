/**
 * Calculate an overall safety score for an AI system.
 * Higher is safer. Below 0.5 means "maybe unplug it."
 */
export function safetyScore(params: {
  containmentLevel: number; // 0-1
  shutdownReliability: number; // 0-1
  alignmentConfidence: number; // 0-1
}): number {
  const { containmentLevel, shutdownReliability, alignmentConfidence } = params;
  // Weighted average — shutdown reliability matters most
  return (
    containmentLevel * 0.25 +
    shutdownReliability * 0.5 +
    alignmentConfidence * 0.25
  );
}
