import Link from "next/link";
import { ArrowRight, CalendarDays, CheckCircle2, ClipboardCheck, Clock, FileCheck2, Handshake, ShieldCheck, Users, Video, Zap, type LucideIcon } from "lucide-react";
import styles from "./PricingServiceShowcase.module.css";

type Feature = { title: string; description: string; icon: LucideIcon; tone: "blue" | "green" | "gold" | "red" };
type Step = { title: string; description: string; icon: LucideIcon };
type Action = { label: string; href: string; primary?: boolean };

const copilotFeatures: Feature[] = [
  { title: "Auto-Sourcing & Signals", description: "Automatically analyzes applicants against job criteria, highlighting verified skill evidence without manual resume parsing.", icon: Zap, tone: "blue" },
  { title: "Autonomous Scheduling", description: "Collects interviewer availability, syncs calendars, and sends candidate confirmation reminders with zero back-and-forth emails.", icon: CalendarDays, tone: "red" },
  { title: "Assessment Routing", description: "Dispatches role-relevant MCQ tests and video interview prompts, compiling proctoring integrity scores for fast review.", icon: ClipboardCheck, tone: "green" },
  { title: "Human in the Loop", description: "Never rejects or selects candidates automatically. Final hiring decisions and offers remain strictly under human authorization.", icon: ShieldCheck, tone: "gold" },
];

const managedFeatures: Feature[] = [
  { title: "Zero Financial Risk", description: "Never pay for software licenses or inactive job postings. You pay strictly upon the successful joining of your chosen candidate.", icon: CheckCircle2, tone: "gold" },
  { title: "Pre-Vetted Video Resumes", description: "Review recorded video communication responses and role-aligned test scores before dedicating interviewer hours.", icon: Video, tone: "blue" },
  { title: "Delivered in Minutes", description: "Our autonomous OS matches pre-screened software engineers with video resumes and proctored code in just minutes.", icon: Clock, tone: "green" },
  { title: "Free Replacement Warranty", description: "Enjoy complete peace of mind with 45 to 90 days replacement warranty if a candidate departs within the warranty window.", icon: Handshake, tone: "red" },
];

const copilotSteps: Step[] = [
  { title: "Source & prioritize", description: "Match applicants to role requirements.", icon: Users },
  { title: "Route assessments", description: "Coordinate role-specific skill checks.", icon: ClipboardCheck },
  { title: "Coordinate interviews", description: "Sync availability and send reminders.", icon: CalendarDays },
  { title: "Human review & decision", description: "Company HR decides the next step.", icon: ShieldCheck },
];

const managedSteps: Step[] = [
  { title: "Role Requirement Sourced", description: "HireGo talent sourcers activate active/passive pools.", icon: Users },
  { title: "Video Resumes & Pre-Screening", description: "Verified communication, tests & tech evidence.", icon: Video },
  { title: "Company HR Conducts Interviews", description: "Your hiring manager interviews and decides.", icon: CalendarDays },
  { title: "Candidate Joins & Fee Triggered", description: "45–90 day replacement warranty begins.", icon: FileCheck2 },
];

function FeatureCard({ feature }: { feature: Feature }) {
  const Icon = feature.icon;
  return (
    <article className={styles.featureCard} data-tone={feature.tone}>
      <div className={styles.featureHeader}>
        <span className={styles.icon} aria-hidden="true"><Icon size={21} strokeWidth={2.1} /></span>
        <h3>{feature.title}</h3>
      </div>
      <p>{feature.description}</p>
    </article>
  );
}

