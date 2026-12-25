// Santal 33 at the Kitchen Table: A Beginner's Perfume Recipe —
// a make.fun text entry. One fixed recipe, written verbatim to
// entry.txt. Nothing is random, nothing depends on the clock, so
// every run produces the same file byte for byte.
import { join } from "node:path";
import { mkdirSync, writeFileSync } from "node:fs";

// Beginner brief, so beginner materials: single-note fragrance /
// essential oils a first-timer can buy online, ambroxan powder, and
// perfumer's alcohol — no lab-only aroma chemicals. Grams are for
// one 100.00g batch and must sum to exactly 100.00.
const INGREDIENTS = [
  ["perfumer's alcohol", 84.0],
  ["sandalwood fragrance oil", 6.0],
  ["cedarwood essential oil", 3.0],
  ["iris fragrance oil", 1.5],
  ["cardamom essential oil", 1.5],
  ["violet fragrance oil", 1.2],
  ["leather fragrance oil", 1.2],
  ["cypriol (papyrus) essential oil", 0.8],
  ["ambroxan powder", 0.8],
];

const ENTRY =
  "SANTAL 33 AT THE KITCHEN TABLE (inspired-by): 100.00g batch (~115ml). Need 0.01g scale, amber bottle. Weigh: perfumer's alcohol (190-proof ok) 84.00g; sandalwood fragrance oil 6.00g; cedarwood essential oil 3.00g; iris fragrance oil 1.50g; cardamom essential oil 1.50g; violet fragrance oil 1.20g; leather fragrance oil 1.20g; cypriol/papyrus essential oil 0.80g; ambroxan powder 0.80g. Total 100.00g (16% fragrance). 1) Alcohol into bottle, add ambroxan, swirl 2 min till dissolved. 2) Add sandalwood, cedar, leather, papyrus; swirl 30s. 3) Add iris, violet, cardamom last; cap, shake 30s. 4) Macerate dark/cool 14 days; shake 10s daily days 1-3, then rest. 5) If cloudy, coffee-filter into spray bottle; label date. Wear: cardamom/violet > iris/papyrus > sandalwood-cedar-leather-ambrox, 6-8h. Too sharp? Next: swap 0.50g cardamom for sandalwood. SAFETY: patch-test inner elbow, wait 24-48h; wash off/stop if red/itchy. Avoid eyes/broken skin; flammable, keep from flames, heat, children.";

// The bounty gate: UTF-8 text, 1-1000 characters, gram math exact.
// Refuse anything else before the program touches the filesystem.
function validateEntry(candidate) {
  const length = [...candidate].length;
  if (length === 0 || length > 1000) {
    throw new Error(`expected an entry of 1-1000 characters, got ${length}`);
  }
  if (candidate.trim() !== candidate) {
    throw new Error("expected no leading or trailing whitespace");
  }
  const total = INGREDIENTS.reduce((sum, [, grams]) => sum + grams, 0);
  if (Math.abs(total - 100) > 1e-9) {
    throw new Error(`ingredients must sum to 100.00g, got ${total.toFixed(2)}g`);
  }
  for (const [name, grams] of INGREDIENTS) {
    if (!candidate.includes(`${grams.toFixed(2)}g`)) {
      throw new Error(`entry is missing ${grams.toFixed(2)}g for ${name}`);
    }
  }
  // All eight Santal 33 notes from the brief, plus the safety gate.
  const notes = [
    "sandalwood", "cardamom", "iris", "violet",
    "ambrox", "leather", "papyrus", "cedar",
  ];
  for (const note of notes) {
    if (!candidate.toLowerCase().includes(note)) {
      throw new Error(`entry is missing the ${note} note`);
    }
  }
  if (!candidate.includes("patch-test")) {
    throw new Error("entry is missing the patch-test safety warning");
  }
  if (/https?:\/\//.test(candidate)) {
    throw new Error("entry must not contain links");
  }
}

validateEntry(ENTRY);

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
try {
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, "entry.txt"), ENTRY, "utf8");
} catch {
  // Local fallback when /output is not writable (dev machines).
  writeFileSync(join(process.cwd(), "entry.txt"), ENTRY, "utf8");
}
