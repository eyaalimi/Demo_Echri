import { useMemo, useState } from "react";
import { Card, Badge, SuccessBadge, StepFooter, StepHeading, EmailCard } from "./ui";
import { Typewriter } from "./Typewriter";
import {
  Send, Mail, Truck, Ban, Clock, FileText, Download, Award,
  Star, Package, CheckCircle2, ShoppingCart, Search, Calendar, FileDown,
  TrendingUp, AlertTriangle, Trophy, ShieldAlert,
  DollarSign, Box, ArrowUpRight, Bell, Moon, Activity, Layers,
} from "lucide-react";

/* ---------------- STEP 1 ---------------- */
export function Step1({ onNext }: { onNext: () => void }) {
  const [parsed, setParsed] = useState(false);
  return (
    <div>
      <StepHeading index={1} title="Request Received" subtitle="Incoming purchase request via email." />
      <EmailCard from="Eya <eyaaformation@gmail.com>" to="procurement.ai.system@gmail.com" subject="purchase">
        we want 50 cle usb 10gb per unit price 500dt-600dt delivery 30may
      </EmailCard>

      <Card className="mt-4 p-5 animate-fade-up">
        <div className="flex items-center justify-between mb-3">
          <p className="text-sm font-semibold flex items-center gap-2">
            <span className="inline-block h-2 w-2 rounded-full bg-success live-dot" />
            AI Parsing
          </p>
          <span className="text-xs text-muted-foreground">Amazon nova lite 2 · structured extraction</span>
        </div>
        <Typewriter
          lines={[
            "→ Product:  USB stick 10GB",
            "→ Quantity: 50 units",
            "→ Budget:   500 – 600 TND",
            "→ Deadline: 2026-05-30",
            "→ Requester: eyaaformation@gmail.com (Procurement)",
          ]}
          onDone={() => setParsed(true)}
        />
        {parsed && (
          <div className="mt-4 animate-fade-up">
            <SuccessBadge>Request parsed by AI in 0.3s</SuccessBadge>
          </div>
        )}
      </Card>

      <StepFooter onNext={onNext} disabled={!parsed} />
    </div>
  );
}

/* ---------------- STEP 2 ---------------- */
const QUESTIONS = [
  "What type of USB connector does the USB stick need to have (e.g., USB-A, USB-C)?",
  "Is there a specific read/write speed requirement for the 10GB USB stick?",
  "Does the USB stick need to be bootable or pre-formatted in a specific file system (e.g., FAT32, NTFS)?",
  "Is there a preferred brand or manufacturer for the USB stick?",
  "Does the USB stick need to be shock-resistant or have any special durability features?",
  "Is there a requirement for the USB stick to be pre-loaded with any software or data?",
];
const ANSWERS = [
  "Capacity: 64 GB",
  "Compatibility: USB-A and USB-C compatible",
  "Read/Write Speed: Minimum 100 MB/s read speed preferred",
  "Bootable/Software: No pre-loaded software required",
  "Preferred Brand/Certification: Sandisk, Kingston, or equivalent; RoHS certified preferred",
  "Durability Rating: Shock-resistant and waterproof preferred",
];

export function Step2({ onNext }: { onNext: () => void }) {
  return (
    <div>
      <StepHeading index={2} title="Specification Questions" subtitle="AI gathers missing details from the requester." />

      <EmailCard
        from="procurement.ai.system@gmail.com"
        to="eyaaformation@gmail.com"
        subject="Clarification needed — usb stick 10gb"
        outgoing
      >
        <p>Hello,</p>
        <p>Thank you for your procurement request. To help us source the best suppliers, could you please answer the following:</p>
        <ol className="list-decimal pl-5 space-y-1 text-sm">
          {QUESTIONS.map((q, i) => <li key={i}>{q}</li>)}
        </ol>
        <p>Best regards,<br />Echri Team</p>
      </EmailCard>

      <div className="mt-4">
        <EmailCard
          from="Eya <eyaaformation@gmail.com>"
          to="procurement.ai.system@gmail.com"
          subject="Re: Clarification needed — usb stick 10gb"
          time="12:45 PM"
        >
          <p>Hello Echri Team,</p>
          <p>Please find our requirements below:</p>
          <ol className="list-decimal pl-5 space-y-1 text-sm">
            {ANSWERS.map((a, i) => <li key={i}>{a}</li>)}
          </ol>
          <p>Best regards,<br />eyaa</p>
        </EmailCard>
      </div>

      <div className="mt-5"><SuccessBadge>Specifications collected — RFQ ready</SuccessBadge></div>
      <StepFooter onNext={onNext} />
    </div>
  );
}

/* ---------------- STEP 3 ---------------- */
const SUPPLIERS = [
  { name: "Spacenet", email: "devis@spacenet.tn", country: "Tunisia", score: 0.8 },
  { name: "Tunisianet", email: "contact@tunisianet.com.tn", country: "Tunisia", score: 0.8 },
  { name: "Lofficielshop", email: "contact@lofficielshop.tn", country: "Tunisia", score: 0.7 },
  { name: "TechnoPlus SARL", email: "contact@technoplus.tn", country: "Tunisia", score: 0.9 },
  { name: "MegaSupply Co.", email: "sales@megasupply.com", country: "France", score: 0.9 },
  { name: "ProEquip Tunisia", email: "info@proequip.tn", country: "Tunisia", score: 0.9 },
];

