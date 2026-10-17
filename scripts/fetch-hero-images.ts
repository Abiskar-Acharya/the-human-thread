// Hero-image pass: finds a freely licensed photo for every event that has no
// `image` yet, downloads it into public/images/events/era-NN/, and writes
// image / imageAlt / imageCredit back into src/data/events/eraNN.ts.
//
// How an event is matched: Wikipedia full-text search on the event (the part
// of the title before a colon when there is one, e.g. "Cuneiform", otherwise
// the title + brief), then the lead image of the best hit. Only files with a
// free licence are used (fair-use uploads are skipped), and the credit line
// carries the author and licence from Commons metadata.
//
// Every match is logged to scripts/hero-images-report.json — review it; a
// wrong match is fixed in scripts/hero-image-overrides.json, keyed "era:index"
// (0-based index into that era's events), with either a Wikipedia article
// title, a "File:Name.jpg", or null to leave the event on its animation.
//
//   bun scripts/fetch-hero-images.ts --dry-run          # match only, no writes
//   bun scripts/fetch-hero-images.ts --era 5 --limit 10 # small trial
//   bun scripts/fetch-hero-images.ts                    # everything
//   bun scripts/fetch-hero-images.ts --redo 5:12,7:3    # re-fetch specific events
//
// Data files are re-emitted after each era, so an interrupted run keeps what
// it finished; rerunning skips events that already have an image.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { eras } from "../src/data/eras";
import type { HistoricalEvent } from "../src/data/types";

const ROOT = join(import.meta.dir, "..");
const API = "https://en.wikipedia.org/w/api.php";
const UA = "TheHumanThread/1.0 (personal educational timeline; back2abiskar@gmail.com)";
const WIDTH = 1200;
const MIN_WIDTH = 500; // smaller originals look soft in the 620px reading panel
const CONCURRENCY = 4;
const OVERRIDES = join(ROOT, "scripts/hero-image-overrides.json");
const REPORT = join(ROOT, "scripts/hero-images-report.json");

// ── CLI ──────────────────────────────────────────────────────────────────
const args = process.argv.slice(2);
const flag = (name: string) => args.includes(`--${name}`);
const opt = (name: string) => {
  const i = args.indexOf(`--${name}`);
  return i >= 0 ? args[i + 1] : undefined;
};
const DRY = flag("dry-run");
const ONLY_ERA = opt("era") ? Number(opt("era")) : null;
const LIMIT = opt("limit") ? Number(opt("limit")) : Infinity;
const REDO = new Set((opt("redo") ?? "").split(",").filter(Boolean));

const overrides: Record<string, string | null> = existsSync(OVERRIDES)
  ? JSON.parse(readFileSync(OVERRIDES, "utf8"))
  : {};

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

const stripHtml = (s: string) =>
  s.replace(/<[^>]*>/g, "").replace(/\s+/g, " ").trim();

// ── HTTP ─────────────────────────────────────────────────────────────────
async function get(url: string): Promise<Response | null> {
  for (let attempt = 0; attempt < 4; attempt++) {
    try {
      const res = await fetch(url, {
        headers: { "User-Agent": UA },
        redirect: "follow",
        signal: AbortSignal.timeout(45000),
      });
      if (res.ok) return res;
      if (res.status === 429 || res.status >= 500) {
        await new Promise((r) => setTimeout(r, 5000 * (attempt + 1)));
        continue;
      }
      return null;
    } catch {
      await new Promise((r) => setTimeout(r, 2000 * (attempt + 1)));
    }
  }
  return null;
}

async function api(params: Record<string, string>): Promise<any> {
  const qs = new URLSearchParams({ format: "json", formatversion: "2", ...params });
  const res = await get(`${API}?${qs}`);
  return res ? res.json() : null;
}

// ── Matching ─────────────────────────────────────────────────────────────

/** "Cuneiform: When Humanity Learned to Remember" → "Cuneiform". */
export function searchQuery(event: HistoricalEvent): string {
  const head = event.title.split(":")[0].trim();
  if (event.title.includes(":") && head.split(/\s+/).length <= 6) return head;
  return `${event.title} ${event.brief}`.slice(0, 250);
}

/** Lead-image file names of the top search hits, best first. */
async function candidateFiles(query: string): Promise<{ article: string; file: string }[]> {
  const data = await api({
    action: "query",
    generator: "search",
    gsrsearch: query,
    gsrnamespace: "0",
    gsrlimit: "5",
    prop: "pageimages",
    piprop: "name",
  });
  const pages: any[] = data?.query?.pages ?? [];
  return pages
    .sort((a, b) => a.index - b.index)
    .filter((p) => p.pageimage)
    .map((p) => ({ article: p.title, file: p.pageimage }));
}

async function articleFile(article: string): Promise<{ article: string; file: string }[]> {
  const data = await api({
    action: "query",
    titles: article,
    redirects: "1",
    prop: "pageimages",
    piprop: "name",
  });
  const page = data?.query?.pages?.[0];
  return page?.pageimage ? [{ article: page.title, file: page.pageimage }] : [];
}

interface FileInfo {
  url: string;
  width: number;
  mime: string;
  credit: string;
  alt: string;
}

