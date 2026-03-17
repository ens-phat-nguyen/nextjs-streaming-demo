import DataCard from "@/components/data-card";
import { fetchData } from "@/lib/data";

/**
 * Async RSC: fetches one section of data and renders its card.
 * Must be wrapped in <Suspense> at the call site for streaming to work.
 */
export async function DataCardAsync({ section }: { section: string }) {
  const data = await fetchData(section);
  if (!data) return null;

  return (
    <div className="animate-slide-in">
      <DataCard {...data} />
    </div>
  );
}
