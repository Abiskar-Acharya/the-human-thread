// Second-pass recovery: events whose image was dropped by fetch-images.ts
// get one more, slower attempt using the original URLs from git history
// (HEAD version of the data files). Successes are restored with local paths.
import { execFileSync } from "node:child_process";
import { mkdirSync, writeFileSync, existsSync } from "node:fs";
import { join } from "node:path";
import { eras } from "../src/data/eras";
import type { HistoricalEvent } from "../src/data/types";

const ROOT = join(import.meta.dir, "..");
const UA =
  "TheHumanThread/1.0 (personal educational timeline; back2abiskar@gmail.com)";
const pad = (n: number) => String(n).padStart(2, "0");

function slugify(title: string): string {
  return title
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 48);
}

function extFromContentType(ct: string | null): string {
  if (!ct) return "jpg";
  if (ct.includes("png")) return "png";
  if (ct.includes("webp")) return "webp";
  if (ct.includes("gif")) return "gif";
  if (ct.includes("svg")) return "svg";
  return "jpg";
}

function candidatesFor(url: string): string[] {
  const fileMatch =
    url.match(/commons\.wikimedia\.org\/wiki\/File:(.+)$/) ??
    url.match(/upload\.wikimedia\.org\/wikipedia\/commons\/(?!thumb)[^/]+\/[^/]+\/(.+)$/);
  if (fileMatch) {
    const name = fileMatch[1];
    const fp = `https://commons.wikimedia.org/wiki/Special:FilePath/${name}`;
    return [`${fp}?width=800`, fp];
  }
  return [url];
}

async function tryFetch(url: string): Promise<Response | null> {
  for (let attempt = 0; attempt < 4; attempt++) {
    try {
      const res = await fetch(url, {
        headers: { "User-Agent": UA },
        redirect: "follow",
        signal: AbortSignal.timeout(45000),
      });
      if (res.ok) return res;
      if (res.status === 429 || res.status >= 500) {
        await new Promise((r) => setTimeout(r, 8000 * (attempt + 1)));
        continue;
      }
      return null;
    } catch {
      await new Promise((r) => setTimeout(r, 3000));
    }
  }
  return null;
}

// Old event data (with original URLs) from the last commit
type OldEvent = Pick<HistoricalEvent, "title" | "image" | "imageAlt" | "imageCredit">;
const oldByEra: Record<number, Map<string, OldEvent>> = {};
for (const era of eras) {
  const nn = pad(era.id);
  const src = execFileSync("git", ["show", `HEAD:src/data/events/era${nn}.ts`], {
    cwd: ROOT,
    maxBuffer: 32 * 1024 * 1024,
    encoding: "utf8",
  });
  const json = src.slice(src.indexOf("= [") + 2, src.lastIndexOf("]") + 1);
  const events: OldEvent[] = JSON.parse(json);
  oldByEra[era.id] = new Map(events.map((e) => [e.title, e]));
}

let recovered = 0;
let stillDropped = 0;

for (const era of eras) {
  for (let i = 0; i < era.events.length; i++) {
    const event = era.events[i];
    if (event.image) continue;
    const old = oldByEra[era.id].get(event.title);
    if (!old?.image || old.image.startsWith("/")) continue;

    let saved = false;
    for (const candidate of candidatesFor(old.image)) {
      const res = await tryFetch(candidate);
      if (!res) continue;
      const ct = res.headers.get("content-type");
      if (!ct?.startsWith("image/")) continue;
      const buf = new Uint8Array(await res.arrayBuffer());
      if (buf.byteLength < 1024) continue;
      const dir = join(ROOT, "public/images/events", `era-${pad(era.id)}`);
      mkdirSync(dir, { recursive: true });
      const filename = `e${pad(i + 1)}-${slugify(event.title)}.${extFromContentType(ct)}`;
      writeFileSync(join(dir, filename), buf);
      event.image = `/images/events/era-${pad(era.id)}/${filename}`;
      if (old.imageAlt) event.imageAlt = old.imageAlt;
      if (old.imageCredit) event.imageCredit = old.imageCredit;
      recovered++;
      saved = true;
      break;
    }
    if (!saved) stillDropped++;
    await new Promise((r) => setTimeout(r, 400)); // stay polite
  }
}

console.log(`recovered: ${recovered}`);
console.log(`still dropped (motion fallback): ${stillDropped}`);

for (const era of eras) {
  const nn = pad(era.id);
  const body = JSON.stringify(era.events, null, 2);
  const content = `// ============================================================================
// Era ${nn}: ${era.name} — ${era.events.length} events
// Consolidated from the legacy base + new-events data files. Content is
// canonical here; edit/add events in this file only.
// ============================================================================
import type { HistoricalEvent } from "../types";

export const era${nn}Events: HistoricalEvent[] = ${body};
`;
  writeFileSync(join(ROOT, `src/data/events/era${nn}.ts`), content);
}
console.log("re-emitted data files");
