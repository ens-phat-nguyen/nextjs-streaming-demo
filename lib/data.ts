export interface DataItem {
  id: string;
  title: string;
  count: number;
  trend: number;
  description: string;
}

export const sections = [
  "users",
  "analytics",
  "revenue",
  "engagement",
  "conversion",
  "performance",
] as const;

export type Section = (typeof sections)[number];

/**
 * Server-side data fetching utility.
 * Used directly by RSC pages — not an HTTP route handler (those live in app/api/).
 */
export async function fetchData(section: string): Promise<DataItem | null> {
  try {
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000"}/api/data?section=${section}`,
      { cache: "no-store" },
    );
    if (!res.ok) return null;
    const json = await res.json();
    return json.data as DataItem;
  } catch (error) {
    console.error(`Error fetching ${section}:`, error);
    return null;
  }
}
