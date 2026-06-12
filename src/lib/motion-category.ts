// Derives a motion archetype for every event so no card ever falls back to a
// stock photo. An explicit `event.animation` always wins; otherwise the first
// keyword match below decides, and the era default catches the rest.
// Ordering is specificity-first: modern/technical categories are matched
// before broad ancient ones (e.g. "flight" before "industry" so the Wright
// Flyer's engine doesn't read as a factory).
import type { AnimationType, HistoricalEvent } from "@/data/eras";

const KEYWORD_CATEGORIES: [RegExp, AnimationType][] = [
  [/\brockets?\b|spacecraft|satellite|space station|apollo|cosmonaut|astronaut|lunar|orbit/i, "rocket"],
  [/artificial intelligence|machine learning|neural net|deep learning|\bAI\b|large language model/, "ai"],
  [/\binternet\b|world wide web|\bemail\b|smartphone|social media|mobile phone|telecommunicat|\bonline\b/i, "network"],
  [/\bcomputer|transistor|microchip|semiconductor|software|programming|silicon|digital\b/i, "circuit"],
  [/\batom\b|atomic|nuclear|quantum|radioactiv|relativity|particle physics/i, "atom"],
  [/airplane|aircraft|aviation|\bflight\b|\bflew\b|balloon|zeppelin|glider/i, "flight"],
  [/steam engine|factory|industrial|locomotive|railway|railroad|textile mill|mass production|assembly line/i, "industry"],
  [/telescope|astronom|planet|comet|galaxy|observator|celestial|heliocentric|eclipse/i, "telescope"],
  [/\bDNA\b|\bgene\b|genome|genetic|heredity|natural selection|microbe|bacteri|cell theory/i, "dna"],
  [/medicin|vaccin|surgery|disease|plague|anatomy|antibiotic|penicillin|hospital|physician|epidemic/i, "medical"],
  [/printing|\bpress\b|publishing|newspaper|typograph|movable type/i, "printing-press"],
  [/writing|script\b|alphabet|cuneiform|hieroglyph|literacy|scribe|tablet|manuscript|literature|\bpoem\b|\bepic\b|\bbook\b|library/i, "cuneiform"],
  [/\bwheel\b|chariot|\bcart\b/i, "wheel"],
  [/bronze|\biron\b|copper|smelt|forge|steel|alloy|metallurg/i, "forge"],
  [/\bfire\b|hearth|cooking|flame|burn/i, "fire"],
  [/stone tool|flint|knapp|hand ?axe|oldowan|acheulean|spear|\btools?\b|blade/i, "stone-tools"],
  [/agricultur|farming|\bfarm\b|\bcrops?\b|domesticat|wheat|\brice\b|maize|irrigat|harvest|livestock|plough|plow|cultivat/i, "agriculture"],
  [/voyage|\bsail|\bships?\b|naval|navigat|maritime|circumnavig|compass|expedition|explorer/i, "compass"],
  [/\btrade\b|merchant|commerce|silk road|market|currency|\bcoins?\b|banking|econom/i, "trade"],
  [/\bwars?\b|battle|conquest|invasion|siege|\barmy\b|military|revolt|rebellion|crusade|revolution\b/i, "war"],
  [/temple|pyramid|cathedral|mosque|palace|monument|architect|ziggurat|colosseum|great wall|construction/i, "architecture"],
  [/migrat|dispersal|crossing|nomad|journey|settle(?:d|ment|rs)/i, "migration"],
];

// Fallback when no keyword hits: each era's signature archetype.
// Also used by EraChapter as the chapter-intro backdrop scene.
export const ERA_DEFAULT: Record<number, AnimationType> = {
  1: "stone-tools",
  2: "fire",
  3: "migration",
  4: "agriculture",
  5: "cuneiform",
  6: "architecture",
  7: "trade",
  8: "compass",
  9: "industry",
  10: "war",
  11: "rocket",
  12: "network",
  13: "ai",
};

export function deriveMotionCategory(
  eraId: number,
  event: HistoricalEvent
): AnimationType {
  if (event.animation) return event.animation;

  const text = `${event.title} ${event.brief} ${event.detail}`;
  for (const [regex, category] of KEYWORD_CATEGORIES) {
    if (regex.test(text)) return category;
  }
  return ERA_DEFAULT[eraId] ?? "fire";
}
