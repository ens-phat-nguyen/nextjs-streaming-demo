# Streaming vs Blocking — Next.js RSC Demo

A side-by-side demonstration of two server-rendering strategies in the **Next.js App Router**: progressive streaming with React Suspense versus blocking server-side rendering with `Promise.all`.

## Screenshot

<!-- Replace the line below with your actual screenshot once ready -->

![Streaming vs Blocking Demo](/docs/image.png)

---

## What This Demos

### ⚡ Streaming (with Suspense)

Each data card is an async React Server Component wrapped in its own `<Suspense>` boundary. The server:

1. Sends the full page shell + skeleton HTML **immediately** (no data needed yet)
2. Resolves each card's fetch **independently and in parallel** on the server
3. **Streams each card** to the client as its fetch completes

The result: the page is visible within milliseconds and cards trickle in as they become ready. A slow fetch only delays that one card.

### ⏳ Blocking (without Suspense)

The page component calls `await Promise.all(...)` before returning any JSX. The server:

1. Fires all fetches in parallel
2. **Holds the response** until the slowest fetch resolves
3. Sends the complete page HTML in a single flush

The result: nothing renders until every card is ready. The slowest fetch is the bottleneck for the entire page.

---

## Project Structure

```text
app/
  page.tsx                  # Home — links to both demos
  streaming/
    page.tsx                # Streaming demo page
  non-streaming/
    page.tsx                # Blocking demo page
  api/
    data/
      route.ts              # Simulated data API with configurable delays

components/
  demo-card.tsx             # Reusable home-page card link
  demo-layout.tsx           # Shared page chrome (header, steps, highlights, CTA)
  streaming-section.tsx     # DataCardAsync — async RSC for the streaming demo
  data-card.tsx             # Metric card UI
  skeleton-card.tsx         # Skeleton placeholder shown as Suspense fallback

lib/
  data.ts                   # DataItem type, sections list, fetchData utility
  demo-configs.ts           # DemoConfig objects for both pages
```

---

## Getting Started

```bash
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

### Build

```bash
pnpm build
pnpm start
```

---

## How the Streaming Demo Works

```tsx
// app/streaming/page.tsx (simplified)
export default function StreamingPage() {
  return (
    <DemoLayout {...streamingConfig}>
      {sections.map((section) => (
        // Each card gets its own Suspense boundary.
        // The server streams skeleton → real card independently per section.
        <Suspense key={section} fallback={<SkeletonCard />}>
          <DataCardAsync section={section} />
        </Suspense>
      ))}
    </DemoLayout>
  );
}
```

## How the Blocking Demo Works

```tsx
// app/non-streaming/page.tsx (simplified)
export default async function NonStreamingPage() {
  // Blocks the entire response until all fetches resolve.
  const data = await Promise.all(sections.map(fetchData));

  return (
    <DemoLayout {...blockingConfig}>
      {data.filter(Boolean).map((item) => (
        <DataCard key={item.id} {...item} />
      ))}
    </DemoLayout>
  );
}
```

---

## Simulated API Delays

Each metric section has a different artificial delay to make the streaming effect clearly visible:

| Section     | Delay    |
| ----------- | -------- |
| users       | 3 000 ms |
| analytics   | 4 000 ms |
| revenue     | 5 000 ms |
| engagement  | 3 500 ms |
| conversion  | 4 500 ms |
| performance | 3 200 ms |

In the **streaming** demo, the first card appears after ~3 s and the last after ~5 s.  
In the **blocking** demo, nothing appears until all ~5 s have elapsed.

---

## Tech Stack

- [Next.js 15](https://nextjs.org/) — App Router, React Server Components
- [React 19](https://react.dev/) — Suspense, async RSC
- [Tailwind CSS v4](https://tailwindcss.com/)
- [shadcn/ui](https://ui.shadcn.com/) component primitives
- [TypeScript](https://www.typescriptlang.org/)
