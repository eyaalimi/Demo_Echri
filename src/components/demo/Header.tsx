import { Users, X, Shield, UserCircle2 } from "lucide-react";
import { useState } from "react";

function EchriLogo({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      {/* Robot antenna */}
      <line x1="16" y1="8" x2="16" y2="14" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
      <circle cx="16" cy="6" r="2" fill="#5BCEC2" />
      {/* Robot head */}
      <rect x="8" y="14" width="16" height="13" rx="2" fill="currentColor" />
      <circle cx="13" cy="20.5" r="1.6" fill="#5BCEC2" />
      <circle cx="19" cy="20.5" r="1.6" fill="#5BCEC2" />
      {/* Robot body */}
      <rect x="10" y="28" width="12" height="13" rx="1.5" fill="currentColor" />
      <circle cx="16" cy="34" r="1.5" fill="#5BCEC2" />
      {/* Robot legs */}
      <rect x="11" y="42" width="3.5" height="6" rx="1" fill="currentColor" />
      <rect x="17.5" y="42" width="3.5" height="6" rx="1" fill="currentColor" />
      {/* Arm to cart */}
      <path d="M22 31 L30 25" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" fill="none" />
      {/* Cart */}
      <path d="M30 23 L34 23 L36 26 L36 42 L54 42 L54 26 L36 26" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" fill="none" />
      <line x1="37" y1="33" x2="53" y2="33" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      {/* Cart wheels */}
      <circle cx="40" cy="47" r="3" fill="#5BCEC2" />
      <circle cx="50" cy="47" r="3" fill="#5BCEC2" />
    </svg>
  );
}

const team = [
  { name: "Admin", role: "admin", dept: "—", email: "admin@draexlmaier.com", joined: "4/16/2026", color: "bg-[oklch(0.32_0.06_220)]", isAdmin: true },
  { name: "eya", role: "employee", dept: "IT", email: "alimieyaa@gmail.com", joined: "4/20/2026", color: "bg-success", isAdmin: false },
  { name: "Eya", role: "employee", dept: "Procurement", email: "eyaaformation@gmail.com", joined: "4/20/2026", color: "bg-teal", isAdmin: false },
];

export function DemoHeader({ step, total }: { step: number; total: number }) {
  const [open, setOpen] = useState(false);
  const progress = (step / total) * 100;

  return (
    <>
      <header className="sticky top-0 z-40 bg-header text-header-foreground shadow-lg">
        <div className="relative flex items-center justify-between px-6 py-4">
          <div className="flex items-center gap-3">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full rounded-full bg-success opacity-75 live-dot" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-success" />
            </span>
            <span className="text-xs font-semibold tracking-wider uppercase opacity-80">Live</span>
            <div className="ml-4 flex items-center gap-2">
              <div className="grid h-9 w-9 place-items-center rounded-lg bg-white/10 text-white">
                <EchriLogo className="h-6 w-6" />
              </div>
              <div>
                <h1 className="text-base font-bold leading-tight">Echri</h1>
                <p className="text-[11px] opacity-70 leading-tight">Live Demo Pipeline</p>
              </div>
            </div>
          </div>

          <div className="hidden md:flex items-center gap-2 text-xs">
            <span className="opacity-70">Step</span>
            <span className="font-bold">{step}</span>
            <span className="opacity-50">of {total}</span>
          </div>

          <button
            onClick={() => setOpen(true)}
            className="flex items-center gap-2 rounded-lg bg-white/10 px-3 py-2 text-sm hover:bg-white/20 transition"
          >
            <Users className="h-4 w-4" />
            <span className="hidden sm:inline">Team</span>
          </button>
        </div>
        <div className="h-1 bg-white/10">
          <div
            className="h-full bg-success transition-all duration-500 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
      </header>

      {/* Team slide-out */}
      {open && (
        <div className="fixed inset-0 z-50">
          <div className="absolute inset-0 bg-black/40 animate-fade-up" onClick={() => setOpen(false)} />
          <aside className="absolute right-0 top-0 h-full w-[26rem] max-w-full bg-card shadow-2xl animate-slide-right p-6 overflow-y-auto">
            <div className="flex items-center justify-between mb-1">
              <div className="flex items-center gap-2">
                <Users className="h-5 w-5 text-teal" />
                <h2 className="text-lg font-bold">Team Members</h2>
                <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-semibold text-muted-foreground">{team.length}</span>
              </div>
              <button onClick={() => setOpen(false)} className="rounded-md p-1 hover:bg-muted">
                <X className="h-5 w-5" />
              </button>
            </div>
            <p className="text-xs text-muted-foreground mb-5">Active workspace members</p>
            <ul className="space-y-3">
              {team.map((m) => (
                <li key={m.email} className="flex items-start gap-3 rounded-xl border p-3 hover:bg-muted/30 transition">
                  <div className={`grid h-10 w-10 shrink-0 place-items-center rounded-full text-white font-bold ${m.color}`}>
                    {m.name[0].toUpperCase()}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <p className="font-semibold text-sm">{m.name}</p>
                      <span className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[10px] font-semibold ${m.isAdmin ? "bg-warning/15 text-warning-foreground border-warning/40" : "bg-teal/10 text-teal border-teal/30"}`}>
                        {m.isAdmin ? <Shield className="h-2.5 w-2.5" /> : <UserCircle2 className="h-2.5 w-2.5" />}
                        {m.role}
                      </span>
                    </div>
                    <p className="text-[11px] text-muted-foreground truncate">{m.email}</p>
                    <div className="mt-1.5 flex items-center gap-3 text-[10px] text-muted-foreground">
                      <span><b className="text-foreground/70">Dept:</b> {m.dept}</span>
                      <span><b className="text-foreground/70">Joined:</b> {m.joined}</span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
            <button className="mt-5 w-full rounded-lg bg-teal px-4 py-2.5 text-sm font-semibold text-teal-foreground hover:opacity-90 transition">
              + Add User
            </button>
          </aside>
        </div>
      )}
    </>
  );
}
