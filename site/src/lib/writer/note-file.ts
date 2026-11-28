/** Reading and writing a note's Markdown file (frontmatter + body). Matches src/content.config.ts. */

export type NoteDoc = {
  title: string;
  date: string; // YYYY-MM-DD
  teaser: string;
  tags: string[];
  draft: boolean;
  body: string;
};

export function today(): string {
  const d = new Date();
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

export function emptyNote(): NoteDoc {
  return { title: "", date: today(), teaser: "", tags: [], draft: true, body: "" };
}

export function parseNote(raw: string): NoteDoc {
  const doc: NoteDoc = { ...emptyNote(), draft: false };
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  if (!match) {
    doc.body = raw;
    return doc;
  }

  let lastKey = "";
  for (const line of match[1].split(/\r?\n/)) {
    const item = line.match(/^\s*-\s+(.*)$/); // block-style list entry
    if (item && lastKey === "tags") {
      doc.tags.push(scalar(item[1]));
      continue;
    }
    const kv = line.match(/^([A-Za-z_]+):\s*(.*)$/);
    if (!kv) continue;
    const [, key, value] = kv;
    lastKey = key;
    if (key === "title") doc.title = scalar(value);
    else if (key === "date") doc.date = scalar(value).slice(0, 10);
    else if (key === "teaser") doc.teaser = scalar(value);
    else if (key === "tags") doc.tags = flowList(value);
    else if (key === "draft") doc.draft = value.trim() === "true";
  }
  doc.body = match[2].replace(/^\s*\n/, "");
  return doc;
}

export function serializeNote(doc: NoteDoc): string {
  // JSON strings are valid YAML double-quoted strings, so quotes and colons are safe.
  const tags = `[${doc.tags.map((t) => JSON.stringify(t)).join(", ")}]`;
  return [
    "---",
    `title: ${JSON.stringify(doc.title)}`,
    `date: ${doc.date}`,
    `teaser: ${JSON.stringify(doc.teaser)}`,
    `tags: ${tags}`,
    `draft: ${doc.draft}`,
    "---",
    "",
    doc.body.trimEnd(),
    "",
  ].join("\n");
}

/** "How far can a laptop get?" → "how-far-can-a-laptop-get" */
export function slugify(title: string): string {
  const slug = title
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 60)
    .replace(/-+$/, "");
  return slug || "note";
}

function scalar(value: string): string {
  const v = value.trim();
  if (v.startsWith('"')) {
    try {
      return JSON.parse(v);
    } catch {
      /* fall through */
    }
  }
  if (v.startsWith("'") && v.endsWith("'") && v.length > 1) return v.slice(1, -1).replace(/''/g, "'");
  return v;
}

function flowList(value: string): string[] {
  const v = value.trim();
  if (!v) return [];
  if (!v.startsWith("[")) return [scalar(v)];
  return v
    .slice(1, -1)
    .split(",")
    .map((s) => scalar(s))
    .filter(Boolean);
}
