// P4 image pipeline: downloads every remote event image into
// public/images/events/era-NN/ and re-emits src/data/events/eraNN.ts with
// local paths. Events whose image can't be fetched (or that already point at
// a missing local file) lose their image field and fall back to their motion
// archetype — never a broken <img>. Run with: bun scripts/fetch-images.ts
import { mkdirSync, writeFileSync, existsSync } from "node:fs";
import { join } from "node:path";
import { eras } from "../src/data/eras";
import type { HistoricalEvent } from "../src/data/types";

const ROOT = join(import.meta.dir, "..");
const UA =
  "TheHumanThread/1.0 (personal educational timeline; back2abiskar@gmail.com)";
const WIDTH = 800;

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

// Candidate URLs in preference order: 800px thumb via Special:FilePath
// first, then the original file.
function candidatesFor(url: string): string[] {
  const fileMatch =
    url.match(/commons\.wikimedia\.org\/wiki\/File:(.+)$/) ??
    url.match(/upload\.wikimedia\.org\/wikipedia\/commons\/(?!thumb)[^/]+\/[^/]+\/(.+)$/);
  if (fileMatch) {
    const name = fileMatch[1];
    const fp = `https://commons.wikimedia.org/wiki/Special:FilePath/${name}`;
    return [`${fp}?width=${WIDTH}`, fp];
  }
  return [url]; // already a thumb URL or a non-Wikimedia host
}

async function fetchWithRetry(url: string): Promise<Response | null> {
  for (let attempt = 0; attempt < 3; attempt++) {
    try {
      const res = await fetch(url, {
        headers: { "User-Agent": UA },
        redirect: "follow",
        signal: AbortSignal.timeout(45000),
      });
      if (res.ok) return res;
      if (res.status === 429) {
        await new Promise((r) => setTimeout(r, 5000 * (attempt + 1)));
        continue;
      }
      return null; // 404 and friends: don't hammer
    } catch {
      await new Promise((r) => setTimeout(r, 2000));
    }
  }
  return null;
}

interface Job {
  eraId: number;
  index: number;
  event: HistoricalEvent;
}

async function processJob(job: Job): Promise<"local" | "dropped" | "kept"> {
  const { eraId, index, event } = job;
  const image = event.image;
  if (!image) return "kept";

  // Already-local path: keep only if the file actually exists
  if (image.startsWith("/")) {
    if (existsSync(join(ROOT, "public", image))) return "kept";
    delete event.image;
    delete event.imageAlt;
    delete event.imageCredit;
    return "dropped";
  }

  const dir = join(ROOT, "public/images/events", `era-${pad(eraId)}`);
  mkdirSync(dir, { recursive: true });

  for (const candidate of candidatesFor(image)) {
    const res = await fetchWithRetry(candidate);
    if (!res) continue;
    const ct = res.headers.get("content-type");
    if (!ct?.startsWith("image/")) continue;
    const buf = new Uint8Array(await res.arrayBuffer());
    if (buf.byteLength < 1024) continue; // error stub, not a real image
    const ext = extFromContentType(ct);
    const filename = `e${pad(index + 1)}-${slugify(event.title)}.${ext}`;
    writeFileSync(join(dir, filename), buf);
    event.image = `/images/events/era-${pad(eraId)}/${filename}`;
    return "local";
  }

  delete event.image;
  delete event.imageAlt;
  delete event.imageCredit;
  return "dropped";
}

// Throttled run over all events
const jobs: Job[] = [];
for (const era of eras) {
  era.events.forEach((event, index) => {
    if (event.image) jobs.push({ eraId: era.id, index, event });
  });
}
console.log(`${jobs.length} events with images to process`);

const CONCURRENCY = 6;
let localCount = 0;
let droppedCount = 0;
let keptCount = 0;
let done = 0;

async function worker() {
  while (jobs.length > 0) {
    const job = jobs.shift()!;
    const result = await processJob(job);
    if (result === "local") localCount++;
    else if (result === "dropped") droppedCount++;
    else keptCount++;
    done++;
    if (done % 25 === 0) console.log(`  ${done} processed…`);
  }
}
await Promise.all(Array.from({ length: CONCURRENCY }, worker));

console.log(`downloaded+localized: ${localCount}`);
console.log(`dropped (motion fallback): ${droppedCount}`);
console.log(`kept as-is: ${keptCount}`);

// Re-emit the per-era event files in the canonical generated format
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
console.log("re-emitted src/data/events/era*.ts with local paths");
