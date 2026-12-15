import { Cpu } from "lucide-react";
import { osKernels } from "../service-content";

export function HiringOsArchitecture() {
  return (
    <section className="relative z-10 mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 border-t border-slate-800/80">
      <div className="text-center max-w-3xl mx-auto mb-16">
        <div className="inline-flex items-center gap-2 rounded-full border border-purple-500/30 bg-purple-950/40 px-3 py-1 text-xs font-semibold text-purple-300 mb-4">
          <Cpu className="h-3.5 w-3.5" />
          ENTERPRISE PLATFORM ARCHITECTURE
        </div>
        <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-4">
          The 4 Autonomous Kernels Powering HireGo OS
        </h2>
        <p className="text-base sm:text-lg text-slate-300">
          A decoupled, reliable recruitment operating system engineered to eliminate operational friction while maintaining rigorous engineering standards.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {osKernels.map((k) => {
          const Icon = k.icon;
          return (
            <div
              key={k.id}
              className={`card-3d p-8 relative rounded-2xl border ${k.border} bg-slate-900/40 backdrop-blur-md`}
            >
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <div className="p-3 rounded-xl bg-slate-800/80 border border-slate-700">
                    <Icon className={`h-6 w-6 ${k.accent}`} />
                  </div>
                  <div>
                    <span className="text-xs font-mono font-bold text-slate-400">{k.id}</span>
                    <h3 className="text-xl font-bold text-white">{k.title}</h3>
                  </div>
                </div>
                <span className="rounded-md bg-slate-800 px-2.5 py-1 text-[10px] font-mono font-bold text-slate-300">
                  {k.badge}
                </span>
              </div>
              <p className="text-sm text-slate-300 leading-relaxed">{k.desc}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
