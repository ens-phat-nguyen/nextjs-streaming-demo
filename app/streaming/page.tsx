import { Suspense } from "react";
import DemoLayout from "@/components/demo-layout";
import { DataCardAsync } from "@/components/streaming-section";
import SkeletonCard from "@/components/skeleton-card";
import { sections } from "@/lib/data";
import { streamingConfig } from "@/lib/demo-configs";

export const metadata = {
  title: "Streaming Demo — React Suspense + RSC",
  description:
    "Progressive rendering with per-card Suspense boundaries in Next.js App Router",
};

export default function StreamingPage() {
  return (
    <DemoLayout {...streamingConfig}>
      {/*
       * Each card gets its own <Suspense> boundary.
       * The server streams the skeleton fallback first, then replaces it
       * card-by-card as each fetch resolves on the server.
       */}
      {sections.map((section) => (
        <Suspense key={section} fallback={<SkeletonCard />}>
          <DataCardAsync section={section} />
        </Suspense>
      ))}
    </DemoLayout>
  );
}
