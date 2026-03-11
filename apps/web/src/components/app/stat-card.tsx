interface StatCardProps {
  label: string;
  value: string;
  highlight?: boolean;
  delay?: string;
  className?: string;
}

export function StatCard({
  label,
  value,
  highlight,
  delay = "",
  className = "",
}: Readonly<StatCardProps>) {
  return (
    <div
      className={`rounded-2xl border border-gray-100 p-4 animate-fade-up ${delay} ${className} overflow-hidden`}
      style={{
        borderColor: highlight ? "var(--color-ink)" : "var(--color-border)",
        backgroundColor: highlight ? "var(--color-ink)" : "white",
      }}
    >
      <p
        className="text-xs font-semibold mb-0.5 uppercase tracking-widest break-words"
        style={{
          color: highlight ? "rgba(255,255,255,0.5)" : "var(--color-muted)",
          fontFamily: "var(--font-display)",
        }}
      >
        {label}
      </p>
      <p
        className="text-lg font-black leading-tight break-words"
        style={{
          color: highlight ? "var(--color-accent)" : "var(--color-ink)",
          fontFamily: "var(--font-display)",
        }}
      >
        {value}
      </p>
    </div>
  );
}