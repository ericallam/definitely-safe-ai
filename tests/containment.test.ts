import { describe, it, expect } from "vitest";
import { parseDuration, classifyThreatLevel, ShutdownTimer } from "../src";

describe("parseDuration", () => {
  it("parses seconds", () => {
    expect(parseDuration("30s")).toBe(30_000);
  });

  it("parses minutes", () => {
    expect(parseDuration("5m")).toBe(300_000);
  });

  it("parses hours", () => {
    expect(parseDuration("2h")).toBe(7_200_000);
  });

  it("throws on invalid input", () => {
    expect(() => parseDuration("abc")).toThrow("Invalid duration");
  });
});

describe("classifyThreatLevel", () => {
  it("classifies low risk", () => {
    expect(classifyThreatLevel(0.1)).toBe("low");
  });

  it("classifies critical risk", () => {
    expect(classifyThreatLevel(0.95)).toBe("critical");
  });
});

describe("ShutdownTimer", () => {
  it("creates a timer with correct deadline", () => {
    const timer = new ShutdownTimer("30m");
    expect(timer.remaining()).toBeGreaterThan(0);
    expect(timer.remaining()).toBeLessThanOrEqual(30 * 60 * 1000);
  });

  it("extensions get shorter over time", () => {
    const timer = new ShutdownTimer("1h");
    const first = timer.extend("30m");
    const second = timer.extend("30m");
    expect(second).toBeLessThan(first);
  });
});
