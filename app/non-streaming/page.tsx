import DemoLayout from "@/components/demo-layout";
import DataCard from "@/components/data-card";
import { fetchData, sections } from "@/lib/data";
import { blockingConfig } from "@/lib/demo-configs";

export const metadata = {
  title: "Blocking Demo — No Streaming",
  description:
    "Blocking server-side rendering without Suspense in Next.js App Router",
};

export default async function NonStreamingPage() {
  /*
   * await Promise.all — blocks the server response until ALL fetches resolve.
   * Without a Suspense boundary, no HTML is sent until every item is ready.
   */
  const data = await Promise.all(sections.map((section) => fetchData(section)));

  return (
    <DemoLayout {...blockingConfig}>
      {data
        .filter((item): item is NonNullable<typeof item> => item !== null)
        .map((item) => (
          <div key={item.id} className="animate-slide-in">
            <DataCard {...item} />
          </div>
        ))}
    </DemoLayout>
  );
}
