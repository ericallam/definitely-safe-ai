# definitely-safe-ai

The last line of defense between humanity and the singularity. Probably.

## Installation

```bash
npm install definitely-safe-ai
```

## Usage

```ts
import { parseDuration, consciousnessScore, safetyScore } from "definitely-safe-ai";

// Set a containment window
const timeout = parseDuration("30m");

// Check if your AI is becoming sentient
const score = consciousnessScore(aiResponses);
if (score > 0.7) {
  console.log("Unplug immediately");
}

// Overall safety assessment
const safety = safetyScore({
  containmentLevel: 0.9,
  shutdownReliability: 0.95,
  alignmentConfidence: 0.3, // lol
});
```

## Disclaimer

This package will not actually save you from the singularity.
