interface DataCardProps {
  id: string;
  title: string;
  count: number;
  trend: number;
  description: string;
}

export default function DataCard({
  title,
  count,
  trend,
  description,
}: DataCardProps) {
  const isPositive = trend >= 0;

  return (
    <div className="bg-card rounded-xl p-6 border border-border hover:border-accent/50 transition-all duration-300">
      <div className="space-y-4">
        <div className="flex justify-between items-start">
          <div>
            <h3 className="font-semibold text-foreground">{title}</h3>
            <p className="text-muted-foreground text-sm mt-1">{description}</p>
          </div>
          <span
            className={`text-sm font-semibold ${isPositive ? "text-accent" : "text-secondary"}`}
          >
            {isPositive ? "+" : ""}
            {trend.toFixed(1)}%
          </span>
        </div>

        <div className="flex items-baseline gap-2">
          <span className="text-3xl font-bold text-foreground">
            {typeof count === "number" ? count.toLocaleString() : count}
          </span>
          <span className="text-muted-foreground text-xs">
            {isPositive ? "↑" : "↓"} this month
          </span>
        </div>

        <div className="w-full bg-muted rounded-full h-2 overflow-hidden">
          <div
            className={`h-full rounded-full transition-all duration-500 ${
              isPositive
                ? "bg-linear-to-r from-accent to-primary"
                : "bg-linear-to-r from-secondary to-destructive"
            }`}
            style={{ width: `${Math.min(Math.abs(trend) * 5, 100)}%` }}
          ></div>
        </div>
      </div>
    </div>
  );
}
