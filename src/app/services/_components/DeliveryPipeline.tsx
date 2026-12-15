import Link from "next/link";
import { Layers, Lock } from "lucide-react";
import { deliveryPipeline } from "../service-content";

export function DeliveryPipeline() {
  return (
    <section className="relative z-10 mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 border-t border-slate-800/80">
      <div className="text-center max-w-3xl mx-auto mb-16">
        <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-950/40 px-3 py-1 text-xs font-semibold text-emerald-300 mb-4">
          <Layers className="h-3.5 w-3.5" />
          CORPORATE GOVERNANCE & DELIVERY PIPELINE
        </div>
        <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-4">
          How the Pipeline Moves: Clear Handoffs, Total Control
        </h2>
        <p className="text-base sm:text-lg text-slate-300">
          AI executes the repetitive, operationally heavy workflows. <strong className="text-white font-semibold">Your in-house HR and engineering leads conduct the interviews and make the hiring decisions.</strong>
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-5 gap-4 mb-12">
        {deliveryPipeline.map((step) => (
          <div
            key={step.step}
            className={`card-3d p-6 rounded-xl flex flex-col justify-between ${
              step.highlight ? "border-2 border-emerald-500/60 bg-emerald-950/20" : ""
            }`}
          >
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="font-mono text-2xl font-black text-slate-500">
                  {step.step}
                </span>
                {step.highlight && (
                  <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-400 bg-emerald-950 px-2 py-0.5 rounded border border-emerald-500/40">
                    HUMAN GOVERNANCE
                  </span>
                )}
              </div>
              <h4 className="text-base font-bold text-white mb-2">{step.title}</h4>
              <p className="text-xs text-slate-300 leading-relaxed mb-4">{step.desc}</p>
            </div>
            <div className="pt-3 border-t border-slate-800 text-[11px] font-mono text-cyan-300 font-semibold">
              Actor: {step.actor}
            </div>
          </div>
        ))}
      </div>

      <div className="rounded-2xl border border-cyan-500/30 bg-cyan-950/20 p-6 sm:p-8 backdrop-blur-md flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-start gap-4">
          <div className="p-3 rounded-xl bg-cyan-500/10 border border-cyan-500/30 shrink-0 text-cyan-400">
            <Lock className="h-6 w-6" />
          </div>
          <div>
            <h4 className="text-lg font-bold text-white mb-1">
              Enterprise Governance Guarantee: People Make the Decisions
            </h4>
            <p className="text-sm text-slate-300 leading-relaxed">
              HireGo AI operates under strict authorization boundaries. Autonomous agents execute candidate discovery, video resume collection, test administration, and calendar dispatch. All final candidate evaluations, technical interviews, offer extensions, and hiring decisions are exclusively reserved for authorized human hiring teams.
            </p>
          </div>
        </div>
        <Link
          href="/contact"
          className="shrink-0 rounded-xl bg-cyan-500 hover:bg-cyan-400 px-6 py-3 text-sm font-bold text-black transition-all shadow-lg"
        >
          Discuss Your Hiring Requirements
        </Link>
      </div>
    </section>
  );
}