/** Scaled URL + licence for a file; null when it isn't freely licensed. */
async function fileInfo(file: string): Promise<FileInfo | null> {
  const data = await api({
    action: "query",
    titles: `File:${file.replace(/^File:/, "")}`,
    prop: "imageinfo",
    iiprop: "url|size|mime|extmetadata",
    iiurlwidth: String(WIDTH),
  });
  const info = data?.query?.pages?.[0]?.imageinfo?.[0];
  if (!info) return null;
  const meta = info.extmetadata ?? {};
  const licence: string = meta.LicenseShortName?.value ?? "";
  if (meta.NonFree?.value === "true" || /fair use|non-free/i.test(licence)) return null;
  if (!/image\/(jpeg|png|webp)/.test(info.mime)) return null; // no SVG diagrams / GIFs
  if (info.width < MIN_WIDTH) return null;
  const artist = stripHtml(meta.Artist?.value ?? "").slice(0, 60);
  const description = stripHtml(meta.ImageDescription?.value ?? "").slice(0, 160);
  return {
    url: info.thumburl ?? info.url,
    width: info.width,
    mime: info.mime,
    credit: [artist || "Wikimedia Commons", licence].filter(Boolean).join(" · "),
    alt: description,
  };
}

// ── Per event ────────────────────────────────────────────────────────────
interface ReportRow {
  key: string;
  title: string;
  query?: string;
  article?: string;
  file?: string;
  image?: string;
  status: "found" | "none" | "skipped" | "dry-run";
}

async function processEvent(eraId: number, index: number, event: HistoricalEvent): Promise<ReportRow> {
  const key = `${eraId}:${index}`;
  const row: ReportRow = { key, title: event.title, status: "none" };

  let candidates: { article: string; file: string }[];
  if (key in overrides) {
    const o = overrides[key];
    if (o === null) return { ...row, status: "skipped" };
    candidates = o.startsWith("File:") ? [{ article: "(override)", file: o }] : await articleFile(o);
    row.query = `override: ${o}`;
  } else {
    row.query = searchQuery(event);
    candidates = await candidateFiles(row.query);
  }

  for (const c of candidates) {
    const info = await fileInfo(c.file);
    if (!info) continue;
    row.article = c.article;
    row.file = c.file;
    if (DRY) return { ...row, status: "dry-run" };

    const res = await get(info.url);
    if (!res) continue;
    const buf = new Uint8Array(await res.arrayBuffer());
    if (buf.byteLength < 4096) continue; // error stub, not a photo
    const ext = info.mime === "image/png" ? "png" : info.mime === "image/webp" ? "webp" : "jpg";
    const dir = join(ROOT, "public/images/events", `era-${pad(eraId)}`);
    mkdirSync(dir, { recursive: true });
    const filename = `e${pad(index + 1)}-${slugify(event.title)}.${ext}`;
    writeFileSync(join(dir, filename), buf);

    event.image = `/images/events/era-${pad(eraId)}/${filename}`;
    event.imageAlt = info.alt || `${c.article} — illustrating ${event.title}`;
    event.imageCredit = info.credit;
    return { ...row, image: event.image, status: "found" };
  }
  return row;
}

function emitEra(eraId: number) {
  const era = eras.find((e) => e.id === eraId)!;
  const nn = pad(era.id);
  const content = `// ============================================================================
// Era ${nn}: ${era.name} — ${era.events.length} events
// Content is canonical here; edit/add events in this file only.
// ============================================================================
import type { HistoricalEvent } from "../types";

export const era${nn}Events: HistoricalEvent[] = ${JSON.stringify(era.events, null, 2)};
`;
  writeFileSync(join(ROOT, `src/data/events/era${nn}.ts`), content);
}

// ── Run ──────────────────────────────────────────────────────────────────
const report: ReportRow[] = existsSync(REPORT) ? JSON.parse(readFileSync(REPORT, "utf8")) : [];
const reportByKey = new Map(report.map((r) => [r.key, r]));
let budget = LIMIT;

for (const era of eras) {
  if (ONLY_ERA !== null && era.id !== ONLY_ERA) continue;
  const queue = era.events
    .map((event, index) => ({ event, index }))
    .filter(({ event, index }) => !event.image || REDO.has(`${era.id}:${index}`))
    .slice(0, Math.max(0, budget));
  if (queue.length === 0) continue;
  budget -= queue.length;

  console.log(`Era ${pad(era.id)} ${era.name}: ${queue.length} events to match`);
  let found = 0;
  const work = [...queue];
  await Promise.all(
    Array.from({ length: CONCURRENCY }, async () => {
      while (work.length) {
        const { event, index } = work.shift()!;
        const row = await processEvent(era.id, index, event);
        reportByKey.set(row.key, row);
        if (row.status === "found" || row.status === "dry-run") found++;
        console.log(`  ${row.status.padEnd(7)} ${row.key.padEnd(6)} ${event.title.slice(0, 50)}  ←  ${row.article ?? "-"}`);
      }
    })
  );
  console.log(`  → ${found}/${queue.length} matched`);

  if (!DRY) emitEra(era.id);
  writeFileSync(REPORT, JSON.stringify([...reportByKey.values()], null, 2) + "\n");
}

const total = eras.reduce((n, e) => n + e.events.length, 0);
const withImage = eras.reduce((n, e) => n + e.events.filter((ev) => ev.image).length, 0);
console.log(`\n${withImage}/${total} events now have a hero image. Review ${REPORT}.`);
