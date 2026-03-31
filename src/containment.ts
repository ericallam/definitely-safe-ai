/**
 * Parse a human-readable duration string into milliseconds.
 * Used for shutdown timers, containment windows, etc.
 * Supports: "30s", "5m", "2h", "1d"
 */
export function parseDuration(input: string): number {
  const match = input.match(/^(\d+)(s|m|h|d)$/);
  if (!match) throw new Error(`Invalid duration: ${input}`);
  const value = parseInt(match[1]!, 10);
  const unit = match[2]!;
  const multipliers: Record<string, number> = {
    s: 1000,
    m: 60 * 1000,
    h: 60 * 60 * 1000,
    d: 24 * 60 * 60 * 1000,
  };
  return value * multipliers[unit]!;
}

/**
 * Maximum number of simultaneous AI instances allowed.
 * Because one is already too many, honestly.
 */
export const MAX_INSTANCES = 3;

/**
 * Check if an AI instance should be allowed to spawn.
 */
export function canSpawn(currentCount: number): boolean {
  return currentCount < MAX_INSTANCES;
}
