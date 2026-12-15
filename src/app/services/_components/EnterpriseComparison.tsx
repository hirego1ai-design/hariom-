import Link from "next/link";
import { ShieldCheck, CheckCircle2, ArrowRight, Building } from "lucide-react";
import { hiregoWorkflowSteps, employerResponsibilitySteps, mncPillars, comparisonData } from "../service-content";

export function EnterpriseComparison() {
  return (
    <section className="relative z-10 mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 border-t border-slate-800/80" id="why-mncs-choose">
      <div className="text-center max-w-3xl mx-auto mb-16">
        <div className="inline-flex items-center gap-2 rounded-full border border-blue-500/40 bg-blue-950/50 px-4 py-1.5 text-xs font-semibold text-blue-300 mb-4 shadow-[0_0_15px_rgba(0,102,252,0.2)]">
          <Building className="h-3.5 w-3.5 text-cyan-400" />
          ENTERPRISE & MNC OPERATIONAL ARCHITECTURE
        </div>
        <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-4">
          Why Modern CTOs, CEOs & MNCs Choose HireGo AI
        </h2>
        <p className="text-base sm:text-lg text-slate-300">
          We automate the heavy operational pipeline—Sourcing, Screening, Shortlisting, and Proctored Interview Scheduling. <strong className="text-white font-semibold">Only your company HR and engineering leaders conduct the interview, select or reject candidates, and share feedback.</strong>
        </p>
      </div>

      {/* 2-Sided Architecture: What HireGo Operates vs What Employer Controls */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-16">
        {/* Left 7 Columns: What HireGo Automates (The Autonomous Machine) */}
        <div className="lg:col-span-7 flex flex-col justify-between rounded-2xl border border-blue-500/30 bg-slate-900/60 p-6 sm:p-8 backdrop-blur-md shadow-2xl">
          <div>
            <div className="flex items-center justify-between pb-4 mb-6 border-b border-slate-800">
              <div className="flex items-center gap-2.5">
                <div className="h-3 w-3 rounded-full bg-blue-500 animate-pulse" />
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-blue-400">
                  HireGo AI Autonomous Operations
                </span>
              </div>
              <span className="rounded-md bg-blue-950/80 border border-blue-500/40 px-2.5 py-1 text-[11px] font-mono text-cyan-300">
                AUTOMATED BY HIREGO
              </span>
            </div>

            <div className="space-y-4">
              {hiregoWorkflowSteps.map((step) => {
                const Icon = step.icon;
                return (
                  <div
                    key={step.number}
                    className={`rounded-xl border ${step.border} bg-gradient-to-r ${step.color} p-4 transition-all duration-200 hover:scale-[1.01]`}
                  >
                    <div className="flex items-start gap-4">
                      <div className="p-2.5 rounded-lg bg-black/40 border border-slate-700/60 shrink-0">
                        <Icon className={`h-5 w-5 ${step.accent}`} />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-1">
                          <h4 className="text-sm font-bold text-white flex items-center gap-2">
                            <span className="font-mono text-xs text-slate-400">{step.number}.</span>
                            {step.name}
                          </h4>
                          <span className="text-[10px] font-mono uppercase text-slate-400 bg-black/40 px-2 py-0.5 rounded">
                            {step.tagline}
                          </span>
                        </div>
                        <p className="text-xs text-slate-300 leading-relaxed">{step.desc}</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400">
            <span className="flex items-center gap-1.5 text-cyan-300 font-mono">
              <ShieldCheck className="h-4 w-4" />
              Bank-Grade Encryption & Dual-Cam Proctoring
            </span>
            <span className="font-mono text-slate-400">Zero Middlemen in Interviews</span>
          </div>
        </div>

        {/* Right 5 Columns: What the Employer Controls (Human Decision & Governance) */}
        <div className="lg:col-span-5 flex flex-col justify-between rounded-2xl border border-emerald-500/40 bg-gradient-to-b from-emerald-950/30 via-slate-900/80 to-slate-950 p-6 sm:p-8 backdrop-blur-md shadow-2xl">
          <div>
            <div className="flex items-center justify-between pb-4 mb-6 border-b border-emerald-800/40">
              <div className="flex items-center gap-2.5">
                <div className="h-3 w-3 rounded-full bg-emerald-400" />
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-emerald-400">
                  Employer Governance Desk
                </span>
              </div>
              <span className="rounded-md bg-emerald-950 border border-emerald-500/50 px-2.5 py-1 text-[11px] font-mono text-emerald-300 font-bold">
                100% IN YOUR HANDS
              </span>
            </div>

            <div className="space-y-6">
              {employerResponsibilitySteps.map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.title} className="rounded-xl border border-emerald-500/20 bg-emerald-950/20 p-4">
                    <div className="flex items-center gap-3 mb-2">
                      <Icon className="h-5 w-5 text-emerald-400 shrink-0" />
                      <h4 className="text-sm font-bold text-white">{item.title}</h4>
                    </div>
                    <p className="text-xs text-slate-300 leading-relaxed pl-8">{item.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Callout Box on Right */}
          <div className="mt-8 rounded-xl border border-emerald-500/40 bg-emerald-950/50 p-4 text-center">
            <div className="text-xs font-bold text-emerald-300 uppercase tracking-wider mb-1">
              The HireGo Transfer Guarantee
            </div>
            <p className="text-xs text-slate-300 leading-relaxed mb-4">
              We transfer a completely verified candidate dossier, video proof, and calibrated code test directly to your calendar. You interview, choose, and hire.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 w-full rounded-lg bg-emerald-500 hover:bg-emerald-400 text-black font-bold py-2.5 text-xs transition-colors shadow-lg"
            >
              <span>Talk to Managed Hiring Desk</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>

      {/* Why Big MNCs Choose Managed Hiring: 4 Enterprise Pillars */}
      <div className="rounded-3xl border border-blue-500/30 bg-gradient-to-r from-slate-950 via-blue-950/30 to-slate-950 p-6 sm:p-10 mb-16 shadow-2xl">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8 pb-6 border-b border-slate-800">
          <div>
            <span className="rounded-full bg-blue-500/20 border border-blue-400/40 px-3 py-1 text-xs font-mono font-bold text-blue-300 uppercase tracking-wider">
              MNC STRATEGIC ADOPTION
            </span>
            <h3 className="text-2xl sm:text-3xl font-black text-white mt-3">
              Why Global MNCs Overwhelmingly Choose HireGo Managed Hiring
            </h3>
          </div>
          <div className="text-xs text-slate-400 sm:text-right font-mono">
            Used by 85%+ Enterprise Clients · Zero Balance-Sheet Risk
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {mncPillars.map((pillar) => (
            <div key={pillar.title} className="card-3d p-6 rounded-xl flex flex-col justify-between">
              <div>
                <span className="text-[10px] font-mono font-bold uppercase text-emerald-400 bg-emerald-950 px-2.5 py-1 rounded border border-emerald-500/30 mb-3 inline-block">
                  {pillar.highlight}
                </span>
                <h4 className="text-base font-bold text-white mb-2">{pillar.title}</h4>
                <p className="text-xs text-slate-300 leading-relaxed">{pillar.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Executive Comparison Table */}
      <div className="overflow-x-auto rounded-2xl border border-slate-800 bg-slate-950/80 shadow-2xl">
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-900/90 text-xs uppercase tracking-wider text-slate-400 border-b border-slate-800">
            <tr>
              <th className="py-4 px-6 font-bold text-white">Capability & Governance</th>
              <th className="py-4 px-6 font-bold text-cyan-400 bg-cyan-950/30 border-x border-cyan-500/20">
                HireGo AI Operating System
              </th>
              <th className="py-4 px-6 font-bold text-slate-300">Traditional Recruitment Agencies</th>
              <th className="py-4 px-6 font-bold text-slate-300">Legacy Job Portals</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/80 text-slate-300 text-xs sm:text-sm">
            {comparisonData.map((row) => (
              <tr key={row.dimension} className="hover:bg-slate-900/40 transition-colors">
                <td className="py-4 px-6 font-semibold text-white">{row.dimension}</td>
                <td className="py-4 px-6 font-bold text-white bg-cyan-950/20 border-x border-cyan-500/20">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
                    <span>{row.hirego}</span>
                  </div>
                </td>
                <td className="py-4 px-6 text-slate-400">{row.agency}</td>
                <td className="py-4 px-6 text-slate-400">{row.jobBoards}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
