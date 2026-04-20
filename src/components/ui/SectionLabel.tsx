export function SectionLabel({
  number,
  children,
  align = "left",
}: {
  number: string;
  children: React.ReactNode;
  align?: "left" | "right";
}) {
  return (
    <div
      className={`font-mono text-[11px] uppercase tracking-[0.22em] text-taupe flex items-center gap-3 ${
        align === "right" ? "justify-end" : "justify-start"
      }`}
    >
      <span className="text-burnt">{number}</span>
      <span className="inline-block w-8 h-px bg-taupe/40" />
      <span>{children}</span>
    </div>
  );
}
