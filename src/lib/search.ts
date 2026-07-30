import { services } from "@/data/services";
import { departments } from "@/data/departments";
import { news } from "@/data/news";
import { events } from "@/data/events";
import { tenders } from "@/data/tenders";
import { notices } from "@/data/notices";
import { jobs } from "@/data/jobs";
import { wards } from "@/data/wards";
import { payments } from "@/data/payments";

export type ResultType =
  | "Services"
  | "Departments"
  | "News"
  | "Events"
  | "Tenders"
  | "Notices"
  | "Jobs"
  | "Wards"
  | "Payments";

export interface SearchResult {
  type: ResultType;
  title: string;
  description: string;
  to: string;
  score: number;
}

export interface GroupedResults {
  groups: { type: ResultType; results: SearchResult[] }[];
  total: number;
  correctedFrom?: string;
  correctedTo?: string;
}

const normalise = (s: string) => s.toLowerCase().replace(/[^a-z0-9\s]/g, " ").replace(/\s+/g, " ").trim();

/** Cheap edit-distance-1 check so "propaty tax" still finds "property tax". */
function closeEnough(a: string, b: string) {
  if (Math.abs(a.length - b.length) > 2) return false;
  let i = 0;
  let j = 0;
  let edits = 0;
  while (i < a.length && j < b.length) {
    if (a[i] === b[j]) {
      i++;
      j++;
      continue;
    }
    edits++;
    if (edits > 2) return false;
    if (a.length > b.length) i++;
    else if (a.length < b.length) j++;
    else {
      i++;
      j++;
    }
  }
  return edits + (a.length - i) + (b.length - j) <= 2;
}

function scoreText(query: string, haystack: string, weight: number) {
  const q = normalise(query);
  const h = normalise(haystack);
  if (!q) return 0;
  if (h === q) return 100 * weight;
  if (h.startsWith(q)) return 70 * weight;
  if (h.includes(q)) return 50 * weight;
  const qWords = q.split(" ");
  const hWords = h.split(" ");
  let hits = 0;
  for (const qw of qWords) {
    if (hWords.some((hw) => hw.startsWith(qw) || closeEnough(qw, hw))) hits++;
  }
  return hits ? (30 * weight * hits) / qWords.length : 0;
}

export function search(query: string, limitPerGroup = 5): GroupedResults {
  const q = query.trim();
  if (q.length < 2) return { groups: [], total: 0 };

  const results: SearchResult[] = [];

  // 1. Services
  for (const s of services) {
    const score = Math.max(
      scoreText(q, s.title, 1),
      scoreText(q, s.shortDescription, 0.5),
      scoreText(q, s.longDescription || "", 0.3),
      ...(s.aliases ?? []).map((a) => scoreText(q, a, 0.95)),
    );
    if (score > 0)
      results.push({
        type: "Services",
        title: s.title,
        description: s.shortDescription,
        to: `/services/${s.slug}`,
        score,
      });
  }

  // 2. Departments
  for (const d of departments) {
    const score = Math.max(scoreText(q, d.name, 1), scoreText(q, d.mission, 0.4));
    if (score > 0)
      results.push({
        type: "Departments",
        title: d.name,
        description: d.mission,
        to: `/departments/${d.slug}`,
        score,
      });
  }

  // 3. News
  for (const n of news) {
    const score = Math.max(scoreText(q, n.title, 0.9), scoreText(q, n.dek, 0.4));
    if (score > 0)
      results.push({ type: "News", title: n.title, description: n.dek, to: `/news/${n.slug}`, score });
  }

  // 4. Events
  for (const e of events) {
    const score = Math.max(scoreText(q, e.title, 0.9), scoreText(q, e.description, 0.4));
    if (score > 0)
      results.push({
        type: "Events",
        title: e.title,
        description: e.description,
        to: `/events`,
        score,
      });
  }

  // 5. Tenders
  for (const t of tenders) {
    const score = Math.max(scoreText(q, t.title, 0.9), scoreText(q, t.reference, 1.0), scoreText(q, t.scope, 0.4));
    if (score > 0)
      results.push({
        type: "Tenders",
        title: `${t.reference}: ${t.title}`,
        description: t.scope,
        to: `/business/tenders`,
        score,
      });
  }

  // 6. Notices
  for (const n of notices) {
    const score = Math.max(scoreText(q, n.title, 0.9), scoreText(q, n.reference, 1.0), scoreText(q, n.body, 0.4));
    if (score > 0)
      results.push({
        type: "Notices",
        title: n.title,
        description: n.body,
        to: `/government/notices`,
        score,
      });
  }

  // 7. Jobs
  for (const j of jobs) {
    const score = Math.max(scoreText(q, j.title, 1.0), scoreText(q, j.summary, 0.4));
    if (score > 0)
      results.push({
        type: "Jobs",
        title: j.title,
        description: `${j.department} • ${j.salaryRange} • ${j.location}`,
        to: `/jobs`,
        score,
      });
  }

  // 8. Wards
  for (const w of wards) {
    const score = Math.max(
      scoreText(q, `Ward ${w.number}`, 1.0),
      scoreText(q, w.name, 1.0),
      scoreText(q, w.councillorName, 0.8),
      scoreText(q, w.boundaryDescription, 0.4)
    );
    if (score > 0)
      results.push({
        type: "Wards",
        title: `Ward ${w.number}: ${w.name}`,
        description: `Councillor: ${w.councillorName} • Waste Day: ${w.wasteCollectionDay}`,
        to: `/government/wards`,
        score,
      });
  }

  // 9. Payments
  for (const p of payments) {
    const score = Math.max(scoreText(q, p.title, 1.0), scoreText(q, p.description, 0.5));
    if (score > 0)
      results.push({
        type: "Payments",
        title: p.title,
        description: p.description,
        to: p.url,
        score,
      });
  }

  results.sort((a, b) => b.score - a.score);

  const order: ResultType[] = [
    "Services",
    "Payments",
    "Departments",
    "Wards",
    "Jobs",
    "News",
    "Events",
    "Tenders",
    "Notices",
  ];

  const groups = order
    .map((type) => ({ type, results: results.filter((r) => r.type === type).slice(0, limitPerGroup) }))
    .filter((g) => g.results.length > 0);

  return { groups, total: results.length };
}

export function highlight(text: string, query: string) {
  const q = query.trim();
  if (q.length < 2) return [{ text, match: false }];
  const idx = text.toLowerCase().indexOf(q.toLowerCase());
  if (idx === -1) return [{ text, match: false }];
  return [
    { text: text.slice(0, idx), match: false },
    { text: text.slice(idx, idx + q.length), match: true },
    { text: text.slice(idx + q.length), match: false },
  ].filter((p) => p.text.length > 0);
}

export const popularSearches = [
  "Bin day",
  "Property tax",
  "Pothole",
  "Building permit",
  "Dog licence",
  "City jobs",
  "Tenders",
  "Cooling centres",
];
