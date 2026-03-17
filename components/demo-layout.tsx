import Link from "next/link";

interface Step {
  title: string;
  description: string;
}

interface HighlightCard {
  title: string;
  description: string;
}

interface UseCase {
  icon: string;
  title: string;
  description: string;
}

export interface DemoConfig {
  title: string;
  description: string;
  /** Controls the accent color used throughout the page chrome. */
  color: "accent" | "secondary";
  steps: Step[];
  highlights: { title: string; cards: HighlightCard[] };
  useCases?: { title: string; items: UseCase[] };
  cta: {
    href: string;
    label: string;
    title: string;
    description: string;
  };
}

interface DemoLayoutProps extends DemoConfig {
  children: React.ReactNode;
}

const scheme = {
  accent: {
    dot: "bg-accent",
    text: "text-accent",
    step: "bg-accent text-background",
    border: "border-accent/30",
    gradient: "from-accent/10 to-primary/10",
    btn: "bg-accent",
  },
  secondary: {
    dot: "bg-secondary",
    text: "text-secondary",
    step: "bg-secondary text-background",
    border: "border-secondary/30",
    gradient: "from-secondary/10 to-muted/10",
    btn: "bg-secondary",
  },
} as const;

export default function DemoLayout({
  title,
  description,
  color,
  steps,
  highlights,
  useCases,
  cta,
  children,
}: DemoLayoutProps) {
  const s = scheme[color];

  return (
    <div className="min-h-screen bg-linear-to-br from-background via-background to-primary/5 p-4 md:p-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-12">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground mb-6 transition-colors"
          >
            <span>←</span>
            <span>Back to Home</span>
          </Link>
          <h1 className="text-4xl md:text-5xl font-bold text-balance mb-4">
            {title}
          </h1>
          <p className="text-lg text-muted-foreground text-balance max-w-2xl">
            {description}
          </p>
        </div>

        {/* Live Demo */}
        <div className="bg-card border border-border rounded-2xl p-8 mb-12">
          <div className="flex items-center gap-3 mb-6">
            <div className={`w-4 h-4 rounded-full ${s.dot} animate-pulse`} />
            <h2 className="text-2xl font-bold">Live Demo</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {children}
          </div>
        </div>

        {/* How It Works */}
        <div className="bg-card border border-border rounded-2xl p-8 mb-12">
          <h2 className="text-2xl font-bold mb-6">How This Works</h2>
          <div className="space-y-4">
            {steps.map((step, i) => (
              <div key={i} className="flex gap-4">
                <div
                  className={`flex items-center justify-center w-8 h-8 rounded-full ${s.step} font-bold shrink-0 text-sm`}
                >
                  {i + 1}
                </div>
                <div>
                  <h3 className="font-semibold mb-1">{step.title}</h3>
                  <p className="text-sm text-muted-foreground">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Highlight Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {highlights.cards.map((card, i) => (
            <div
              key={i}
              className="bg-card border border-border rounded-xl p-6"
            >
              <h3 className={`font-bold text-lg mb-3 ${s.text}`}>
                {card.title}
              </h3>
              <p className="text-sm text-muted-foreground">
                {card.description}
              </p>
            </div>
          ))}
        </div>

        {/* Optional: When to Use */}
        {useCases && (
          <div className="bg-card border border-border rounded-2xl p-8 mb-12">
            <h2 className="text-2xl font-bold mb-6">{useCases.title}</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {useCases.items.map((item, i) => (
                <div key={i} className="flex gap-4">
                  <span className="text-2xl">{item.icon}</span>
                  <div>
                    <h3 className="font-semibold mb-1">{item.title}</h3>
                    <p className="text-sm text-muted-foreground">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* CTA */}
        <div
          className={`bg-linear-to-r ${s.gradient} border ${s.border} rounded-2xl p-8 text-center`}
        >
          <h3 className="text-2xl font-bold mb-3">{cta.title}</h3>
          <p className="text-muted-foreground mb-6">{cta.description}</p>
          <Link href={cta.href}>
            <div
              className={`inline-block px-6 py-3 ${s.btn} hover:shadow-lg text-background font-semibold rounded-lg transition-all`}
            >
              {cta.label}
            </div>
          </Link>
        </div>
      </div>
    </div>
  );
}
