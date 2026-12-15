import Link from "next/link";
import { ShieldCheck, Cpu, ArrowRight, Lock, Award, Flame } from "lucide-react";

export function EnterpriseCta() {
  return (
    <section className="relative z-10 mx-auto max-w-5xl px-4 py-12 sm:px-6">
      <div className="relative overflow-hidden rounded-2xl border border-blue-500/30 bg-gradient-to-b from-blue-950/40 via-slate-950 to-black p-6 sm:p-9 text-center shadow-[0_0_35px_rgba(0,102,252,0.18)] backdrop-blur-xl">
        {/* Ambient Background Aura */}
        <div className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 h-44 w-[450px] rounded-full bg-blue-500/15 blur-2xl" />

        <div className="relative z-10 max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/40 bg-emerald-950/60 px-3 py-1 text-[11px] font-bold text-emerald-300 mb-4">
            <Flame className="h-3 w-3 text-emerald-400" />
            ACCELERATE YOUR ENGINEERING VELOCITY
          </div>

          <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight mb-3 leading-snug">
            Ready to Upgrade to an <br />
            <span className="text-luxury-gradient">Autonomous Hiring Operating System?</span>
          </h2>

          <p className="text-xs sm:text-sm text-slate-300 mb-6 max-w-xl mx-auto leading-relaxed">
            Stop losing weeks to resume filtering, ghosted candidates, and unverified credentials. Partner with HireGo for ₹0 upfront risk Managed Hiring or deploy the AI Hiring Co-Pilot to your internal recruitment desk today.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-[#0066FC] to-[#03BE45] px-6 py-2.5 text-xs sm:text-sm font-bold text-white shadow-[0_0_20px_rgba(0,102,252,0.4)] hover:shadow-[0_0_30px_rgba(3,190,69,0.5)] hover:scale-[1.02] transition-all duration-200"
            >
              <span>Schedule Executive Briefing</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/pricing"
              className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-900/80 px-6 py-2.5 text-xs sm:text-sm font-bold text-slate-200 hover:text-white hover:bg-slate-800 transition-all duration-200"
            >
              <Cpu className="h-4 w-4 text-cyan-400" />
              <span>View Software Pricing</span>
            </Link>
          </div>

          {/* Trust Badges */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-4 text-[11px] text-slate-400 font-medium">
            <span className="flex items-center gap-1.5">
              <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" />
              ₹0 Upfront Risk on Managed Hiring
            </span>
            <span>•</span>
            <span className="flex items-center gap-1.5">
              <Lock className="h-3.5 w-3.5 text-cyan-400" />
              100% HR Decision Authority
            </span>
            <span>•</span>
            <span className="flex items-center gap-1.5">
              <Award className="h-3.5 w-3.5 text-purple-400" />
              30 to 90 Days Free Replacement Guarantee
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
