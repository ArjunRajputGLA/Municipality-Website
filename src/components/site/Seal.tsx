export function Seal({ className = "h-9 w-9" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} role="img" aria-label="City of Meridian seal">
      <rect x="0.75" y="0.75" width="46.5" height="46.5" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <path
        d="M9 27c0-8.3 6.7-15 15-15s15 6.7 15 15"
        fill="none"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="square"
      />
      <line x1="9" y1="33" x2="39" y2="33" stroke="currentColor" strokeWidth="2" />
      <line x1="12" y1="37" x2="36" y2="37" stroke="currentColor" strokeWidth="2" />
      <line x1="15" y1="41" x2="33" y2="41" stroke="currentColor" strokeWidth="2" />
    </svg>
  );
}

export function Wordmark({ compact = false }: { compact?: boolean }) {
  return (
    <span className="flex items-center gap-3">
      <Seal className={compact ? "h-7 w-7 text-green" : "h-10 w-10 text-green"} />
      <span className="flex flex-col leading-none">
        <span
          className="font-display font-bold uppercase"
          style={{ letterSpacing: "0.14em", fontSize: compact ? 13 : 15 }}
        >
          City of Meridian
        </span>
        {!compact && (
          <span className="eyebrow mt-1 text-muted-foreground" style={{ fontSize: 11 }}>
            Est. 1868 · Serving every ward
          </span>
        )}
      </span>
    </span>
  );
}

/** The arch motif used as watermark, divider, empty-state art and loader. Four places only. */
export function ArchMotif({
  className = "",
  variant = "line",
}: {
  className?: string;
  variant?: "line" | "watermark" | "divider";
}) {
  if (variant === "divider") {
    return (
      <svg
        viewBox="0 0 120 24"
        className={className}
        aria-hidden="true"
        preserveAspectRatio="xMidYMid meet"
      >
        <path d="M30 18c0-16.6 13.4-30 30-30s30 13.4 30 30" fill="none" stroke="currentColor" strokeWidth="2" />
        <line x1="24" y1="20" x2="96" y2="20" stroke="currentColor" strokeWidth="1" />
        <line x1="34" y1="23" x2="86" y2="23" stroke="currentColor" strokeWidth="1" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 200 140" className={className} aria-hidden="true">
      <path
        d="M30 100c0-38.7 31.3-70 70-70s70 31.3 70 70"
        fill="none"
        stroke="currentColor"
        strokeWidth={variant === "watermark" ? 4 : 3}
      />
      <line x1="16" y1="112" x2="184" y2="112" stroke="currentColor" strokeWidth="2" />
      <line x1="36" y1="122" x2="164" y2="122" stroke="currentColor" strokeWidth="2" />
      <line x1="56" y1="132" x2="144" y2="132" stroke="currentColor" strokeWidth="2" />
    </svg>
  );
}
