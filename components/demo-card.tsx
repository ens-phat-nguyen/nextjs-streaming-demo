import Link from "next/link";

interface DemoCardProps {
  href: string;
  icon: string;
  title: string;
  description: string;
  items: { label: string; positive: boolean }[];
  cta: string;
  color: "accent" | "secondary";
}

export default function DemoCard({
  href,
  icon,
  title,
  description,
  items,
  cta,
  color,
}: DemoCardProps) {
  const s = {
    accent: {
      border: "hover:border-accent hover:shadow-accent/20",
      iconBg: "bg-linear-to-br from-accent to-primary",
      bar: "bg-linear-to-r from-accent to-primary",
      tick: "text-accent",
      btn: "bg-linear-to-r from-accent to-primary",
    },
    secondary: {
      border: "hover:border-secondary hover:shadow-secondary/20",
      iconBg: "bg-linear-to-br from-secondary to-muted",
      bar: "bg-linear-to-r from-secondary to-muted",
      tick: "text-secondary",
      btn: "bg-linear-to-r from-secondary to-muted",
    },
  }[color];

  return (
    <Link href={href}>
      <div
        className={`bg-card border-2 border-border rounded-2xl p-8 cursor-pointer transition-all duration-300 hover:shadow-lg ${s.border} group`}
      >
        <div className="mb-4">
          <div
            className={`w-16 h-16 rounded-full ${s.iconBg} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}
          >
            <span className="text-2xl">{icon}</span>
          </div>
          <h2 className="text-3xl font-bold mb-2">{title}</h2>
          <div
            className={`w-12 h-1 ${s.bar} rounded-full group-hover:w-20 transition-all`}
          />
        </div>

        <p className="text-muted-foreground mb-6 leading-relaxed">
          {description}
        </p>

        <ul className="space-y-3 mb-8">
          {items.map(({ label, positive }) => (
            <li key={label} className="flex items-center gap-3">
              <span className={s.tick}>{positive ? "✓" : "✗"}</span>
              <span className="text-sm">{label}</span>
            </li>
          ))}
        </ul>

        <div
          className={`inline-block px-6 py-3 ${s.btn} text-background font-semibold rounded-lg group-hover:shadow-lg transition-all`}
        >
          {cta}
        </div>
      </div>
    </Link>
  );
}
