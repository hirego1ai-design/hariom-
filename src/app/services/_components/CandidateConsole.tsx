import Image from "next/image";
import Link from "next/link";
import { ShieldCheck, CheckCircle2 } from "lucide-react";
import { PieChart3D } from "./CandidateScoreChart";

export function CandidateConsole() {
  return (
    <section className="relative z-10 mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="text-center max-w-3xl mx-auto mb-12">
        <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-950/40 px-3 py-1 text-xs font-semibold text-emerald-400 mb-4">
          <ShieldCheck className="h-3.5 w-3.5" />
          AUTHENTIC VERIFICATION CONSOLE
        </div>
        <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-4">
          Proof Before Interview: Video Resumes & 3D Candidate Scoring
        </h2>
        <p className="text-base text-slate-300">
          Never waste an engineering manager’s calendar on unverified keyword resumes. Review verified 2-minute candidate video responses, speech clarity, and proctored code benchmarks before scheduling.
        </p>
      </div>

      {/* Mac-Style 3D Dark Glass Console Frame */}
      <div className="rounded-2xl border border-slate-700/80 bg-slate-950/90 shadow-[0_25px_50px_rgba(0,0,0,0.8)] backdrop-blur-xl overflow-hidden">
        {/* Console Header Bar */}
        <div className="flex items-center justify-between border-b border-slate-800 bg-slate-900/80 px-4 py-3">
          <div className="flex items-center gap-2">
            <span className="h-3 w-3 rounded-full bg-red-500/80 inline-block" />
            <span className="h-3 w-3 rounded-full bg-yellow-500/80 inline-block" />
            <span className="h-3 w-3 rounded-full bg-green-500/80 inline-block" />
            <span className="ml-3 text-xs font-mono text-slate-400">
              HireGo OS // Verified Candidate Evaluation Console · Pipeline #HG-9842
            </span>
          </div>
          <div className="hidden sm:flex items-center gap-3 text-xs font-mono">
            <span className="flex items-center gap-1.5 text-emerald-400">
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
              Proctor Integrity: 100% PASS
            </span>
            <span className="text-slate-500">|</span>
            <span className="text-cyan-400">Candidate Rank: #1 of 184</span>
          </div>
        </div>

        {/* Split Console Content */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 p-6 lg:p-8 items-center">
          {/* Left Column: Real Candidate Video Resume Frame */}
          <div className="lg:col-span-7 flex flex-col gap-4">
            <div className="relative aspect-video w-full rounded-xl overflow-hidden border border-slate-700 bg-black shadow-2xl group">
              <Image
                src="/marketing/images/candidate-video-resume.jpg"
                alt="Real Candidate Video Resume Interview Proof"
                fill
                className="object-cover object-center group-hover:scale-105 transition-transform duration-700"
                sizes="(max-width: 1024px) 100vw, 55vw"
                priority
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/50 pointer-events-none" />

              <div className="absolute top-3 left-3 right-3 flex items-center justify-between pointer-events-none">
                <div className="flex items-center gap-2 rounded-md bg-black/60 px-2.5 py-1 text-xs font-mono font-bold text-red-400 backdrop-blur-md border border-red-500/30">
                  <span className="h-2 w-2 rounded-full bg-red-500 animate-ping" />
                  ● REC 02:14 / 03:00
                </div>
                <div className="flex items-center gap-2 rounded-md bg-black/60 px-2.5 py-1 text-xs font-mono font-medium text-slate-300 backdrop-blur-md border border-slate-700">
                  1080p HD · Proctor Active
                </div>
              </div>

              <div className="absolute bottom-16 right-4 flex items-end gap-1 pointer-events-none bg-black/60 px-2.5 py-1.5 rounded-lg border border-slate-800 backdrop-blur-md">
                <span className="text-[9px] font-mono text-cyan-300 mr-1.5">VOICE ANALYTICS</span>
                <span className="w-1 h-3 bg-cyan-400 rounded-full animate-pulse" />
                <span className="w-1 h-5 bg-emerald-400 rounded-full animate-bounce" />
                <span className="w-1 h-2 bg-blue-400 rounded-full animate-pulse" />
                <span className="w-1 h-4 bg-cyan-400 rounded-full animate-bounce" />
                <span className="w-1 h-6 bg-emerald-400 rounded-full animate-pulse" />
              </div>

              <div className="absolute bottom-3 left-3 right-3 flex flex-wrap items-center justify-between gap-2 pointer-events-none">
                <div>
                  <div className="text-sm sm:text-base font-bold text-white drop-shadow-md flex items-center gap-2">
                    Aryan Sharma
                    <span className="text-xs font-normal text-slate-300">· Lead Distributed Systems Architect (6.5 Yrs)</span>
                  </div>
                  <div className="flex flex-wrap gap-1.5 mt-1">
                    <span className="text-[10px] font-mono bg-blue-500/30 text-blue-200 border border-blue-400/30 px-2 py-0.5 rounded">Go / Rust</span>
                    <span className="text-[10px] font-mono bg-emerald-500/30 text-emerald-200 border border-emerald-400/30 px-2 py-0.5 rounded">Raft Consensus</span>
                    <span className="text-[10px] font-mono bg-purple-500/30 text-purple-200 border border-purple-400/30 px-2 py-0.5 rounded">PostgreSQL Sharding</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between rounded-xl border border-emerald-500/30 bg-emerald-950/20 px-4 py-2.5 text-xs text-slate-300">
              <div className="flex items-center gap-2 text-emerald-400 font-medium">
                <CheckCircle2 className="h-4 w-4" />
                <span>Dual-Camera & Screen Monitoring: Zero Anomalies Detected</span>
              </div>
              <span className="font-mono text-slate-400 text-[11px]">Session Hash: 8f9b2d</span>
            </div>
          </div>

          {/* Right Column: 3D Donut Chart & Candidate Evaluation Scorecard */}
          <div className="lg:col-span-5 flex flex-col justify-between h-full bg-slate-900/60 rounded-xl p-5 border border-slate-800">
            <div>
              <div className="flex items-center justify-between mb-4 border-b border-slate-800 pb-3">
                <div>
                  <h4 className="text-base font-bold text-white">Candidate Scorecard</h4>
                  <p className="text-xs text-slate-400">Calibrated Against Principal Engineer Rubric</p>
                </div>
                <span className="rounded-full bg-emerald-500/20 border border-emerald-500/40 px-2.5 py-0.5 text-xs font-mono font-bold text-emerald-400">
                  TOP 0.5%
                </span>
              </div>

              <div className="py-2">
                <PieChart3D />
              </div>

              <div className="space-y-2.5 mt-4">
                <div>
                  <div className="flex justify-between text-xs font-semibold mb-1">
                    <span className="text-slate-300">System Architecture & Scalability</span>
                    <span className="text-cyan-400 font-mono">98%</span>
                  </div>
                  <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden">
                    <div className="h-full bg-cyan-400 rounded-full" style={{ width: "98%" }} />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-xs font-semibold mb-1">
                    <span className="text-slate-300">Algorithmic Rigor & Clean Code</span>
                    <span className="text-emerald-400 font-mono">94%</span>
                  </div>
                  <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden">
                    <div className="h-full bg-emerald-400 rounded-full" style={{ width: "94%" }} />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-xs font-semibold mb-1">
                    <span className="text-slate-300">Technical Articulation & Clarity</span>
                    <span className="text-blue-400 font-mono">97%</span>
                  </div>
                  <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden">
                    <div className="h-full bg-blue-400 rounded-full" style={{ width: "97%" }} />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-xs font-semibold mb-1">
                    <span className="text-slate-300">Production Problem Solving</span>
                    <span className="text-purple-400 font-mono">95%</span>
                  </div>
                  <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden">
                    <div className="h-full bg-purple-400 rounded-full" style={{ width: "95%" }} />
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-800 flex flex-col gap-2">
              <Link
                href="/contact"
                className="w-full text-center rounded-lg bg-gradient-to-r from-blue-600 to-emerald-600 px-4 py-2.5 text-xs font-bold text-white hover:opacity-95 shadow-lg transition-all"
              >
                Schedule Company HR Final Interview
              </Link>
              <p className="text-[11px] text-center text-slate-400">
                Company HR conducts all final interviews and makes the final hiring choice.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
