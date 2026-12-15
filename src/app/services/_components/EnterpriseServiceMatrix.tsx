import Link from "next/link";
import { ShieldCheck, Check, Briefcase } from "lucide-react";
import { enterpriseServices } from "../service-content";

export function EnterpriseServiceMatrix() {
  return (
    <section className="relative z-10 mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8" id="commercial-models">
      <div className="text-center max-w-3xl mx-auto mb-16">
        <div className="inline-flex items-center gap-2 rounded-full border border-blue-500/30 bg-blue-950/40 px-3 py-1 text-xs font-semibold text-blue-300 mb-4">
          <Briefcase className="h-3.5 w-3.5" />
          ENTERPRISE ENGAGEMENT MODELS
        </div>
        <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-4">
          Tailored Delivery for Every Stage of Scale
        </h2>
        <p className="text-base sm:text-lg text-slate-300">
          Choose between fully managed talent delivery with ₹0 upfront financial risk, or empower your internal recruitment team with our autonomous Hiring Operating System.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {enterpriseServices.map((service) => (
          <div
            key={service.name}
            className={`relative flex flex-col justify-between rounded-2xl p-8 transition-all duration-300 ${service.cardClass}`}
          >
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-mono font-bold text-slate-400 uppercase tracking-wider">
                  {service.tier}
                </span>
                <span className="rounded-full border border-cyan-500/40 bg-cyan-950/50 px-3 py-0.5 text-[11px] font-bold text-cyan-300">
                  {service.badge}
                </span>
              </div>

              <h3 className="text-2xl font-black text-white mb-2">{service.name}</h3>
              <div className="text-sm font-semibold text-cyan-400 mb-3">{service.headline}</div>
              <p className="text-xs text-slate-300 leading-relaxed mb-6">{service.description}</p>

              <div className="rounded-xl bg-slate-900/80 border border-slate-800 p-4 mb-6">
                <div className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-1">
                  Commercial Structure
                </div>
                <div className="text-sm font-extrabold text-white mb-1">{service.pricing}</div>
                <div className="text-xs text-emerald-400 font-medium flex items-center gap-1.5">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  {service.warranty}
                </div>
              </div>

              <div className="space-y-3 mb-8">
                <div className="text-xs font-bold uppercase tracking-wider text-slate-400">
                  What is Included
                </div>
                {service.features.map((feature) => (
                  <div key={feature} className="flex items-start gap-2.5 text-xs text-slate-200">
                    <Check className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>{feature}</span>
                  </div>
                ))}
              </div>
            </div>

            <Link
              href={service.ctaLink}
              className={`w-full text-center rounded-xl py-3.5 px-6 text-sm font-bold transition-all duration-200 ${
                service.primary
                  ? "bg-gradient-to-r from-[#0066FC] to-[#03BE45] text-white shadow-[0_0_20px_rgba(0,102,252,0.4)] hover:shadow-[0_0_30px_rgba(3,190,69,0.5)] hover:scale-[1.02]"
                  : "border border-slate-700 bg-slate-800/80 text-white hover:bg-slate-700 hover:border-slate-600"
              }`}
            >
              {service.ctaText} →
            </Link>
          </div>
        ))}
      </div>
    </section>
  );
}
