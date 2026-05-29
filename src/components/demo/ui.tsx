import { ReactNode } from "react";
import { Check } from "lucide-react";

export function Card({ children, className = "", style }: { children: ReactNode; className?: string; style?: React.CSSProperties }) {
  return (
    <div style={style} className={`rounded-xl bg-card shadow-[0_2px_12px_-4px_rgba(13,59,79,0.12)] border border-border/60 ${className}`}>
      {children}
    </div>
  );
}

export function Badge({
  children, tone = "success",
}: { children: ReactNode; tone?: "success" | "warning" | "teal" | "danger" | "muted" }) {
  const tones = {
    success: "bg-success/10 text-success border-success/30",
    warning: "bg-warning/15 text-warning-foreground border-warning/40",
    teal: "bg-teal/10 text-teal border-teal/30",
    danger: "bg-danger/10 text-danger border-danger/30",
    muted: "bg-muted text-muted-foreground border-border",
  };
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold ${tones[tone]}`}>
      {children}
    </span>
  );
}

export function SuccessBadge({ children }: { children: ReactNode }) {
  return (
    <Badge tone="success">
      <Check className="h-3.5 w-3.5" /> {children}
    </Badge>
  );
}

export function StepFooter({ onNext, label = "Next Step", disabled }: { onNext: () => void; label?: string; disabled?: boolean }) {
  return (
    <div className="mt-8 flex justify-end">
      <button
        onClick={onNext}
        disabled={disabled}
        className="group inline-flex items-center gap-2 rounded-lg bg-header px-6 py-3 text-sm font-semibold text-header-foreground shadow-lg hover:shadow-xl transition-all hover:translate-x-0.5 disabled:opacity-40 disabled:cursor-not-allowed"
      >
        {label}
        <span className="transition-transform group-hover:translate-x-1">→</span>
      </button>
    </div>
  );
}

export function StepHeading({ index, title, subtitle }: { index: number; title: string; subtitle?: string }) {
  return (
    <div className="mb-6">
      <p className="text-xs font-bold tracking-widest text-teal uppercase">Step {index}</p>
      <h2 className="mt-1 text-2xl md:text-3xl font-bold text-foreground">{title}</h2>
      {subtitle && <p className="mt-1 text-sm text-muted-foreground">{subtitle}</p>}
    </div>
  );
}

export function EmailCard({
  from, to, subject, time = "12:33 PM", children, outgoing,
}: { from: string; to: string; subject: string; time?: string; children: ReactNode; outgoing?: boolean }) {
  const initial = from[0].toUpperCase();
  return (
    <Card className="overflow-hidden animate-fade-up">
      <div className="border-b px-5 py-3 bg-muted/30">
        <p className="text-sm font-semibold">{subject}</p>
      </div>
      <div className="p-5">
        <div className="flex items-start gap-3">
          <div className={`grid h-10 w-10 shrink-0 place-items-center rounded-full text-white text-sm font-bold ${outgoing ? "bg-header" : "bg-pink-500"}`}>
            {outgoing ? "🤖" : initial}
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <p className="text-sm font-semibold truncate">{from}</p>
              <p className="text-xs text-muted-foreground">{time}</p>
            </div>
            <p className="text-xs text-muted-foreground">to {to}</p>
            <div className="mt-3 text-sm leading-relaxed text-foreground/90 space-y-2">
              {children}
            </div>
          </div>
        </div>
      </div>
    </Card>
  );
}
