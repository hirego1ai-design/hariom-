import type { Metadata } from "next";
import Link from "next/link";
import MarketingShell from "@/components/marketing/MarketingShell";
import { marketingMetadata } from "@/lib/marketingMetadata";
import AboutExperience from "./AboutExperience";
import styles from "./about.module.css";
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

const brandAccents = ["blue", "red", "yellow", "green"] as const;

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
    accent: "green",
    title: "Managed Hiring",
    desc: "End-to-end recruitment delivery for employers. Pay for successful hires under agreed commercial terms.",
    href: "/pay-per-hire",
    action: "Explore Managed Hiring",
  },
  {
    icon: Layers,
    accent: "blue",
    title: "Hiring Platform",
    desc: "Subscription-based access to job posting, candidate discovery, hiring pipelines and recruiter tools.",
    href: "/pricing",
    action: "Explore platform plans",
  },
  {
    icon: Bot,
    accent: "yellow",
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
const cardClass = `${styles.card} rounded-2xl p-5 sm:p-6`;
const primaryButtonClass =
  `${styles.primaryButton} inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-300 sm:w-auto`;
const secondaryButtonClass =
  `${styles.secondaryButton} inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl border px-6 py-3 text-sm font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-300 sm:w-auto`;

export default function AboutPage() {
  return (
    <MarketingShell>
      <AboutExperience className={styles.experience}>
        <section data-interactive-hero="true" className={`${styles.hero} relative mx-auto max-w-6xl px-5 pb-12 pt-8 text-center sm:px-8 sm:pb-16 sm:pt-12`}>
          <p className={`${styles.heroLabel} mb-5 flex flex-wrap items-center justify-center gap-2 text-xs font-semibold uppercase tracking-wide`}>
            <Globe className="h-4 w-4 shrink-0" aria-hidden="true" />
            Global autonomous Hiring Operating System
          </p>
          <h1 className="mx-auto max-w-5xl text-[clamp(2rem,4vw,3.25rem)] font-extrabold leading-[1.12] tracking-tight">
            Not another job portal.
            <span className={`${styles.heroTitle} mt-2 block`}>The operating system for modern hiring.</span>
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
          <div className="mx-auto mt-9 flex max-w-4xl flex-wrap items-center justify-center gap-3 pt-2 text-sm">
            <span data-accent="blue" className={`${styles.trustItem} flex items-center gap-3`}><span className={`${styles.iconTile} ${styles.smallIcon}`} aria-hidden="true"><Layers /></span> Connected workflows</span>
            <span data-accent="yellow" className={`${styles.trustItem} flex items-center gap-3`}><span className={`${styles.iconTile} ${styles.smallIcon}`} aria-hidden="true"><Clock /></span> Less manual coordination</span>
            <span data-accent="green" className={`${styles.trustItem} flex items-center gap-3`}><span className={`${styles.iconTile} ${styles.smallIcon}`} aria-hidden="true"><ShieldCheck /></span> Human hiring decisions</span>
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
            <div className={`${styles.comparisonPanel} grid gap-4 rounded-2xl p-4 sm:p-5`}>
              <div data-tilt-card="true" data-accent="red" className={`${styles.card} rounded-xl p-4`}>
                <h3 className="flex items-center gap-3 text-lg font-semibold text-white">
                  <span className={`${styles.iconTile} ${styles.smallIcon}`} aria-hidden="true"><Layers /></span>
                  Fragmented recruitment
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">
                  Separate job boards, screening tools, assessment platforms and scheduling apps.
                </p>
              </div>
              <div data-tilt-card="true" data-accent="green" className={`${styles.card} rounded-xl p-4`}>
                <h3 className="flex items-center gap-3 text-lg font-semibold text-white">
                  <span className={`${styles.iconTile} ${styles.smallIcon}`} aria-hidden="true"><CheckCircle2 /></span> HireGo Hiring OS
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
              <li key={title} data-tilt-card="true" data-accent={brandAccents[index]} className={cardClass}>
                <div className="mb-5 flex items-center justify-between gap-3">
                  <span className={styles.iconTile} aria-hidden="true"><Icon /></span>
                  <span className={`${styles.stepLabel} text-xs font-medium`}>Step {index + 1}</span>
                </div>
                <h3 className="text-lg font-semibold text-white">{title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-slate-300">{desc}</p>
              </li>
            ))}
          </ol>
          <div data-tilt-card="true" data-accent="blue" className={`${styles.card} mt-5 rounded-xl p-5`}>
            <div className="flex flex-col items-start gap-4 sm:flex-row">
              <span className={styles.iconTile} aria-hidden="true"><Bot /></span>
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
            {services.map(({ icon: Icon, accent, title, desc, href, action }) => (
              <article key={title} data-tilt-card="true" data-accent={accent} className={`${cardClass} flex flex-col`}>
                <span className={`${styles.iconTile} mb-5`} aria-hidden="true"><Icon /></span>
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
                {industries.map((industry, index) => (
                  <li key={industry} data-accent={brandAccents[index % brandAccents.length]} className="flex items-start gap-2 text-[15px] text-slate-200">
                    <CheckCircle2 className={`${styles.industryIcon} mt-0.5 h-4 w-4 shrink-0`} aria-hidden="true" />
                    {industry}
                  </li>
                ))}
              </ul>
            </div>
            <div data-tilt-card="true" data-accent="blue" className={cardClass}>
              <span className={`${styles.iconTile} mb-5`} aria-hidden="true"><Globe /></span>
              <h2 className="text-2xl font-bold tracking-tight">A global vision</h2>
              <p className="mt-3 text-[15px] leading-relaxed text-slate-300">
                We are building for a worldwide market, starting in India and exploring international
                employer and candidate needs.
              </p>
              <h3 className="mt-5 text-sm font-semibold text-slate-200">Target markets</h3>
              <ul className="mt-3 flex flex-wrap gap-2">
                {targetMarkets.map((market, index) => (
                  <li key={market} data-accent={brandAccents[index % brandAccents.length]} className={`${styles.marketChip} rounded-lg border px-3 py-2 text-sm`}>{market}</li>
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
            <div data-tilt-card="true" data-accent="green" className={cardClass}>
              <span className={`${styles.iconTile} mb-5`} aria-hidden="true"><ShieldCheck /></span>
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
            {leadership.map((person, index) => (
              <article key={person.name} data-tilt-card="true" data-accent={index === 0 ? "blue" : "red"} className={`${cardClass} flex items-start gap-4`}>
                <span className={styles.iconTile} aria-hidden="true">{index === 0 ? <Users /> : <Building2 />}</span>
                <div>
                  <h3 className="text-xl font-semibold text-white">{person.name}</h3>
                  <p className={`${styles.accentText} mt-1 text-sm font-medium`}>{person.role}</p>
                  <p className="mt-2 text-[15px] text-slate-300">{person.detail}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="relative mx-auto max-w-6xl px-5 pb-14 sm:px-8 sm:pb-20">
          <div data-accent="blue" data-tilt-card="true" className={`${styles.cta} rounded-2xl p-6 text-center sm:p-10`}>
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
      </AboutExperience>
    </MarketingShell>
  );
}
