import { getCollection, type CollectionEntry } from "astro:content";

export type Note = CollectionEntry<"notes">;

/** Published notes, newest first. Drafts are included only in dev. */
export async function getNotes(): Promise<Note[]> {
  const notes = await getCollection("notes", ({ data }) => import.meta.env.DEV || !data.draft);
  return notes.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

export function formatDate(date: Date, style: "short" | "long" = "short"): string {
  return date
    .toLocaleDateString("en-CA", {
      month: style === "short" ? "short" : "long",
      year: "numeric",
      timeZone: "UTC",
    })
    .toLowerCase();
}
