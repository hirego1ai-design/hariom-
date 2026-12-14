import type { Metadata } from "next";
import Link from "next/link";
import MarketingShell from "@/components/marketing/MarketingShell";
import { marketingMetadata } from "@/lib/marketingMetadata";
import {
  ArrowRight,
  Bot,
  Building2,
  CheckCircle2,
  Clock,
  Globe,
  Layers,
  ShieldCheck,
  Users,
  Video,
} from "lucide-react";

const description =
  "HireGo AI connects sourcing, video resumes, candidate screening, assessments and interviews in one autonomous Hiring Operating System.";

export const metadata: Metadata = marketingMetadata({
  path: "/about",
  title: "HireGo AI | Autonomous Hiring Operating System",
  description,
  image: "/marketing/og/about.webp",
});

const workflow = [
  {
    icon: Building2,
    title: "Define & source",
    desc: "Capture hiring requirements, create role descriptions and discover relevant candidates.",
  },
  {
    icon: Video,
    title: "Screen & assess",
    desc: "Bring video resumes, role-based assessments and job-relevant evidence into the screening process.",
  },
  {
    icon: Bot,
    title: "Match & coordinate",
    desc: "Use AI-assisted matching and shortlist recommendations, then coordinate interviews and follow-ups.",
  },
  {
    icon: CheckCircle2,
    title: "Interview & hire",
    desc: "Employers review the evidence, conduct interviews, make final decisions and track joining outcomes.",
  },
];

const services = [
  {
    icon: Users,
    title: "Managed Hiring",
    desc: "End-to-end recruitment delivery for employers. Pay for successful hires under agreed commercial terms.",
    href: "/pay-per-hire",
    action: "Explore Managed Hiring",
  },
  {
    icon: Layers,
    title: "Hiring Platform",
    desc: "Subscription-based access to job posting, candidate discovery, hiring pipelines and recruiter tools.",
    href: "/pricing",
    action: "Explore platform plans",
  },
  {
    icon: Bot,
    title: "AI Hiring Co-Pilot",
    desc: "Advanced screening, matching and workflow automation to support internal recruitment teams.",
    href: "/ai-hiring-copilot",
    action: "Explore Co-Pilot",
  },
];

const industries = [
  "Technology & software",
  "Sales & marketing",
  "Customer experience & BPO",
  "Business operations",
  "Banking & financial services",
  "Healthcare",
  "Retail & e-commerce",
  "Manufacturing & logistics",
  "Professional services",
  "Management & leadership",
];

const targetMarkets = [
  "India",
  "United States",
  "Canada",
  "United Kingdom",
  "United Arab Emirates",
  "Australia",
];

const leadership = [
  { name: "Rahul Kumar", role: "Founder & CEO", detail: "Recruitment, HR, sales and operations" },
  { name: "Ritesh Kumar", role: "Co-founder & COO", detail: "Business and MNC operations" },
];

const sectionClass = "relative mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-16";
const headingClass = "text-[clamp(1.5rem,3vw,2.25rem)] font-bold leading-[1.2] tracking-tight text-white";
const cardClass = "rounded-2xl border border-slate-700/80 bg-slate-900/50 p-5 sm:p-6";
const primaryButtonClass =
  "inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-[#0066FC] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-300 sm:w-auto";
const secondaryButtonClass =
  "inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl border border-slate-600 bg-slate-900/70 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-slate-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-300 sm:w-auto";

