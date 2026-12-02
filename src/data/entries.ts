import { getCollection } from "astro:content";

// Drafts show while you work (`npm run dev`) and are left out of the built site.
const live = ({ data }: { data: { draft: boolean } }) => import.meta.env.DEV || !data.draft;
const newestFirst = (a: { data: { date: Date } }, b: { data: { date: Date } }) =>
  b.data.date.valueOf() - a.data.date.valueOf();

export const trips = async () => (await getCollection("field-notes", live)).sort(newestFirst);
export const essays = async () => (await getCollection("writing", live)).sort(newestFirst);

export const monthYear = (date: Date) =>
  date.toLocaleDateString("en-US", { month: "long", year: "numeric", timeZone: "UTC" });