export function Step3({ onNext }: { onNext: () => void }) {
  return (
    <div>
      <StepHeading index={3} title="Supplier Search & RFQ Dispatch" subtitle="AI finds, filters & contacts suppliers." />

      {/* Blacklist section (table-style like screenshot) */}
      <Card className="mb-5 overflow-hidden animate-fade-up">
        <div className="flex items-center justify-between px-5 py-3 border-b bg-danger/5">
          <p className="text-sm font-semibold flex items-center gap-2 text-danger">
            <ShieldAlert className="h-4 w-4" /> Blacklist — automatically excluded from RFQ
          </p>
          <Badge tone="danger">1 supplier</Badge>
        </div>
        <table className="w-full text-sm">
          <thead className="bg-header text-header-foreground text-xs uppercase">
            <tr>
              <th className="px-4 py-2 text-left">Supplier</th>
              <th className="px-4 py-2 text-left">Email</th>
              <th className="px-4 py-2 text-left">Reason</th>
              <th className="px-4 py-2 text-left">Date</th>
              <th className="px-4 py-2 text-left">Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-t">
              <td className="px-4 py-3 font-semibold">Pneu Amine (STIP)</td>
              <td className="px-4 py-3 text-muted-foreground">—</td>
              <td className="px-4 py-3">trop cher</td>
              <td className="px-4 py-3 text-muted-foreground">13/05/2026</td>
              <td className="px-4 py-3">
                <span className="inline-flex items-center gap-1 rounded-md bg-danger px-3 py-1 text-xs font-semibold text-danger-foreground">
                  <Ban className="h-3 w-3" /> Excluded
                </span>
              </td>
            </tr>
          </tbody>
        </table>
      </Card>

      <Card className="overflow-hidden animate-fade-up">
        <div className="flex items-center justify-between px-5 py-3 border-b">
          <p className="text-sm font-semibold flex items-center gap-2"><Truck className="h-4 w-4 text-teal" /> Suppliers Found</p>
          <Badge tone="teal">6 suppliers</Badge>
        </div>
        <table className="w-full text-sm">
          <thead className="bg-header text-header-foreground text-xs uppercase">
            <tr><th className="px-4 py-2 text-left">#</th><th className="px-4 py-2 text-left">Name</th><th className="px-4 py-2 text-left">Email</th><th className="px-4 py-2 text-left">Country</th><th className="px-4 py-2 text-left">Relevance</th></tr>
          </thead>
          <tbody>
            {SUPPLIERS.map((s, i) => (
              <tr key={s.name} className="border-t hover:bg-muted/30">
                <td className="px-4 py-3 text-muted-foreground">#{i + 1}</td>
                <td className="px-4 py-3 font-semibold">{s.name}</td>
                <td className="px-4 py-3 text-muted-foreground">{s.email}</td>
                <td className="px-4 py-3">{s.country}</td>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-2">
                    <div className="h-1.5 w-32 rounded-full bg-muted overflow-hidden">
                      <div className="h-full bg-teal" style={{ width: `${s.score * 100}%` }} />
                    </div>
                    <span className="text-xs font-semibold">{s.score.toFixed(1)}/1</span>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>

      <div className="mt-5 grid sm:grid-cols-3 gap-3">
        {["Spacenet", "MegaSupply Co.", "ProEquip Tunisia"].map((n, i) => (
          <Card key={n} className="p-4 animate-fade-up" style={{ animationDelay: `${i * 150}ms` } as React.CSSProperties}>
            <div className="flex items-center gap-2 mb-2">
              <Send className="h-4 w-4 text-success" />
              <p className="text-xs font-semibold uppercase tracking-wider text-success">RFQ Sent</p>
            </div>
            <p className="text-sm font-semibold">{n}</p>
            <p className="text-xs text-muted-foreground mt-1">usb stick 10gb · 50 units</p>
          </Card>
        ))}
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        <Badge tone="teal"><Mail className="h-3.5 w-3.5" /> 3 RFQs dispatched</Badge>
        <Badge tone="warning"><Clock className="h-3.5 w-3.5" /> 72h reminder scheduled — Tunisianet</Badge>
      </div>

      <StepFooter onNext={onNext} />
    </div>
  );
}

/* ---------------- STEP 4 ---------------- */
const EVAL = [
  { name: "MegaSupply Co.", email: "sales@megasupply.com", score: 76.8, q: 87, c: 75, d: 84, p: 57, recommended: true },
  { name: "TechnoPlus SARL", email: "contact@technoplus.tn", score: 70.2, q: 62, c: 65, d: 79, p: 83 },
  { name: "ProEquip Tunisia", email: "info@proequip.tn", score: 69.3, q: 71, c: 61, d: 78, p: 70 },
];

function ScoreBar({ label, value }: { label: string; value: number }) {
  const color = value >= 75 ? "bg-success" : value >= 65 ? "bg-warning" : "bg-danger";
  return (
    <div className="flex items-center gap-2 text-xs">
      <span className="w-20 text-muted-foreground">{label}</span>
      <div className="flex-1 h-1.5 rounded-full bg-muted overflow-hidden">
        <div className={`h-full ${color}`} style={{ width: `${value}%` }} />
      </div>
      <span className="w-7 text-right font-semibold">{value}</span>
    </div>
  );
}

export function Step4({ onNext }: { onNext: () => void }) {
  return (
    <div>
      <StepHeading index={4} title="Evaluation Report" subtitle="QCDP scoring — Quality, Cost, Delivery, Performance." />

      <div className="grid md:grid-cols-3 gap-4">
        {EVAL.map((s, i) => (
          <Card key={s.name} className={`p-5 relative animate-fade-up ${s.recommended ? "ring-2 ring-success" : ""}`} style={{ animationDelay: `${i * 120}ms` } as React.CSSProperties}>
            {s.recommended && (
              <span className="absolute -top-2 right-4 rounded-full bg-success px-3 py-0.5 text-[10px] font-bold tracking-wider text-success-foreground uppercase shadow">RECOMMENDED</span>
            )}
            <div className="flex items-center gap-4 mb-4">
              <div className="relative h-16 w-16">
                <svg viewBox="0 0 36 36" className="h-16 w-16 -rotate-90">
                  <circle cx="18" cy="18" r="15" fill="none" stroke="oklch(0.9 0.01 220)" strokeWidth="3" />
                  <circle cx="18" cy="18" r="15" fill="none"
                    stroke={s.score >= 75 ? "oklch(0.62 0.14 155)" : "oklch(0.78 0.16 75)"}
                    strokeWidth="3" strokeDasharray={`${(s.score / 100) * 94.2} 94.2`} strokeLinecap="round" />
                </svg>
                <div className="absolute inset-0 grid place-items-center text-lg font-bold">{Math.round(s.score)}</div>
              </div>
              <div className="min-w-0">
                <p className="font-bold truncate">{s.name}</p>
                <p className="text-xs text-muted-foreground truncate">{s.email}</p>
              </div>
            </div>
            <div className="space-y-1.5">
              <ScoreBar label="Quality" value={s.q} />
              <ScoreBar label="Cost" value={s.c} />
              <ScoreBar label="Delivery" value={s.d} />
              <ScoreBar label="Performance" value={s.p} />
            </div>
            <div className="mt-4 text-lg font-bold text-foreground">{s.score}<span className="text-sm text-muted-foreground">/100</span></div>
          </Card>
        ))}
      </div>

      <Card className="mt-5 p-4 flex items-center gap-4 animate-fade-up">
        <div className="grid h-12 w-12 place-items-center rounded-lg bg-danger/10 text-danger">
          <FileText className="h-6 w-6" />
        </div>
        <div className="flex-1">
          <p className="text-sm font-semibold">evaluation_report_20260515_103620.pdf</p>
          <p className="text-xs text-muted-foreground">Rapport d'Évaluation des Fournisseurs — QCDP matrix (Q 25% · C 35% · D 20% · P 20%)</p>
        </div>
        <a
          href="/evaluation_report_20260515_103620.pdf"
          target="_blank"
          rel="noopener noreferrer"
          download
          className="inline-flex items-center gap-2 rounded-lg bg-teal px-4 py-2 text-sm font-semibold text-teal-foreground hover:opacity-90"
        >
          <Download className="h-4 w-4" /> Download
        </a>
      </Card>

      <div className="mt-5"><SuccessBadge>AI evaluated 3 offers in 2.1s · Auto-emailed to procurement lead</SuccessBadge></div>
      <StepFooter onNext={onNext} />
    </div>
  );
}

/* ---------------- STEP 5 — Purchase Order ---------------- */
export function Step5({ onNext }: { onNext: () => void }) {
  const [selected, setSelected] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    requester: "Eya",
    address: "Dräxlmaier Industries — Sousse, Tunisia",
    cost: "CC-IT-2026",
    dept: "IT",
    notes: "Urgent — needed for onboarding of new IT staff.",
  });
  const supplier = EVAL.find((e) => e.name === selected);
  const unitPrice = supplier?.name === "TechnoPlus SARL" ? 6.84 : supplier?.name === "MegaSupply Co." ? 6.93 : 10.97;

  return (
    <div>
      <StepHeading index={5} title="Purchase Order" subtitle="Select a supplier and complete the PO form." />

      <div className="grid md:grid-cols-3 gap-4">
        {EVAL.map((s) => {
          const isSel = selected === s.name;
          return (
            <Card key={s.name} className={`p-5 transition cursor-pointer ${isSel ? "ring-2 ring-teal" : ""}`} >
              <p className="font-bold">{s.name}</p>
              <p className="text-xs text-muted-foreground">{s.email}</p>
              <div className="my-3 text-2xl font-bold">{s.score}<span className="text-sm text-muted-foreground">/100</span></div>
              <button
                onClick={() => setSelected(s.name)}
                className={`w-full rounded-lg px-4 py-2 text-sm font-semibold transition ${
                  s.recommended ? "bg-success text-success-foreground hover:opacity-90" : "bg-header text-header-foreground hover:opacity-90"
                } ${isSel ? "ring-2 ring-offset-2 ring-teal" : ""}`}
              >
                {isSel ? "✓ Selected" : "Select This Supplier"}
              </button>
            </Card>
          );
        })}
      </div>

      {supplier && (
        <Card className="mt-6 p-6 animate-fade-up">
          <div className="flex items-center gap-2 mb-1">
            <Package className="h-5 w-5 text-teal" />
            <h3 className="font-bold">Purchase Order</h3>
            <Badge tone="teal">DRAFT</Badge>
          </div>
          <p className="text-sm text-muted-foreground mb-5">Complete the form for <b className="text-foreground">{supplier.name}</b></p>

          <div className="grid sm:grid-cols-2 gap-4">
            <ReadOnly label="Product" value="usb stick 10gb" />
            <ReadOnly label="Supplier" value={supplier.name} />
            <ReadOnly label="Supplier Email" value={supplier.email} />
            <ReadOnly label="Unit Price" value={`${unitPrice.toFixed(2)} TND`} />
            <Input label="Quantity" value="50" dark />
            <Input label="Requester Name" value={form.requester} dark onChange={(v) => setForm({ ...form, requester: v })} />
            <Input label="Delivery Address" value={form.address} dark onChange={(v) => setForm({ ...form, address: v })} />
            <Input label="Cost Center" value={form.cost} dark onChange={(v) => setForm({ ...form, cost: v })} />
            <Input label="Department" value={form.dept} dark onChange={(v) => setForm({ ...form, dept: v })} />
          </div>
          <div className="mt-4">
            <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-1.5">Notes</p>
            <textarea
              value={form.notes}
              onChange={(e) => setForm({ ...form, notes: e.target.value })}
              rows={3}
              className="w-full rounded-lg bg-header text-header-foreground placeholder:text-white/40 p-3 text-sm focus:outline-none focus:ring-2 focus:ring-teal"
            />
          </div>

          <div className="mt-5 flex items-center justify-between rounded-lg bg-success/5 border border-success/30 px-4 py-3">
            <span className="text-sm font-semibold">Order Total</span>
            <span className="text-2xl font-bold text-success">{(unitPrice * 50).toFixed(2)} TND</span>
          </div>

          {!submitted ? (
            <div className="mt-5 flex gap-3">
              <button onClick={() => setSelected(null)} className="rounded-lg border px-5 py-2.5 text-sm font-semibold hover:bg-muted">Back</button>
              <button
                onClick={() => setSubmitted(true)}
                className="flex-1 rounded-lg bg-success px-4 py-3 text-sm font-bold text-success-foreground hover:opacity-90 transition"
              >
                Submit Purchase Order
              </button>
            </div>
          ) : (
            <div className="mt-5 flex items-center justify-center gap-3 rounded-lg bg-success/10 border border-success/30 p-4 animate-fade-up">
              <CheckCircle2 className="h-6 w-6 text-success" />
              <p className="font-semibold text-success">Purchase Order issued — PO-2026-05-0002 · auto-sent to {supplier.email}</p>
            </div>
          )}
        </Card>
      )}

      <StepFooter onNext={onNext} disabled={!submitted} />
    </div>
  );
}

function ReadOnly({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-1.5">{label}</p>
      <div className="rounded-lg bg-muted/50 border px-3 py-2.5 text-sm">{value}</div>
    </div>
  );
}
function Input({ label, value, dark, onChange }: { label: string; value: string; dark?: boolean; onChange?: (v: string) => void }) {
  return (
    <div>
      <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-1.5">{label}</p>
      <input
        value={value}
        onChange={(e) => onChange?.(e.target.value)}
        className={`w-full rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-teal ${
          dark ? "bg-header text-header-foreground placeholder:text-white/40" : "border bg-card"
        }`}
      />
    </div>
  );
}

/* ---------------- STEP 6 — Orders Tracking + Rating ---------------- */
const ORDERS = [
  { ref: "PO-2026-05-0003", product: "Cisco Catalyst 2960-X network switches", supplier: "TechnoPlus SARL", total: "19,578.32", created: "5/15/2026", status: "DELIVERED" },
  { ref: "PO-2026-05-0002", product: "usb stick 10gb", supplier: "TechnoPlus SARL", total: "342.00", created: "5/15/2026", status: "AWAITING DELIVERY" },
  { ref: "PO-2026-05-0001", product: "Lenovo ThinkPad L390", supplier: "TechnoPlus SARL", total: "17,029.80", created: "5/13/2026", status: "DELIVERED" },
  { ref: "PO-2026-04-0003", product: "sac pc portable", supplier: "ProEquip Tunisia", total: "193.80", created: "4/20/2026", status: "DELIVERED" },
  { ref: "PO-2026-04-0002", product: "sac pc portable", supplier: "TechnoPlus SARL", total: "392.16", created: "4/14/2026", status: "DELIVERED" },
  { ref: "PO-2026-04-0001", product: "mirror", supplier: "TechnoPlus SARL", total: "565.94", created: "4/3/2026", status: "DELIVERED" },
];

function Kpi({ label, value, accent, icon: Icon }: { label: string; value: string; accent: string; icon: any }) {
  return (
    <Card className="p-4 relative overflow-hidden">
      <div className={`absolute top-0 left-0 right-0 h-1 ${accent}`} />
      <div className="flex items-start justify-between">
        <div>
          <p className="text-3xl font-extrabold leading-none">{value}</p>
          <p className="mt-1 text-[11px] font-bold tracking-wider uppercase text-muted-foreground">{label}</p>
        </div>
        <div className={`grid h-9 w-9 place-items-center rounded-lg ${accent.replace("bg-", "bg-")}/15 text-foreground/70`}>
          <Icon className="h-4 w-4" />
        </div>
      </div>
    </Card>
  );
}

export function Step6({ onNext }: { onNext: () => void }) {
  const [showRate, setShowRate] = useState<string | null>(null);
  const [rated, setRated] = useState<Record<string, boolean>>({});
  const [stars, setStars] = useState<Record<string, number>>({
    "On-time delivery": 0, "Product quality": 0, "Communication / responsiveness": 0, "After-sales service": 0,
  });

  const submit = () => { if (showRate) setRated({ ...rated, [showRate]: true }); setShowRate(null); };

  return (
    <div>
      <StepHeading index={6} title="Order Tracking" subtitle="Monitor deliveries and rate completed orders." />

      <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-3 mb-5">
        <Kpi label="Total Orders" value="6" accent="bg-teal" icon={Package} />
        <Kpi label="Active Orders" value="1" accent="bg-warning" icon={Clock} />
        <Kpi label="Delivered This Month" value="3" accent="bg-success" icon={CheckCircle2} />
        <Kpi label="Avg Delivery (days)" value="4" accent="bg-[oklch(0.6_0.18_290)]" icon={Truck} />
      </div>

      <Card className="p-3 mb-4 flex flex-wrap items-center gap-3">
        <div className="flex flex-1 min-w-[200px] items-center gap-2 rounded-lg border px-3 py-2">
          <Search className="h-4 w-4 text-muted-foreground" />
          <input placeholder="Search PO, product, supplier..." className="flex-1 bg-transparent text-sm focus:outline-none" />
        </div>
        <select className="rounded-lg border px-3 py-2 text-sm bg-card">
          <option>All Statuses</option><option>Delivered</option><option>Awaiting Delivery</option>
        </select>
        <button className="flex items-center gap-2 rounded-lg border px-3 py-2 text-sm hover:bg-muted">
          <Calendar className="h-4 w-4 text-muted-foreground" /> <span className="text-muted-foreground">--/--/----</span>
        </button>
        <button className="flex items-center gap-2 rounded-lg border px-3 py-2 text-sm hover:bg-muted">
          <FileDown className="h-4 w-4" /> Export CSV
        </button>
      </Card>

      <Card className="overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-header text-header-foreground text-xs uppercase">
            <tr>
              <th className="px-4 py-3 text-left">PO Reference</th>
              <th className="px-4 py-3 text-left">Product</th>
              <th className="px-4 py-3 text-left">Supplier</th>
              <th className="px-4 py-3 text-left">Total (TND)</th>
              <th className="px-4 py-3 text-left">Created</th>
              <th className="px-4 py-3 text-left">Status</th>
              <th className="px-4 py-3 text-left">Actions</th>
            </tr>
          </thead>
          <tbody>
            {ORDERS.map((o) => (
              <tr key={o.ref} className="border-t hover:bg-muted/30">
                <td className="px-4 py-3 font-mono text-xs font-semibold">{o.ref}</td>
                <td className="px-4 py-3">{o.product}</td>
                <td className="px-4 py-3 font-semibold text-teal">{o.supplier}</td>
                <td className="px-4 py-3 font-semibold">{o.total}</td>
                <td className="px-4 py-3 text-muted-foreground">{o.created}</td>
                <td className="px-4 py-3">
                  {o.status === "DELIVERED"
                    ? <Badge tone="success">DELIVERED</Badge>
                    : <Badge tone="warning">AWAITING DELIVERY</Badge>}
                </td>
                <td className="px-4 py-3">
                  {o.status === "DELIVERED" ? (
                    <button
                      onClick={() => setShowRate(o.supplier)}
                      className="inline-flex items-center gap-1 rounded-md border border-teal/40 px-2.5 py-1 text-xs font-semibold text-teal hover:bg-teal/10"
                    >
                      <Star className="h-3 w-3" /> {rated[o.supplier] ? "Rated" : "Rate"}
                    </button>
                  ) : (
                    <div className="flex gap-1.5">
                      <button className="rounded-md bg-teal/10 px-2.5 py-1 text-xs font-semibold text-teal">Shipped</button>
                      <button className="rounded-md bg-success px-2.5 py-1 text-xs font-semibold text-success-foreground">Delivered</button>
                    </div>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>

      {/* Rating modal */}
      {showRate && (
        <div className="fixed inset-0 z-50 grid place-items-center p-4">
          <div className="absolute inset-0 bg-black/40 animate-fade-up" onClick={() => setShowRate(null)} />
          <Card className="relative w-full max-w-lg p-6 animate-fade-up">
            <div className="flex items-start justify-between mb-1">
              <h3 className="text-lg font-bold">Rate {showRate}</h3>
              <button onClick={() => setShowRate(null)} className="rounded p-1 hover:bg-muted text-muted-foreground">✕</button>
            </div>
            <p className="text-xs text-muted-foreground mb-5">
              {showRate === "ProEquip Tunisia" ? "info@proequip.tn" : "contact@technoplus.tn"}
            </p>
            <div className="space-y-4">
              {Object.keys(stars).map((k) => (
                <div key={k} className="flex items-center justify-between">
                  <span className="text-sm">{k}</span>
                  <div className="flex gap-1">
                    {[1, 2, 3, 4, 5].map((n) => (
                      <button key={n} onClick={() => setStars({ ...stars, [k]: n })}>
                        <Star className={`h-6 w-6 transition ${stars[k] >= n ? (stars[k] <= 2 ? "fill-warning text-warning" : "fill-success text-success") : "text-muted-foreground/30"}`} />
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-4">
              <p className="text-xs font-semibold mb-1">Issues encountered (optional)</p>
              <div className="flex flex-wrap gap-2">
                {["Late delivery", "Damaged items", "Wrong quantity", "Poor communication"].map((t) => (
                  <button key={t} className="rounded-full border px-3 py-1 text-xs hover:bg-muted">{t}</button>
                ))}
              </div>
            </div>
            <div className="mt-4">
              <p className="text-xs font-semibold mb-1">Comment (optional)</p>
              <textarea rows={3} placeholder="Share more context about your experience..." className="w-full rounded-lg border p-3 text-sm focus:outline-none focus:ring-2 focus:ring-teal" />
            </div>
            <div className="mt-5 flex justify-end gap-3">
              <button onClick={() => setShowRate(null)} className="rounded-lg border px-5 py-2 text-sm font-semibold hover:bg-muted">Cancel</button>
              <button onClick={submit} className="rounded-lg bg-teal px-5 py-2 text-sm font-semibold text-teal-foreground hover:opacity-90">
                Submit rating
              </button>
            </div>
          </Card>
        </div>
      )}

      <StepFooter onNext={onNext} />
    </div>
  );
}

/* ---------------- STEP 7 — Supplier Ratings Dashboard ---------------- */
const RATINGS = [
  { name: "ProEquip Tunisia", email: "info@proequip.tn", count: 1, overall: 5.0, delivery: 5.0, quality: 5.0, comm: 5.0, after: 5.0 },
  { name: "TechnoPlus SARL", email: "contact@technoplus.tn", count: 1, overall: 2.0, delivery: 5.0, quality: 1.0, comm: 1.0, after: 1.0 },
];

function Stars({ value }: { value: number }) {
  const tone = value >= 4 ? "text-success fill-success" : value >= 3 ? "text-warning fill-warning" : "text-danger fill-danger";
  const colorText = value >= 4 ? "text-success" : value >= 3 ? "text-warning" : "text-danger";
  return (
    <div className="flex items-center gap-2">
      <div className="flex">
        {[1, 2, 3, 4, 5].map((n) => (
          <Star key={n} className={`h-4 w-4 ${n <= Math.round(value) ? tone : "text-muted-foreground/30"}`} />
        ))}
      </div>
      <span className="text-xs font-semibold tabular-nums">{value.toFixed(1)}</span>
      <span className={`text-xs font-bold tabular-nums ${colorText}`}>{value.toFixed(1)}</span>
    </div>
  );
}

export function Step7({ onFinish }: { onFinish: () => void }) {
  const sorted = useMemo(() => [...RATINGS].sort((a, b) => b.overall - a.overall), []);
  const worst = useMemo(() => [...RATINGS].sort((a, b) => a.overall - b.overall), []);

  return (
    <div>
      <StepHeading index={7} title="Supplier Ratings" subtitle="Aggregated performance feedback drives future RFQ ranking." />

      <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-3 mb-5">
        <Kpi label="Rated Suppliers" value="2" accent="bg-[oklch(0.6_0.18_290)]" icon={Award} />
        <Kpi label="Total Ratings" value="2" accent="bg-success" icon={Star} />
        <Kpi label="Top Score" value="5.0" accent="bg-teal" icon={TrendingUp} />
        <Kpi label="Reports with Issues" value="0" accent="bg-danger" icon={AlertTriangle} />
      </div>

      <div className="grid md:grid-cols-2 gap-4 mb-5">
        <Card className="p-5">
          <p className="text-sm font-bold text-success flex items-center gap-2 mb-3"><Trophy className="h-4 w-4" /> Top Rated</p>
          <ul className="space-y-3">
            {sorted.map((r) => (
              <li key={r.name} className="flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <p className="font-semibold text-sm truncate">{r.name}</p>
                  <p className="text-[11px] text-muted-foreground">{r.count} rating(s)</p>
                </div>
                <Stars value={r.overall} />
              </li>
            ))}
          </ul>
        </Card>
        <Card className="p-5">
          <p className="text-sm font-bold text-danger flex items-center gap-2 mb-3"><AlertTriangle className="h-4 w-4" /> Worst Rated</p>
          <ul className="space-y-3">
            {worst.map((r) => (
              <li key={r.name} className="flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <p className="font-semibold text-sm truncate">{r.name}</p>
                  <p className="text-[11px] text-muted-foreground">{r.count} rating(s)</p>
                </div>
                <Stars value={r.overall} />
              </li>
            ))}
          </ul>
        </Card>
      </div>

      <Card className="p-3 mb-4 flex items-center gap-3">
        <div className="flex flex-1 items-center gap-2 rounded-lg border px-3 py-2">
          <Search className="h-4 w-4 text-muted-foreground" />
          <input placeholder="Search supplier name or email..." className="flex-1 bg-transparent text-sm focus:outline-none" />
        </div>
        <button className="flex items-center gap-2 rounded-lg border px-3 py-2 text-sm hover:bg-muted">
          <FileDown className="h-4 w-4" /> Export CSV
        </button>
      </Card>

      <Card className="overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-header text-header-foreground text-xs uppercase">
            <tr>
              <th className="px-4 py-3 text-left">Supplier</th>
              <th className="px-4 py-3 text-left">Ratings</th>
              <th className="px-4 py-3 text-left">Overall</th>
              <th className="px-4 py-3 text-left">Delivery</th>
              <th className="px-4 py-3 text-left">Quality</th>
              <th className="px-4 py-3 text-left">Communication</th>
              <th className="px-4 py-3 text-left">After-Sales</th>
            </tr>
          </thead>
          <tbody>
            {RATINGS.map((r) => (
              <tr key={r.name} className="border-t hover:bg-muted/30">
                <td className="px-4 py-3">
                  <p className="font-semibold">{r.name}</p>
                  <p className="text-[11px] text-muted-foreground">{r.email}</p>
                </td>
                <td className="px-4 py-3 font-semibold">{r.count}</td>
                <td className="px-4 py-3"><Stars value={r.overall} /></td>
                <td className="px-4 py-3"><Stars value={r.delivery} /></td>
                <td className="px-4 py-3"><Stars value={r.quality} /></td>
                <td className="px-4 py-3"><Stars value={r.comm} /></td>
                <td className="px-4 py-3"><Stars value={r.after} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>

      <StepFooter onNext={onFinish} />
    </div>
  );
}

/* ---------------- STEP 8 — Dashboard (dark) ---------------- */
function Sparkline({ color, points }: { color: string; points: number[] }) {
  const max = Math.max(...points);
  const min = Math.min(...points);
  const range = max - min || 1;
  const w = 220;
  const h = 60;
  const step = w / (points.length - 1);
  const coords = points.map((v, i) => [i * step, h - ((v - min) / range) * h]);
  const linePath = coords.map(([x, y], i) => `${i === 0 ? "M" : "L"}${x},${y}`).join(" ");
  const areaPath = `${linePath} L${w},${h} L0,${h} Z`;
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="mt-4 h-14 w-full" preserveAspectRatio="none">
      <defs>
        <linearGradient id={`grad-${color}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.5" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={areaPath} fill={`url(#grad-${color})`} />
      <path d={linePath} stroke={color} strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function DashKpi({ accent, label, value, delta, deltaTone, series, sparkColor }: {
  accent: string; label: string; value: string; delta: string; deltaTone: "up" | "down"; series: number[]; sparkColor: string;
}) {
  return (
    <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[oklch(0.18_0.04_240)] p-5">
      <div className={`absolute left-0 right-0 top-0 h-[3px] ${accent}`} />
      <p className="text-[11px] font-bold tracking-[0.18em] uppercase text-white/60">{label}</p>
      <p className="mt-2 text-4xl font-extrabold text-white tracking-tight">{value}</p>
      <p className={`mt-1 inline-flex items-center gap-1 text-xs font-semibold ${deltaTone === "up" ? "text-success" : "text-teal"}`}>
        <ArrowUpRight className={`h-3.5 w-3.5 ${deltaTone === "down" ? "rotate-90" : ""}`} /> {delta}
      </p>
      <Sparkline color={sparkColor} points={series} />
    </div>
  );
}

export function Step8({ onNext }: { onNext: () => void }) {
  return (
    <div>
      <StepHeading index={8} title="Management Dashboard" subtitle="Real-time pipeline health and AI activity for leadership." />

      <div className="overflow-hidden rounded-2xl bg-[oklch(0.16_0.04_240)] p-6 shadow-2xl">
        {/* Inner header */}
        <div className="mb-6 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <h3 className="text-xl font-bold text-white">Dashboard</h3>
            <span className="grid h-2.5 w-2.5 place-items-center">
              <span className="h-2 w-2 rounded-full bg-teal live-dot" />
            </span>
          </div>
          <div className="flex items-center gap-2">
            <button className="grid h-9 w-9 place-items-center rounded-full bg-white/5 text-white/70 hover:bg-white/10">
              <Moon className="h-4 w-4" />
            </button>
            <button className="grid h-9 w-9 place-items-center rounded-full bg-white/5 text-white/70 hover:bg-white/10">
              <Bell className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="mb-6 flex items-center justify-between">
          <p className="text-sm text-white/70">Welcome back, <span className="text-white">Admin</span> · May 2026</p>
          <div className="flex items-center gap-3 text-xs text-white/60">
            <span className="rounded-md border border-white/10 px-3 py-1.5">Last 30 days ▾</span>
            <span className="rounded-md border border-white/10 px-3 py-1.5">↻ Updated 2s ago</span>
          </div>
        </div>

        {/* KPI grid */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <DashKpi
            accent="bg-success" label="Savings" value="85.3K TND" delta="18% MoM" deltaTone="up"
            sparkColor="oklch(0.62 0.14 155)"
            series={[20, 28, 32, 38, 42, 50, 55, 58, 62, 68, 78, 85]}
          />
          <DashKpi
            accent="bg-[oklch(0.6_0.18_290)]" label="Cycle Time" value="241.1h" delta="32% MoM" deltaTone="down"
            sparkColor="oklch(0.6 0.18 290)"
            series={[40, 55, 38, 60, 48, 70, 55, 80, 62, 50, 65, 45]}
          />
          <DashKpi
            accent="bg-[oklch(0.6_0.18_290)]" label="Success Rate" value="32.4%" delta="4 pts" deltaTone="up"
            sparkColor="oklch(0.6 0.18 290)"
            series={[18, 22, 19, 24, 26, 21, 28, 30, 27, 33, 30, 32]}
          />
          <DashKpi
            accent="bg-warning" label="Active Pipelines" value="1" delta="3 need you" deltaTone="up"
            sparkColor="oklch(0.78 0.16 75)"
            series={[1, 2, 1, 3, 2, 4, 3, 2, 5, 3, 2, 1]}
          />
        </div>

        {/* Live AI bar */}
        <div className="mt-5 flex flex-wrap items-center gap-4 rounded-xl border border-white/10 bg-[oklch(0.18_0.04_240)] p-4">
          <span className="text-[11px] font-bold tracking-[0.18em] uppercase text-white/60">Live AI</span>
          {[
            { n: 4, l: "Analysis" },
            { n: 7, l: "Sourcing" },
            { n: 12, l: "Communication", glow: true },
            { n: 2, l: "Evaluation" },
            { n: 18, l: "Storage" },
          ].map((s, i) => (
            <div key={s.l} className="flex items-center gap-3">
              <div className={`rounded-xl border px-4 py-2 text-center ${s.glow ? "border-[oklch(0.6_0.18_290)] bg-[oklch(0.6_0.18_290)]/15" : "border-white/10"}`}>
                <p className="text-lg font-extrabold text-white leading-none">{s.n}</p>
                <p className="mt-1 text-[10px] font-bold tracking-wider uppercase text-white/60">{s.l}</p>
              </div>
              {i < 4 && <span className="text-white/20">- - -</span>}
            </div>
          ))}
          <span className="ml-auto inline-flex items-center gap-2 text-xs font-semibold text-success">
            <span className="h-2 w-2 rounded-full bg-success live-dot" /> Operational
          </span>
        </div>

        {/* Bottom two-column */}
        <div className="mt-5 grid gap-4 md:grid-cols-3">
          <div className="md:col-span-2 rounded-xl border border-white/10 bg-[oklch(0.18_0.04_240)] p-5">
            <div className="mb-4 flex items-center justify-between">
              <p className="text-[11px] font-bold tracking-[0.18em] uppercase text-white/60">Needs your attention</p>
              <span className="rounded-md border border-white/10 px-2 py-0.5 text-[10px] text-white/60">3 items</span>
            </div>
            <ul className="space-y-3">
              {[
                { tone: "warning", label: "APPROVAL", title: "Office chairs · 12,500 TND", sub: "Best supplier: ErgoTunis · score 92/100", cta: "Review →" },
                { tone: "danger", label: "STUCK", title: "Industrial sensors", sub: "3 of 5 suppliers haven't responded for 48h+", cta: "Relaunch →" },
                { tone: "success", label: "BUDGET", title: "Q2 IT Equipment · 87% used", sub: "342 TND remaining of 18,500 TND envelope", cta: "View →" },
              ].map((row) => (
                <li key={row.label} className={`flex items-center gap-4 rounded-lg border-l-4 bg-white/5 px-4 py-3 ${row.tone === "warning" ? "border-warning" : row.tone === "danger" ? "border-danger" : "border-success"}`}>
                  <div className="min-w-0 flex-1">
                    <p className={`text-[10px] font-extrabold tracking-[0.18em] uppercase ${row.tone === "warning" ? "text-warning" : row.tone === "danger" ? "text-danger" : "text-success"}`}>
                      {row.tone === "warning" ? "⚠ " : row.tone === "danger" ? "⏱ " : "$ "} {row.label}
                    </p>
                    <p className="mt-0.5 text-sm font-semibold text-white">{row.title}</p>
                    <p className="text-xs text-white/60">{row.sub}</p>
                  </div>
                  <button className="shrink-0 rounded-md border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-semibold text-white hover:bg-white/10">{row.cta}</button>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-xl border border-white/10 bg-[oklch(0.18_0.04_240)] p-5">
            <p className="mb-4 flex items-center gap-2 text-[11px] font-bold tracking-[0.18em] uppercase text-white/60">
              <Trophy className="h-3.5 w-3.5" /> Top Recommendations · This Week
            </p>
            <ul className="space-y-3">
              {[
                { rank: 1, name: "MegaSupply Co.", item: "usb stick 10gb", score: 77, tone: "text-warning" },
                { rank: 2, name: "TechnoPlus SARL", item: "Cisco Catalyst 2960-X network switches", score: 84, tone: "text-success" },
                { rank: 3, name: "TechnoPlus SARL", item: "Lenovo ThinkPad L390", score: 79, tone: "text-warning" },
              ].map((r) => (
                <li key={r.rank} className="flex items-center gap-3">
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-[oklch(0.6_0.18_290)]/20 text-sm font-bold text-[oklch(0.7_0.18_290)]">
                    {r.rank}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold text-white">{r.name}</p>
                    <p className="truncate text-[11px] text-white/60">{r.item}</p>
                  </div>
                  <p className={`text-lg font-extrabold tabular-nums ${r.tone}`}>{r.score}<span className="text-xs text-white/40">/100</span></p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="mt-5"><SuccessBadge>Dashboard updated in real time · 2s refresh</SuccessBadge></div>
      <StepFooter onNext={onNext} />
    </div>
  );
}

/* ---------------- STEP 9 — Budget ---------------- */
const DEPT_SPEND = [
  { dept: "LOGISTIC", cc: "023", orders: 1, total: "19.6K", avg: "19.6K", share: 51.4, tone: "bg-[oklch(0.6_0.18_290)]" },
  { dept: "IT", cc: "023", orders: 1, total: "17.0K", avg: "17.0K", share: 44.7, tone: "bg-[oklch(0.6_0.18_290)]" },
  { dept: "marketing", cc: "012", orders: 1, total: "565.94", avg: "565.94", share: 1.5, tone: "bg-muted-foreground/50" },
  { dept: "operations", cc: "0012", orders: 1, total: "392.16", avg: "392.16", share: 1.0, tone: "bg-muted-foreground/50" },
  { dept: "LOGISTIC", cc: "032", orders: 1, total: "342", avg: "342", share: 0.9, tone: "bg-muted-foreground/50" },
  { dept: "IT", cc: "012", orders: 1, total: "193.8", avg: "193.8", share: 0.5, tone: "bg-muted-foreground/50" },
];

const MONTHLY = [
  { m: "May 25", b: 0, s: 0 }, { m: "Jun 25", b: 0, s: 0 }, { m: "Jul 25", b: 0, s: 0 },
  { m: "Aug 25", b: 0, s: 0 }, { m: "Sep 25", b: 0, s: 0 }, { m: "Oct 25", b: 0, s: 0 },
  { m: "Nov 25", b: 0, s: 0 }, { m: "Dec 25", b: 0, s: 0 }, { m: "Jan 26", b: 0, s: 0 },
  { m: "Feb 26", b: 0, s: 0 }, { m: "Mar 26", b: 0, s: 0 }, { m: "Apr 26", b: 2, s: 1 },
  { m: "May 26", b: 54, s: 38 },
];

const CATEGORIES = [
  { name: "Other", orders: 4, total: "37.5K", share: 98.5, color: "bg-success" },
  { name: "IT Equipment", orders: 1, total: "392.16", share: 1.0, color: "bg-[oklch(0.6_0.18_290)]" },
  { name: "Safety Equipment", orders: 1, total: "193.8", share: 0.5, color: "bg-muted-foreground/40" },
];

function BudgetKpi({ icon: Icon, iconBg, iconColor, label, value }: { icon: any; iconBg: string; iconColor: string; label: string; value: string }) {
  return (
    <Card className="p-5">
      <div className="flex items-center gap-4">
        <div className={`grid h-12 w-12 place-items-center rounded-xl ${iconBg} ${iconColor}`}>
          <Icon className="h-5 w-5" />
        </div>
        <div className="min-w-0">
          <p className="text-xs text-muted-foreground">{label}</p>
          <p className="text-2xl font-extrabold leading-tight">{value}</p>
        </div>
      </div>
    </Card>
  );
}

export function Step9({ onFinish }: { onFinish: () => void }) {
  const maxBar = Math.max(...MONTHLY.map((m) => m.b), 1);
  return (
    <div>
      <StepHeading index={9} title="Budget" subtitle="Spend, savings and allocation across departments." />

      {/* Inner page header */}
      <div className="mb-5 flex items-center justify-between rounded-xl bg-header px-5 py-4 text-header-foreground">
        <div className="flex items-center gap-3">
          <h3 className="text-xl font-bold">Budget</h3>
          <span className="inline-flex items-center gap-1.5 text-xs">
            <span className="h-2 w-2 rounded-full bg-teal live-dot" /> Live
          </span>
        </div>
        <div className="flex items-center gap-2">
          <button className="grid h-9 w-9 place-items-center rounded-full bg-white/10 hover:bg-white/20"><Moon className="h-4 w-4" /></button>
          <button className="grid h-9 w-9 place-items-center rounded-full bg-white/10 hover:bg-white/20"><Bell className="h-4 w-4" /></button>
        </div>
      </div>

      {/* Top KPIs */}
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4 mb-4">
        <BudgetKpi icon={DollarSign} iconBg="bg-[oklch(0.6_0.18_290)]/15" iconColor="text-[oklch(0.6_0.18_290)]" label="Total Spent" value="38.1K TND" />
        <BudgetKpi icon={Box} iconBg="bg-success/15" iconColor="text-success" label="Total Orders" value="6" />
        <BudgetKpi icon={TrendingUp} iconBg="bg-[oklch(0.6_0.18_290)]/15" iconColor="text-[oklch(0.6_0.18_290)]" label="Avg Order Value" value="6,350.34 TND" />
        <BudgetKpi icon={AlertTriangle} iconBg="bg-warning/15" iconColor="text-warning-foreground" label="Pending Delivery" value="342 TND" />
      </div>

      {/* Savings strip */}
      <Card className="mb-5 p-5">
        <div className="grid gap-5 md:grid-cols-3">
          <div className="flex items-center gap-3">
            <div className="grid h-10 w-10 place-items-center rounded-lg bg-success/15 text-success">
              <Activity className="h-5 w-5 -rotate-45" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Total Savings vs Budget</p>
              <p className="text-xl font-bold text-success">16.9K TND</p>
              <p className="text-[11px] text-muted-foreground">6 evaluated order(s)</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="grid h-10 w-10 place-items-center rounded-lg bg-success/15 text-success">
              <Activity className="h-5 w-5 -rotate-45" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Avg Savings per Order</p>
              <p className="text-xl font-bold text-success">24.1%</p>
              <p className="text-[11px] text-muted-foreground">vs requested budget_max</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="grid h-10 w-10 place-items-center rounded-lg bg-danger/15 text-danger">
              <AlertTriangle className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Over-Budget Orders</p>
              <p className="text-xl font-bold text-danger">1</p>
              <p className="text-[11px] text-muted-foreground">of 6 evaluated</p>
            </div>
          </div>
        </div>
      </Card>

      {/* Department & Cost Center */}
      <Card className="mb-5 overflow-hidden">
        <div className="border-b px-5 py-3">
          <p className="font-bold">Spend by Department & Cost Center</p>
        </div>
        <table className="w-full text-sm">
          <thead className="bg-muted/40 text-xs uppercase text-muted-foreground">
            <tr>
              <th className="px-5 py-3 text-left">Department</th>
              <th className="px-5 py-3 text-left">Cost Center</th>
              <th className="px-5 py-3 text-left">Orders</th>
              <th className="px-5 py-3 text-left">Total Spent</th>
              <th className="px-5 py-3 text-left">Avg Order</th>
              <th className="px-5 py-3 text-left">Share</th>
            </tr>
          </thead>
          <tbody>
            {DEPT_SPEND.map((d, i) => (
              <tr key={i} className="border-t hover:bg-muted/30">
                <td className="px-5 py-3 font-semibold text-teal">{d.dept}</td>
                <td className="px-5 py-3 text-muted-foreground">{d.cc}</td>
                <td className="px-5 py-3 text-teal">{d.orders}</td>
                <td className="px-5 py-3 font-semibold">{d.total} TND</td>
                <td className="px-5 py-3 text-muted-foreground">{d.avg} TND</td>
                <td className="px-5 py-3">
                  <div className="flex items-center gap-2">
                    <div className="h-1.5 w-32 rounded-full bg-muted overflow-hidden">
                      <div className={`h-full ${d.tone}`} style={{ width: `${Math.max(d.share, 3)}%` }} />
                    </div>
                    <span className="w-12 text-right text-xs font-semibold tabular-nums">{d.share}%</span>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>

      {/* Monthly chart */}
      <Card className="mb-5 p-5">
        <p className="mb-4 font-bold">Monthly Spend — Last 12 Months</p>
        <div className="relative">
          <div className="flex h-44 items-end gap-2 border-l border-b border-border/60 pl-2 pb-2">
            {MONTHLY.map((m) => (
              <div key={m.m} className="flex flex-1 flex-col items-center gap-1">
                <div className="flex h-full w-full items-end justify-center gap-0.5">
                  <div
                    className="w-2.5 rounded-t bg-muted-foreground/30"
                    style={{ height: `${(m.b / maxBar) * 100}%` }}
                    title={`Budget ${m.b}k`}
                  />
                  <div
                    className="w-2.5 rounded-t bg-[oklch(0.6_0.18_290)]"
                    style={{ height: `${(m.s / maxBar) * 100}%` }}
                    title={`Spent ${m.s}k`}
                  />
                </div>
                <span className="text-[9px] text-muted-foreground whitespace-nowrap">{m.m}</span>
              </div>
            ))}
          </div>
          <div className="mt-3 flex items-center justify-center gap-5 text-xs">
            <span className="inline-flex items-center gap-2"><span className="h-3 w-3 rounded bg-muted-foreground/40" /> Budget Allocated</span>
            <span className="inline-flex items-center gap-2"><span className="h-3 w-3 rounded bg-[oklch(0.6_0.18_290)]" /> Spent</span>
          </div>
          <p className="mt-2 text-right text-[11px] text-muted-foreground">
            Budget = sum of <code className="rounded bg-muted px-1.5 py-0.5">budget_max</code> on procurement requests linked to each month's POs.
          </p>
        </div>
      </Card>

      {/* Category */}
      <Card className="overflow-hidden">
        <div className="border-b px-5 py-3">
          <p className="font-bold">Spend by Procurement Category</p>
        </div>
        <table className="w-full text-sm">
          <thead className="bg-muted/40 text-xs uppercase text-muted-foreground">
            <tr>
              <th className="px-5 py-3 text-left">Category</th>
              <th className="px-5 py-3 text-left">Orders</th>
              <th className="px-5 py-3 text-left">Total Spent</th>
              <th className="px-5 py-3 text-left">Share</th>
            </tr>
          </thead>
          <tbody>
            {CATEGORIES.map((c) => (
              <tr key={c.name} className="border-t hover:bg-muted/30">
                <td className="px-5 py-3 font-semibold">
                  <span className="inline-flex items-center gap-2"><Layers className="h-3.5 w-3.5 text-muted-foreground" /> {c.name}</span>
                </td>
                <td className="px-5 py-3">{c.orders}</td>
                <td className="px-5 py-3 font-semibold">{c.total} TND</td>
                <td className="px-5 py-3">
                  <div className="flex items-center gap-2">
                    <div className="h-1.5 w-40 rounded-full bg-muted overflow-hidden">
                      <div className={`h-full ${c.color}`} style={{ width: `${Math.max(c.share, 2)}%` }} />
                    </div>
                    <span className="w-12 text-right text-xs font-semibold tabular-nums">{c.share}%</span>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>

      <StepFooter onNext={onFinish} label="Complete Demo" />
    </div>
  );
}