export default function AboutPage() {
  return (
    <MarketingShell>
      <div className="relative overflow-hidden bg-[#01050b] text-white">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-48 left-1/2 h-[480px] w-full max-w-[900px] -translate-x-1/2 rounded-full bg-blue-600/10 blur-3xl"
        />

        <section className="relative mx-auto max-w-6xl px-5 pb-12 pt-8 text-center sm:px-8 sm:pb-16 sm:pt-12">
          <p className="mb-5 flex flex-wrap items-center justify-center gap-2 text-xs font-semibold uppercase tracking-wide text-blue-300">
            <Globe className="h-4 w-4 shrink-0" aria-hidden="true" />
            Global autonomous Hiring Operating System
          </p>
          <h1 className="mx-auto max-w-5xl text-[clamp(2rem,4vw,3.25rem)] font-extrabold leading-[1.12] tracking-tight">
            Not another job portal.
            <span className="mt-2 block text-luxury-gradient">The operating system for modern hiring.</span>
          </h1>
          <p className="mx-auto mt-5 max-w-3xl text-base leading-relaxed text-slate-300 sm:text-lg">
            HireGo AI brings recruitment into one connected workflow: sourcing, video resumes, screening,
            role-based assessments and interview coordination. Specialized AI agents support and automate
            recruitment tasks so employers can focus on finding the right people.
          </p>
          <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link href="/features" className={primaryButtonClass}>
              Explore our platform <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link href="/pay-per-hire" className={secondaryButtonClass}>
              Discover Managed Hiring
            </Link>
          </div>
          <div className="mx-auto mt-8 flex max-w-3xl flex-wrap items-center justify-center gap-x-6 gap-y-3 border-t border-slate-800 pt-5 text-sm text-slate-300">
            <span className="flex items-center gap-2"><Layers className="h-4 w-4 text-blue-400" aria-hidden="true" /> Connected workflows</span>
            <span className="flex items-center gap-2"><Clock className="h-4 w-4 text-blue-400" aria-hidden="true" /> Less manual coordination</span>
            <span className="flex items-center gap-2"><ShieldCheck className="h-4 w-4 text-emerald-400" aria-hidden="true" /> Human hiring decisions</span>
          </div>
        </section>

        <section className={`${sectionClass} border-t border-slate-800`} aria-labelledby="why-hirego">
          <div className="grid gap-7 lg:grid-cols-2 lg:items-center">
            <div>
              <h2 id="why-hirego" className={headingClass}>Why we built HireGo AI</h2>
              <p className="mt-4 text-base leading-relaxed text-slate-300">
                Hiring teams manage job boards, resumes, assessment tools, spreadsheets, messaging and
                calendars separately. The result is repetitive work, fragmented candidate information and
                missed opportunities.
              </p>
              <p className="mt-4 text-base leading-relaxed text-slate-300">
                We are building an AI-first Hiring Operating System to connect the entire recruitment
                journey, from the first requirement to the final hiring outcome. A job marketplace is
                one part of that system, not its whole purpose.
              </p>
            </div>
            <div className="grid gap-3 rounded-2xl border border-slate-700/80 bg-slate-950/60 p-5 sm:p-6">
              <div className="rounded-xl border border-slate-700 bg-slate-900/60 p-4">
                <h3 className="text-lg font-semibold text-slate-200">Fragmented recruitment</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">
                  Separate job boards, screening tools, assessment platforms and scheduling apps.
                </p>
              </div>
              <div className="rounded-xl border border-emerald-500/30 bg-emerald-950/20 p-4">
                <h3 className="flex items-center gap-2 text-lg font-semibold text-emerald-300">
                  <CheckCircle2 className="h-5 w-5 shrink-0" aria-hidden="true" /> HireGo Hiring OS
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-200">
                  A connected candidate pipeline with AI-assisted screening, evidence, recommendations
                  and interview coordination in one place.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className={`${sectionClass} border-t border-slate-800`} aria-labelledby="how-it-works">
          <div className="mx-auto mb-8 max-w-3xl text-center">
            <h2 id="how-it-works" className={headingClass}>How the Hiring OS works</h2>
            <p className="mt-3 text-base leading-relaxed text-slate-300">
              Specialized agents assist with defined tasks across the recruitment lifecycle.
              Employers remain responsible for final hiring decisions.
            </p>
          </div>
          <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {workflow.map(({ icon: Icon, title, desc }, index) => (
              <li key={title} className={cardClass}>
                <div className="mb-4 flex items-center justify-between">
                  <Icon className="h-6 w-6 text-blue-300" aria-hidden="true" />
                  <span className="text-sm font-medium text-slate-300">Step {index + 1}</span>
                </div>
                <h3 className="text-lg font-semibold text-white">{title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-slate-300">{desc}</p>
              </li>
            ))}
          </ol>
          <div className="mt-5 rounded-xl border border-blue-500/25 bg-blue-950/30 p-5">
            <div className="flex items-start gap-3">
              <Bot className="mt-0.5 h-6 w-6 shrink-0 text-blue-300" aria-hidden="true" />
              <div>
                <h3 className="text-lg font-semibold">Specialized AI agents, one coordinated workflow</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-slate-300">
                  Agents for job description generation, resume evaluation, candidate matching and
                  interview evidence support individual steps. Recommendations help people make informed
                  decisions; they are not automatic hiring approvals.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className={`${sectionClass} border-t border-slate-800`} aria-labelledby="ways-to-work">
          <div className="mx-auto mb-8 max-w-3xl text-center">
            <h2 id="ways-to-work" className={headingClass}>Three ways to hire with HireGo AI</h2>
            <p className="mt-3 text-base leading-relaxed text-slate-300">
              Choose a managed recruitment service or use the platform and AI automation within your own team.
            </p>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {services.map(({ icon: Icon, title, desc, href, action }) => (
              <article key={title} className={`${cardClass} flex flex-col`}>
                <Icon className="mb-4 h-7 w-7 text-blue-300" aria-hidden="true" />
                <h3 className="text-xl font-semibold">{title}</h3>
                <p className="mt-3 flex-1 text-[15px] leading-relaxed text-slate-300">{desc}</p>
                <Link href={href} className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-blue-300 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-300">
                  {action} <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </Link>
              </article>
            ))}
          </div>
          <p className="mt-6 text-center text-[15px] leading-relaxed text-slate-300">
            Candidates can discover roles through our <Link href="/jobs" className="font-medium text-blue-300 underline underline-offset-4">job marketplace</Link> and build profiles that showcase their experience and skills.
          </p>
        </section>

        <section className={`${sectionClass} border-t border-slate-800`} aria-labelledby="who-we-serve">
          <div className="grid gap-8 lg:grid-cols-2 lg:items-start">
            <div>
              <h2 id="who-we-serve" className={headingClass}>Built for hiring across industries</h2>
              <p className="mt-4 text-base leading-relaxed text-slate-300">
                From frontline and support roles to experienced specialists, technical teams and business
                leaders, HireGo AI is designed for different hiring needs — not just software engineers.
              </p>
              <ul className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {industries.map((industry) => (
                  <li key={industry} className="flex items-start gap-2 text-[15px] text-slate-200">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" aria-hidden="true" />
                    {industry}
                  </li>
                ))}
              </ul>
            </div>
            <div className={cardClass}>
              <Globe className="mb-4 h-7 w-7 text-blue-300" aria-hidden="true" />
              <h2 className="text-2xl font-bold tracking-tight">A global vision</h2>
              <p className="mt-3 text-[15px] leading-relaxed text-slate-300">
                We are building for a worldwide market, starting in India and exploring international
                employer and candidate needs.
              </p>
              <h3 className="mt-5 text-sm font-semibold text-slate-200">Target markets</h3>
              <ul className="mt-3 flex flex-wrap gap-2">
                {targetMarkets.map((market) => (
                  <li key={market} className="rounded-lg border border-slate-700 bg-slate-950/60 px-3 py-2 text-sm text-slate-200">{market}</li>
                ))}
              </ul>
              <p className="mt-4 text-sm leading-relaxed text-slate-400">
                International service availability depends on the hiring requirement and applicable local rules.
              </p>
            </div>
          </div>
        </section>

        <section className={`${sectionClass} border-t border-slate-800`} aria-labelledby="trust">
          <div className="grid gap-6 lg:grid-cols-2 lg:items-start">
            <div>
              <h2 id="trust" className={headingClass}>Human decisions. Responsible AI.</h2>
              <p className="mt-4 text-base leading-relaxed text-slate-300">
                Recruitment affects real people. Our approach uses AI to assist with job-relevant
                evidence and coordination while keeping selection and hiring authority with employers.
              </p>
            </div>
            <div className={cardClass}>
              <ShieldCheck className="mb-3 h-7 w-7 text-emerald-400" aria-hidden="true" />
              <h3 className="text-lg font-semibold">Candidate information and access</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-slate-300">
                Our privacy approach covers candidate profiles, video resumes, assessments, interviews
                and AI-assisted processing. Read how information is handled and what choices are available.
              </p>
              <Link href="/privacy" className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-blue-300 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-300">
                Read our privacy policy <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>

        <section className={`${sectionClass} border-t border-slate-800`} aria-labelledby="leadership">
          <h2 id="leadership" className={headingClass}>Our founders</h2>
          <p className="mt-3 max-w-3xl text-base leading-relaxed text-slate-300">
            Built by people with experience in recruitment and business operations.
          </p>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {leadership.map((person) => (
              <article key={person.name} className={cardClass}>
                <h3 className="text-xl font-semibold text-white">{person.name}</h3>
                <p className="mt-1 text-sm font-medium text-blue-300">{person.role}</p>
                <p className="mt-2 text-[15px] text-slate-300">{person.detail}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="relative mx-auto max-w-6xl px-5 pb-14 sm:px-8 sm:pb-20">
          <div className="rounded-2xl border border-blue-500/30 bg-gradient-to-br from-blue-950/45 to-slate-950 p-6 text-center sm:p-10">
            <h2 className={headingClass}>Let’s build your next hiring pipeline.</h2>
            <p className="mx-auto mt-3 max-w-2xl text-base leading-relaxed text-slate-300">
              Tell us which roles you need to fill and explore the right combination of managed hiring,
              platform access and AI workflow automation.
            </p>
            <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link href="/contact" className={primaryButtonClass}>
                Talk to us <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link href="/services" className={secondaryButtonClass}>Explore services</Link>
            </div>
          </div>
        </section>

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify([
              {
                "@context": "https://schema.org",
                "@type": "BreadcrumbList",
                itemListElement: [
                  { "@type": "ListItem", position: 1, name: "Home", item: "https://www.hiregoai.com" },
                  { "@type": "ListItem", position: 2, name: "About Us", item: "https://www.hiregoai.com/about" },
                ],
              },
              {
                "@context": "https://schema.org",
                "@type": "Organization",
                name: "HireGo AI",
                url: "https://www.hiregoai.com",
                logo: "https://www.hiregoai.com/marketing/hirego-logo-hd.png",
                description,
              },
            ]),
          }}
        />
      </div>
    </MarketingShell>
  );
}
