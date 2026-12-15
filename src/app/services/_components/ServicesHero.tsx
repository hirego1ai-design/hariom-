import Link from "next/link";
import { Cpu, ArrowRight, Sparkles } from "lucide-react";

export function ServicesHero() {
  return (
    <section className="relative z-10 mx-auto max-w-7xl px-4 pt-12 pb-16 sm:px-6 lg:px-8 text-center">
      {/* Eyebrow Pill */}
      <div className="inline-flex items-center gap-2 rounded-full border border-blue-500/30 bg-blue-950/40 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-blue-300 shadow-[0_0_15px_rgba(0,102,252,0.25)] backdrop-blur-md mb-8">
        <Sparkles className="h-3.5 w-3.5 text-cyan-400" />
        <span>ENTERPRISE HIRING ARCHITECTURE · 4-KERNEL OPERATING SYSTEM</span>
      </div>

      {/* Main Headline */}
      <h1 className="mx-auto max-w-5xl text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight leading-[1.1] text-white mb-6">
        Autonomous Talent Operations. <br />
        <span className="text-luxury-gradient">Human-Led Final Decisions.</span>
      </h1>

      {/* Subtitle */}
      <p className="mx-auto max-w-3xl text-lg sm:text-xl text-slate-300 font-normal leading-relaxed mb-10">
        HireGo AI replaces fractured agency recruitment and unstructured resume floods with an intelligent Hiring Operating System. Sourcing, video resumes, coding benchmarks, and interview dispatch are executed autonomously—while <strong className="text-white font-semibold">your company HR and engineering leaders retain 100% final interview and decision authority</strong>.
      </p>

      {/* Dual CTAs */}
      <div className="flex flex-wrap items-center justify-center gap-4 mb-14">
        <Link
          href="/contact"
          className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#0066FC] to-[#03BE45] px-8 py-3.5 text-sm sm:text-base font-bold text-white shadow-[0_0_25px_rgba(0,102,252,0.4)] hover:shadow-[0_0_35px_rgba(3,190,69,0.5)] hover:scale-[1.02] active:scale-[0.98] transition-all duration-200"
        >
          <span>Engage Managed Hiring (Zero Risk)</span>
          <ArrowRight className="h-5 w-5" />
        </Link>
        <Link
          href="/pricing"
          className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900/60 px-8 py-3.5 text-sm sm:text-base font-bold text-slate-200 hover:text-white hover:bg-slate-800/80 hover:border-slate-600 transition-all duration-200 backdrop-blur-sm"
        >
          <Cpu className="h-5 w-5 text-cyan-400" />
          <span>Explore AI Platform Plans</span>
        </Link>
      </div>

      {/* Executive KPI Bar (4 3D Glass Cards) */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 max-w-6xl mx-auto">
        <div className="card-3d p-6 text-left border-l-2 border-l-blue-500">
          <div className="text-3xl sm:text-4xl font-extrabold text-white mb-1 tracking-tight">
            82%
          </div>
          <div className="text-xs font-bold uppercase tracking-wider text-blue-400 mb-1">
            Faster Time-to-Hire
          </div>
          <div className="text-xs text-slate-400">
            Calibrated shortlist delivered in minutes vs industry 42-day average
          </div>
        </div>

        <div className="card-3d p-6 text-left border-l-2 border-l-emerald-500">
          <div className="text-3xl sm:text-4xl font-extrabold text-white mb-1 tracking-tight">
            ₹0 Upfront
          </div>
          <div className="text-xs font-bold uppercase tracking-wider text-emerald-400 mb-1">
            Strictly Pay on Joining
          </div>
          <div className="text-xs text-slate-400">
            100% contingent recruitment with 30-90 days replacement warranty
          </div>
        </div>

        <div className="card-3d p-6 text-left border-l-2 border-l-cyan-500">
          <div className="text-3xl sm:text-4xl font-extrabold text-white mb-1 tracking-tight">
            100% HR
          </div>
          <div className="text-xs font-bold uppercase tracking-wider text-cyan-400 mb-1">
            Decision Governance
          </div>
          <div className="text-xs text-slate-400">
            Zero automated rejections; company HR conducts all final interviews
          </div>
        </div>

        <div className="card-3d p-6 text-left border-l-2 border-l-purple-500">
          <div className="text-3xl sm:text-4xl font-extrabold text-white mb-1 tracking-tight">
            Top 0.5%
          </div>
          <div className="text-xs font-bold uppercase tracking-wider text-purple-400 mb-1">
            Verified Candidate Depth
          </div>
          <div className="text-xs text-slate-400">
            Video proof-of-work and proctored coding execution before interview
          </div>
        </div>
      </div>
    </section>
  );
}
