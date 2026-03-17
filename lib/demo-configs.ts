import type { DemoConfig } from "@/components/demo-layout";

export const streamingConfig: DemoConfig = {
  title: "Streaming with Suspense",
  description:
    "Each card is wrapped in its own Suspense boundary. The server streams skeleton HTML immediately, then streams each card as its fetch resolves — independently and in parallel.",
  color: "accent",
  steps: [
    {
      title: "Request Arrives",
      description:
        "Next.js renders the page. Suspense boundaries emit their fallback (skeleton) HTML immediately — no data needed yet.",
    },
    {
      title: "Skeletons Stream First",
      description:
        "The client receives and paints the skeleton grid in milliseconds, giving immediate visual feedback.",
    },
    {
      title: "Fetches Run in Parallel",
      description:
        "Each DataCardAsync fetches its section independently on the server. No card waits for another to finish.",
    },
    {
      title: "Cards Stream as They Resolve",
      description:
        "As each fetch completes, the server streams that card's HTML to the client, progressively replacing the skeleton.",
    },
  ],
  highlights: {
    title: "Benefits",
    cards: [
      {
        title: "Low Time to First Byte",
        description:
          "The server sends the first HTML chunk (skeletons) without waiting for any data to load.",
      },
      {
        title: "Progressive Rendering",
        description:
          "Cards trickle in as they're ready — users see real progress rather than a blank wait.",
      },
      {
        title: "Independent Concurrency",
        description:
          "Each card fetches in parallel. A slow card doesn't block faster ones from appearing.",
      },
    ],
  },
  cta: {
    href: "/non-streaming",
    label: "View Blocking Demo →",
    title: "Compare with Blocking",
    description:
      "See what happens when the server must await all data before sending any HTML.",
  },
};

export const blockingConfig: DemoConfig = {
  title: "Blocking (No Streaming)",
  description:
    "Without Suspense boundaries, the server must await all fetches before sending any HTML. Promise.all blocks the response until every piece of data is ready.",
  color: "secondary",
  steps: [
    {
      title: "Request Arrives",
      description:
        "The server encounters the async page component and starts executing. No HTML is sent to the client yet.",
    },
    {
      title: "All Fetches Start in Parallel",
      description:
        "Promise.all fires every section fetch simultaneously on the server.",
    },
    {
      title: "Server Waits for All",
      description:
        "The response is blocked until the slowest fetch completes. The bottleneck determines the total wait time.",
    },
    {
      title: "Entire Page Sent at Once",
      description:
        "Only after every fetch resolves does the server flush the complete HTML to the client — all cards appear simultaneously.",
    },
  ],
  highlights: {
    title: "Tradeoffs",
    cards: [
      {
        title: "Higher TTFB",
        description:
          "The response does not start until the slowest fetch completes, delaying the time to first byte for the entire page.",
      },
      {
        title: "All-or-Nothing Render",
        description:
          "Users see a blank data area until every card is ready, then all appear at once with no intermediate feedback.",
      },
      {
        title: "Amplified Bottleneck",
        description:
          "One slow fetch delays the entire page, even if every other piece of data was ready much sooner.",
      },
    ],
  },
  useCases: {
    title: "When Blocking Works Fine",
    items: [
      {
        icon: "✓",
        title: "Fast APIs",
        description:
          "If all endpoints respond in under 200ms the difference is barely perceptible.",
      },
      {
        icon: "✓",
        title: "Interdependent Data",
        description:
          "When later fetches depend on earlier results, partial rendering is not possible anyway.",
      },
      {
        icon: "✓",
        title: "Simple Pages",
        description:
          "A single small fetch is simpler to reason about without Suspense boundaries.",
      },
      {
        icon: "✓",
        title: "Static Generation (SSG/ISR)",
        description:
          "Fetch time happens at build time and does not affect user wait at all.",
      },
    ],
  },
  cta: {
    href: "/streaming",
    label: "View Streaming Demo →",
    title: "See the Difference",
    description:
      "Compare this blocking experience with progressive rendering using per-card Suspense boundaries.",
  },
};