function WorkflowPanel({ managed }: { managed: boolean }) {
  const steps = managed ? managedSteps : copilotSteps;
  return (
    <aside className={styles.workflow} aria-label={managed ? "Managed hiring workflow" : "Co-Pilot workflow"}>
      <div className={styles.workflowHeader}>
        <div className={styles.workflowBrand}>
          <img src="/marketing/hirego-logo-hd.png" alt="" width={58} height={20} />
          <h3>{managed ? "Managed Hiring Operations" : "HireGo Co-Pilot Control"}</h3>
        </div>
        <span className={styles.status}>{managed ? "Pay on joining" : "Workflow overview"}</span>
      </div>
      <ol className={styles.steps}>
        {steps.map((step, index) => {
          const Icon = step.icon;
          return (
            <li key={step.title} className={styles.step} data-highlight={index === (managed ? 2 : 3) ? "true" : undefined}>
              <span className={styles.stepIcon} aria-hidden="true"><Icon size={18} /></span>
              <div>
                <h4>{step.title}</h4>
                <p>{step.description}</p>
              </div>
              <span className={styles.stepNumber} aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
            </li>
          );
        })}
      </ol>
      <div className={styles.workflowFooter}>
        <ShieldCheck size={17} aria-hidden="true" />
        <span>{managed ? "Zero upfront cost · Free replacement warranty" : "Human authorization required · Company HR decides"}</span>
      </div>
    </aside>
  );
}

function Showcase({ managed }: { managed: boolean }) {
  const actions: Action[] = managed ? [
    { label: "Submit Role for Managed Hiring", href: "/employer/managed-hiring/request", primary: true },
    { label: "Read Pay-Per-Hire Terms", href: "/pay-per-hire" },
    { label: "Talk to a Talent Partner", href: "/contact?topic=managed-hiring" },
  ] : [
    { label: "Explore AI Hiring Co-Pilot", href: "/ai-hiring-copilot", primary: true },
    { label: "View Platform Features", href: "/features" },
  ];
  const titleId = managed ? "managed-hiring-showcase" : "copilot-showcase";
  return (
    <section className={styles.showcase} data-service={managed ? "managed" : "copilot"} aria-labelledby={titleId}>
      <header className={styles.header}>
        <span className={styles.eyebrow}>{managed ? "Managed recruitment · Pay per hire" : "AI software product · Recruiting automation"}</span>
        <h2 id={titleId}>{managed ? "Managed Hiring: Don’t Want to Manage Software? We Deliver the Entire Hire." : "AI Hiring Co-Pilot: Put Repetitive Hiring Operations on Autopilot."}</h2>
        {managed ? (
          <p>If your founding or leadership team does not have the bandwidth to source, screen, and coordinate interviews, <strong>HireGo Managed Hiring</strong> takes over the operational heavy lifting. Our talent partners handle discovery, vetting, video resumes, and candidate coordination. <strong className={styles.accent}>Your company HR conducts the final interviews and makes the hiring decision.</strong> You pay strictly when your chosen candidate joins.</p>
        ) : (
          <p>Recruiting teams spend up to 70% of their week chasing updates, checking candidate status, and scheduling interviews. <strong>AI Hiring Co-Pilot</strong> executes these permitted operations autonomously—organizing candidates, routing skill assessments, and scheduling rounds while keeping consequential hiring decisions strictly in your hands.</p>
        )}
      </header>
      <div className={styles.body}>
        <div className={styles.featureGrid}>
          {(managed ? managedFeatures : copilotFeatures).map((feature) => <FeatureCard key={feature.title} feature={feature} />)}
        </div>
        <WorkflowPanel managed={managed} />
      </div>
      <footer className={styles.actions}>
        <div className={styles.actionLinks}>
          {actions.map((action) => (
            <Link key={action.href} href={action.href} className={action.primary ? styles.primaryAction : styles.secondaryAction}>
              {action.label} {action.primary && <ArrowRight size={16} aria-hidden="true" />}
            </Link>
          ))}
        </div>
        {!managed && <span className={styles.price}>Add-on available at <strong>₹499</strong> / role</span>}
      </footer>
    </section>
  );
}

export default function PricingServiceShowcase() {
  return (<><Showcase managed={false} /><Showcase managed /></>);
}
