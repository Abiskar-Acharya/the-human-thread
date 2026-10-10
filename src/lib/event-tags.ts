// Shared event-tag derivation. Extracted from EventCard so both the card UI
// and the lateral-tether relationship detection read tags from one source of
// truth (they must never diverge).
import type { HistoricalEvent } from "@/data/eras";

const ERA_TAGS: Record<number, string[]> = {
  1: ["ORIGINS", "EVOLUTION"],
  2: ["EARLY HUMANS", "SURVIVAL"],
  3: ["MIGRATION", "CULTURE"],
  4: ["AGRICULTURE", "SETTLEMENT"],
  5: ["CIVILIZATION", "BRONZE AGE"],
  6: ["CLASSICAL", "EMPIRE"],
  7: ["MEDIEVAL", "FAITH"],
  8: ["EXPLORATION", "RENAISSANCE"],
  9: ["REVOLUTION", "INDUSTRY"],
  10: ["WORLD WAR", "CONFLICT"],
  11: ["COLD WAR", "SPACE"],
  12: ["DIGITAL", "TECHNOLOGY"],
  13: ["PRESENT", "AI"],
};

const KEYWORD_TAGS: [RegExp, string][] = [
  [/\bafrica\b/i, "AFRICA"],
  [/\basia|china|india|japan|korea\b/i, "ASIA"],
  [/\beurope|rome|greece|britain|france|germany\b/i, "EUROPE"],
  [/\bamerica|americas\b/i, "AMERICAS"],
  [/\bmiddle east|mesopotamia|egypt|persia\b/i, "MIDDLE EAST"],
  [/\bwriting|language|script|alphabet\b/i, "LANGUAGE"],
  [/\bwar|battle|conquest|military\b/i, "CONFLICT"],
  [/\bart|painting|sculpture|music\b/i, "ART"],
  [/\bscien|discover|theory|physics|math\b/i, "SCIENCE"],
  [/\btrade|econom|commerce|merchant\b/i, "TRADE"],
  [/\breligion|temple|church|mosque|faith\b/i, "RELIGION"],
  [/\btool|technolog|invent|engineer\b/i, "TECHNOLOGY"],
  [/\bfire|stone|bone|flint\b/i, "SURVIVAL"],
  [/\bnavig|sail|ship|voyage|explor\b/i, "EXPLORATION"],
  [/\bdemocra|republic|govern|law|rights\b/i, "GOVERNANCE"],
  [/\bmedicin|health|disease|plague\b/i, "MEDICINE"],
];

export function getEventTags(eraId: number, event: HistoricalEvent): string[] {
  const tags: string[] = [];
  const eraTags = ERA_TAGS[eraId] || [];
  if (eraTags[0]) tags.push(eraTags[0]);

  const text = `${event.title} ${event.brief} ${event.detail}`;
  for (const [regex, tag] of KEYWORD_TAGS) {
    if (regex.test(text) && !tags.includes(tag)) {
      tags.push(tag);
      if (tags.length >= 3) break;
    }
  }

  if (tags.length < 2 && eraTags[1] && !tags.includes(eraTags[1])) {
    tags.push(eraTags[1]);
  }

  return tags.slice(0, 3);
}

// Lateral tethers only draw between events whose tags form one of these
// semantically meaningful relationships (spec §Level 3).
const TAG_TETHER_PAIRS: [string, string][] = [
  ["TECHNOLOGY", "SCIENCE"],
  ["TRADE", "EXPLORATION"],
  ["CONFLICT", "RELIGION"],
  ["LANGUAGE", "CULTURE"],
];

export interface LateralPair {
  a: number; // event index
  b: number; // event index
  tag: string; // the relationship that connected them
}

/**
 * Finds pairs of events (by index) in one era that share a related-tag
 * relationship. Capped so a dense era doesn't spray dozens of arcs — each
 * event links to at most one partner.
 */
export function relatedTagPairs(eraId: number, events: HistoricalEvent[]): LateralPair[] {
  const tagSets = events.map((e) => new Set(getEventTags(eraId, e)));
  const pairs: LateralPair[] = [];
  const used = new Set<number>();

  for (let i = 0; i < events.length; i++) {
    if (used.has(i)) continue;
    for (let j = i + 1; j < events.length; j++) {
      if (used.has(j)) continue;
      const match = TAG_TETHER_PAIRS.find(
        ([t1, t2]) =>
          (tagSets[i].has(t1) && tagSets[j].has(t2)) ||
          (tagSets[i].has(t2) && tagSets[j].has(t1))
      );
      if (match) {
        pairs.push({ a: i, b: j, tag: `${match[0]}·${match[1]}` });
        used.add(i);
        used.add(j);
        break;
      }
    }
  }
  return pairs;
}
