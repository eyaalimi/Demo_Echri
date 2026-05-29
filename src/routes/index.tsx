import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import confetti from "canvas-confetti";
import { DemoHeader } from "@/components/demo/Header";
import { Step1, Step2, Step3, Step4, Step5, Step6, Step7, Step8, Step9 } from "@/components/demo/Steps";

function EchriMark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <line x1="16" y1="8" x2="16" y2="14" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
      <circle cx="16" cy="6" r="2" fill="#5BCEC2" />
      <rect x="8" y="14" width="16" height="13" rx="2" fill="currentColor" />
      <circle cx="13" cy="20.5" r="1.6" fill="#5BCEC2" />
      <circle cx="19" cy="20.5" r="1.6" fill="#5BCEC2" />
      <rect x="10" y="28" width="12" height="13" rx="1.5" fill="currentColor" />
      <circle cx="16" cy="34" r="1.5" fill="#5BCEC2" />
      <rect x="11" y="42" width="3.5" height="6" rx="1" fill="currentColor" />
      <rect x="17.5" y="42" width="3.5" height="6" rx="1" fill="currentColor" />
      <path d="M22 31 L30 25" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" fill="none" />
      <path d="M30 23 L34 23 L36 26 L36 42 L54 42 L54 26 L36 26" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" fill="none" />
      <line x1="37" y1="33" x2="53" y2="33" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <circle cx="40" cy="47" r="3" fill="#5BCEC2" />
      <circle cx="50" cy="47" r="3" fill="#5BCEC2" />
    </svg>
  );
}

export const Route = createFileRoute("/")({
  component: Index,
});

const TOTAL = 9;

function Index() {
  const [step, setStep] = useState(1);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (!done) return;
    const fire = (particleRatio: number, opts: confetti.Options) => {
      confetti({
        origin: { y: 0.6 },
        particleCount: Math.floor(200 * particleRatio),
        colors: ["#1D9E75", "#0D3B4F", "#5BCEC2", "#F5B547"],
        ...opts,
      });
    };
    fire(0.25, { spread: 26, startVelocity: 55 });
    fire(0.2, { spread: 60 });
    fire(0.35, { spread: 100, decay: 0.91, scalar: 0.8 });
    fire(0.1, { spread: 120, startVelocity: 25, decay: 0.92, scalar: 1.2 });
    fire(0.1, { spread: 120, startVelocity: 45 });
  }, [done]);

  const next = () => setStep((s) => Math.min(TOTAL, s + 1));
  const finish = () => setDone(true);

  return (
    <div className="min-h-screen bg-background">
      <DemoHeader step={done ? TOTAL : step} total={TOTAL} />

      <main className="mx-auto max-w-4xl px-4 py-8 md:py-12">
        {done ? (
          <FinalScreen onRestart={() => { setDone(false); setStep(1); }} />
        ) : (
          <div key={step} className="animate-fade-up">
            {step === 1 && <Step1 onNext={next} />}
            {step === 2 && <Step2 onNext={next} />}
            {step === 3 && <Step3 onNext={next} />}
            {step === 4 && <Step4 onNext={next} />}
            {step === 5 && <Step5 onNext={next} />}
            {step === 6 && <Step6 onNext={next} />}
            {step === 7 && <Step7 onFinish={next} />}
            {step === 8 && <Step8 onNext={next} />}
            {step === 9 && <Step9 onFinish={finish} />}
          </div>
        )}
      </main>

      <footer className="border-t border-border/60 py-4">
        <p className="text-center text-xs text-muted-foreground">
          Réalisé par <span className="font-semibold text-foreground">Alimi Eya</span> 
        </p>
      </footer>
    </div>
  );
}

function FinalScreen({ onRestart }: { onRestart: () => void }) {
  return (
    <div className="text-center py-12 md:py-20 animate-fade-up">
      <div className="mx-auto mb-6 grid h-20 w-20 place-items-center rounded-2xl bg-gradient-to-br from-success to-teal text-white shadow-xl">
        <EchriMark className="h-12 w-12" />
      </div>
      <p className="text-xs font-bold tracking-[0.25em] text-teal uppercase">Demo Complete</p>
      <h1 className="mt-3 text-3xl md:text-5xl font-extrabold leading-tight text-foreground">
         Procurement cycle completed<br />
        <span className="text-success">  </span> — powered by Echri
      </h1>
      <p className="mt-4 text-muted-foreground max-w-xl mx-auto">
        From email request to rated delivery.
      </p>
      
      <button
        onClick={onRestart}
        className="mt-10 rounded-lg bg-header px-6 py-3 text-sm font-semibold text-header-foreground hover:opacity-90"
      >
        Restart Demo
      </button>
    </div>
  );
}
