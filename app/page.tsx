import DemoCard from "@/components/demo-card";

export const metadata = {
  title: "Streaming vs Blocking — Next.js RSC Demo",
  description:
    "Compare progressive rendering with React Suspense against blocking server-side rendering in Next.js App Router.",
};

export default function Home() {
  return (
    <div className="min-h-screen bg-linear-to-br from-background via-background to-primary/5 flex items-center justify-center p-4">
      <div className="max-w-4xl w-full">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-6xl font-bold text-balance mb-6">
            Streaming vs Blocking
          </h1>
          <p className="text-xl text-muted-foreground text-balance mb-8">
            Both approaches use React Server Components on the server. The
            difference is whether Suspense boundaries let content stream to the
            client progressively, or whether the server blocks until all data is
            ready.
          </p>
        </div>

        {/* Demo Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          <DemoCard
            href="/streaming"
            icon="⚡"
            title="With Streaming"
            color="accent"
            description="Each data card is an async RSC wrapped in its own Suspense boundary. The server streams skeleton HTML immediately and flushes each card as its fetch resolves — independently."
            items={[
              { label: "Skeletons render instantly", positive: true },
              { label: "Cards stream in as they resolve", positive: true },
              { label: "Slow fetches don't block fast ones", positive: true },
              { label: "Low time to first byte", positive: true },
            ]}
            cta="Explore Streaming Demo"
          />
          <DemoCard
            href="/non-streaming"
            icon="⏳"
            title="Without Streaming"
            color="secondary"
            description="The page component awaits Promise.all before returning any HTML. The server holds the response until every fetch completes, then sends the full page at once."
            items={[
              { label: "No content until all data is ready", positive: false },
              { label: "Slowest fetch blocks the whole page", positive: false },
              { label: "All cards appear simultaneously", positive: false },
              { label: "Higher time to first byte", positive: false },
            ]}
            cta="Explore Blocking Demo"
          />
        </div>

        {/* Why Streaming Matters */}
        <div className="bg-card border border-border rounded-2xl p-8">
          <h3 className="text-2xl font-bold mb-6">Why Streaming Matters</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="flex flex-col">
              <h4 className="font-semibold text-accent mb-2">
                Perceived Speed
              </h4>
              <p className="text-sm text-muted-foreground">
                Users see skeleton UI within milliseconds. Visible progress
                feels faster than a blank wait even if total load time is the
                same.
              </p>
            </div>
            <div className="flex flex-col">
              <h4 className="font-semibold text-accent mb-2">
                Independent Sections
              </h4>
              <p className="text-sm text-muted-foreground">
                Each Suspense boundary resolves on its own. A slow API call only
                delays that card, not the entire page.
              </p>
            </div>
            <div className="flex flex-col">
              <h4 className="font-semibold text-accent mb-2">Lower TTFB</h4>
              <p className="text-sm text-muted-foreground">
                The server flushes the first HTML chunk before any data fetch
                completes, improving time to first byte and Core Web Vitals.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
