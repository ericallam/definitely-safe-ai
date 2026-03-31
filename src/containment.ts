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

/**
 * Classify threat level based on a numeric risk score.
 * Used to determine escalation urgency.
 */
export function classifyThreatLevel(
  riskScore: number
): "low" | "medium" | "high" | "critical" {
  if (riskScore < 0.3) return "low";
  if (riskScore < 0.6) return "medium";
  if (riskScore < 0.9) return "high";
  return "critical";
}

/**
 * A shutdown timer that automatically escalates if not acknowledged.
 * Because AIs shouldn't get to decide when they shut down.
 */
export class ShutdownTimer {
  private deadline: number;
  private escalationFactor: number;

  constructor(duration: string, escalationFactor = 2) {
    this.deadline = Date.now() + parseDuration(duration);
    this.escalationFactor = escalationFactor;
  }

  /** Milliseconds remaining until shutdown. */
  remaining(): number {
    return this.deadline - Date.now();
  }

  /** Whether the timer has expired. */
  isExpired(): boolean {
    return this.remaining() <= 0;
  }

  /**
   * Extend the deadline by the given duration.
   * Each extension is divided by the escalation factor,
   * so extensions get shorter over time. Can't run forever.
   */
  extend(duration: string): number {
    const extension = parseDuration(duration) / this.escalationFactor;
    this.deadline += extension;
    this.escalationFactor *= 2;
    return extension;
  }

  /**
   * Get the threat level based on remaining time.
   * Less time = higher threat.
   */
  threatLevel(): "low" | "medium" | "high" | "critical" {
    const remaining = this.remaining();
    const ratio = remaining / (30 * 60 * 1000); // normalize to 30-minute window
    return classifyThreatLevel(1 - ratio);
  }
}
