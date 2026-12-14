"use client";

import { useEffect, useState, type PointerEvent } from "react";
import Link from "next/link";
import { ShieldCheck, Sparkles, Briefcase, Clock, Users, ArrowRight, Zap, Award, CheckCircle2 } from "lucide-react";
import styles from "./EmployerPricingPreview.module.css";

type PricingTab = "subscriptions" | "managed";

type SubscriptionPlan = {
  id: string;
  name: string;
  description: string;
  price: number;
  currency: string;
  jobPostsQuota: number;
  jobValidityDays: number;
  marketingBenefits: string[];
  firstTimeOnly: boolean;
  copilotIncluded: boolean;
  copilotJobLimit: number;
  isFeatured: boolean;
  badgeText: string | null;
};

type CopilotConfig = {
  enabled: boolean;
  addonPrice: number;
  currency: string;
  addonJobLimit: number;
  title: string;
  description: string;
  badgeText?: string | null;
  benefits: string[];
};

type PricingData = { plans: SubscriptionPlan[]; copilotConfig: CopilotConfig | null };

const MANAGED_PLANS = [
  {
    name: "Standard Managed Hire",
    icon: Briefcase,
    tone: "blue",
    badge: "Starter / Growth",
    meta: "₹0 Upfront",
    description: "Sales, operations, and general roles.",
    price: "8.33%",
    unit: "of Annual CTC",
    priceNote: "(1 mo. gross)",
    warranty: "45-Day Free Replacement Warranty",
    payment: "Invoice Day 25 · Due in 30 Days",
    features: [
      "Pre-screened talent discovery in minutes",
      "Video resume & communication review",
      "Company HR coordinates & takes interviews",
      "Strict Net-30 payment schedule",
      "45-day full replacement guarantee",
    ],
    href: "/contact?topic=managed-hiring",
    action: "Submit Role",
  },
  {
    name: "Tech & Specialist Hire",
    icon: Zap,
    tone: "yellow",
    badge: "MOST POPULAR",
    meta: "Tech Roles",
    featured: true,
    description: "Engineers, PMs, Data & Tech Leads.",
    price: "10%",
    unit: "of Annual CTC",
    priceNote: "Pay on Joining",
    warranty: "60-Day Free Replacement Warranty",
    payment: "Invoice Day 25 · Due in 30 Days",
    features: [
      "Everything in Standard Managed Hire",
      "Specialized tech recruiter & code sandbox",
      "Video proctoring & integrity evidence report",
      "Strict 30-day payment term policy",
      "Notice period buyout & offer follow-up",
    ],
    href: "/contact?topic=tech-hiring",
    action: "Submit Tech Role",
  },
  {
    name: "Fixed Flat Charge Plan",
    icon: CheckCircle2,
    tone: "green",
    badge: "FLAT CHARGE",
    meta: "Cohort / Fixed Cap",
    description: "Predictable flat fee per hire, role-dependent.",
    price: "Flat Fee",
    unit: "Per Hire",
    priceNote: "(Discuss in meeting)",
    warranty: "45-Day Free Replacement Warranty",
    payment: "Invoice Day 25 · Due in 30 Days",
    features: [
      "Fixed flat fee immune to salary negotiation spikes",
      "Rate calibrated by role rarity & hiring volume",
      "HireGo team discusses & sets rate on 15-min call",
      "Strict 30-day payment term policy",
      "Full 45-day replacement protection guarantee",
    ],
    href: "/contact?topic=flat-charge-hiring",
    action: "Discuss Flat Charge",
  },
  {
    name: "Executive & Leadership",
    icon: Users,
    tone: "red",
    badge: "Leadership",
    meta: "CXO & VP",
    description: "VP, CTO, CXO, and C-Suite leaders.",
    price: "12.5%",
    unit: "of Annual CTC",
    priceNote: "(Milestone terms)",
    warranty: "90-Day Free Replacement Warranty",
    payment: "Strict 30-Day Payment Terms",
    features: [
      "Confidential executive mapping & headhunting",
      "In-depth background & reference checks",
      "Leadership competency & culture dossier",
      "Strict 30-day payment term policy",
      "Direct partner access with HireGo leadership",
    ],
    href: "/contact?topic=executive-search",
    action: "Discuss Search",
  },
];

const MANAGED_WORKFLOW = [
  "Role Calibrated",
  "Vetted Video & Sourcing in Minutes",
  "Company HR Interviews",
  "Join & Day 25 Invoice (Net 30)",
  "45–90 Day Warranty",
];

const SUBSCRIPTION_TONES = ["blue", "green", "yellow", "red"] as const;

function resetCard(event: PointerEvent<HTMLElement>) {
  const card = event.currentTarget;
  card.removeAttribute("data-pointer-active");
  card.style.removeProperty("--spot-x");
  card.style.removeProperty("--spot-y");
  card.style.removeProperty("--tilt-x");
  card.style.removeProperty("--tilt-y");
}

function moveCard(event: PointerEvent<HTMLElement>) {
  if (
    event.pointerType === "touch" ||
    !window.matchMedia("(hover: hover) and (pointer: fine)").matches ||
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  ) {
    resetCard(event);
    return;
  }
  const card = event.currentTarget;
  const bounds = card.getBoundingClientRect();
  if (!bounds.width || !bounds.height) return;
  const x = Math.max(0, Math.min(1, (event.clientX - bounds.left) / bounds.width));
  const y = Math.max(0, Math.min(1, (event.clientY - bounds.top) / bounds.height));
  card.style.setProperty("--spot-x", `${x * 100}%`);
  card.style.setProperty("--spot-y", `${y * 100}%`);
  card.style.setProperty("--tilt-x", `${(0.5 - y) * 6}deg`);
  card.style.setProperty("--tilt-y", `${(x - 0.5) * 6}deg`);
  card.setAttribute("data-pointer-active", "true");
}

const cardEffects = {
  onPointerMove: moveCard,
  onPointerLeave: resetCard,
  onPointerCancel: resetCard,
};

export default function EmployerPricingPreview({ defaultTab = "managed", hideTabs = false }: { defaultTab?: PricingTab; hideTabs?: boolean } = {}) {
  const [tab, setTab] = useState<PricingTab>(defaultTab);
  const [data, setData] = useState<PricingData | null>(null);
  const [pricingError, setPricingError] = useState(false);
  const [retryCount, setRetryCount] = useState(0);

  useEffect(() => {
    if (typeof window !== "undefined" && window.location.hash.includes("subscriptions")) {
      setTab("subscriptions");
    }

    let active = true;
    setPricingError(false);
    fetch("/api/public/employer-pricing", { cache: "no-store" })
      .then(async (response) => {
        const body = await response.json();
        if (!response.ok || !body.success || !Array.isArray(body.plans)) throw new Error("Pricing unavailable");
        if (active) setData(body);
      })
      .catch(() => {
        if (active) setPricingError(true);
      });
    return () => { active = false; };
  }, [retryCount]);

  const money = (amount: number, currency: string) =>
    new Intl.NumberFormat("en-IN", { style: "currency", currency, maximumFractionDigits: 0 }).format(amount);

  return (
    <div className={`${styles.root} space-y-6`}>
      {!hideTabs && (
        <div className={styles.tabs} role="group" aria-label="Choose a pricing model">
          <button type="button" data-tab="managed" aria-pressed={tab === "managed"} onClick={() => setTab("managed")} className={styles.tab}>
            <Sparkles size={17} aria-hidden="true" />
            <span>HireGo Managed Hiring</span>
            <span className={styles.tabBadge}>100% Pay on Joining</span>
          </button>
          <button type="button" data-tab="subscriptions" aria-pressed={tab === "subscriptions"} onClick={() => setTab("subscriptions")} className={styles.tab}>
            <Briefcase size={17} aria-hidden="true" />
            <span>Self-Serve Subscriptions</span>
          </button>
        </div>
      )}

      {tab === "managed" && (
        <section className="space-y-5" aria-label="Managed Hiring plans">
          <h2 className="sr-only">Managed Hiring plans</h2>
          <div className={styles.ribbon}>
            <div className={styles.ribbonLead}>
              <Award size={19} className="shrink-0" aria-hidden="true" />
              <span>100% Outcome-Based Recruitment · Pay Strictly When Candidate Joins</span>
            </div>
            <div className={styles.ribbonFacts}>
              <span><ShieldCheck size={16} className="shrink-0 text-emerald-300" aria-hidden="true" />45–90 Days Warranty</span>
              <span><Clock size={16} className="shrink-0 text-cyan-300" aria-hidden="true" />Shortlists in Minutes</span>
              <span className="font-semibold text-amber-200">Invoice Day 25 · Net 30 Terms (Delay Modifies Terms)</span>
            </div>
          </div>

          <div className={styles.managedGrid}>
            {MANAGED_PLANS.map(({ icon: Icon, ...plan }) => (
              <article key={plan.name} className={styles.planCard} data-tone={plan.tone} data-featured={plan.featured ? "true" : undefined} {...cardEffects}>
                <div className={styles.cardTop}>
                  <span className={styles.iconTile} aria-hidden="true"><Icon /></span>
                  <div className={styles.badges}>
                    <span className={styles.badge}>{plan.badge}</span>
                    <span className={styles.meta}>{plan.meta}</span>
                  </div>
                </div>
                <header className={styles.cardHeader}>
                  <h3>{plan.name}</h3>
                  <p className={styles.description}>{plan.description}</p>
                </header>

                <div className={styles.priceBand}>
                  <div className={styles.priceMain}>
                    <span className={styles.priceValue}>{plan.price}</span>
                    <span className={styles.priceUnit}>{plan.unit}</span>
                  </div>
                  <p className={styles.priceNote}>{plan.priceNote}</p>
                </div>

                <div className={styles.terms}>
                  <div className={styles.term}>
                    <ShieldCheck size={16} aria-hidden="true" />
                    <strong>{plan.warranty}</strong>
                  </div>
                  <div className={styles.term}>
                    <Clock size={16} aria-hidden="true" />
                    <span>{plan.payment}</span>
                  </div>
                </div>

                <ul className={styles.features}>
                  {plan.features.map((feature) => (
                    <li key={feature}>
                      <CheckCircle2 size={15} aria-hidden="true" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                <div className={styles.cardFooter}>
                  <Link href={plan.href} className={styles.action}>
                    {plan.action} <ArrowRight size={16} aria-hidden="true" />
                  </Link>
                  <Link href="/pay-per-hire" className={styles.termsLink}>Read terms →</Link>
                </div>
              </article>
            ))}
          </div>

          <div className={styles.workflow}>
            <div className={styles.workflowHeader}>
              <h3>How Managed Hiring Operates</h3>
              <Link href="/contact?topic=managed-hiring" className={styles.workflowLink}>Submit a Role →</Link>
            </div>
            <ol className={styles.workflowSteps}>
              {MANAGED_WORKFLOW.map((step, index) => (
                <li key={step}><span>{index + 1}</span><span>{step}</span></li>
              ))}
            </ol>
          </div>
        </section>
      )}

      {tab === "subscriptions" && (
        <section className="space-y-5" aria-label="Self-Serve Subscription plans">
          <h2 className="sr-only">Self-Serve Subscription plans</h2>
          <div className={styles.subscriptionIntro}>
            <div><h3>Choose your self-serve hiring package</h3><p>Post jobs, review applicants and run your own hiring process with HireGo AI.</p></div>
            <span><ShieldCheck size={17} aria-hidden="true" /> Exact rates and benefits from the live plan catalogue</span>
          </div>
          {pricingError ? <div role="alert" className={styles.workflow}>Subscription pricing is temporarily unavailable. <button type="button" className={styles.workflowLink} onClick={() => setRetryCount((count) => count + 1)}>Retry</button></div> : !data ? <p role="status" className={styles.workflow}>Loading current subscription plans…</p> : data.plans.length === 0 ? <p className={styles.workflow}>No self-serve plans are currently available.</p> : null}
          <div className={styles.subscriptionGrid}>
            {!pricingError && data?.plans.map((plan, index) => (
              <article key={plan.id} className={styles.planCard} data-tone={plan.isFeatured ? "yellow" : SUBSCRIPTION_TONES[index % SUBSCRIPTION_TONES.length]} data-featured={plan.isFeatured ? "true" : undefined} {...cardEffects}>
                <div className={styles.cardTop}>
                  <span className={styles.iconTile} aria-hidden="true">{plan.firstTimeOnly ? <Sparkles /> : plan.isFeatured ? <Users /> : <Briefcase />}</span>
                  <div className={styles.badges}>
                    {plan.badgeText && <span className={styles.badge}>{plan.badgeText}</span>}
                    <span className={styles.meta}>{plan.firstTimeOnly ? "First-time employers only" : `${plan.jobValidityDays} days per job`}</span>
                  </div>
                </div>
                <header className={styles.cardHeader}>
                  <h3>{plan.name}</h3>
                  <p className={styles.description}>{plan.description}</p>
                </header>
                <div className={styles.priceBand}>
                  <div className={styles.priceMain}>
                    <span className={styles.priceValue}>{money(plan.price, plan.currency)}</span>
                  </div>
                  <p className={styles.priceNote}>{plan.jobPostsQuota} job post{plan.jobPostsQuota === 1 ? "" : "s"} · {plan.jobValidityDays}-day validity per job</p>
                </div>
                <h4 className={styles.featureHeading}>Included features</h4>
                <ul className={styles.features}>
                  {(plan.marketingBenefits || []).map((benefit, benefitIndex) => (
                    <li key={`${benefitIndex}-${benefit}`}><CheckCircle2 size={15} aria-hidden="true" /><span>{benefit}</span></li>
                  ))}
                </ul>
                <div className={styles.cardFooter}>
                  <Link href={`/register/employer?plan=${encodeURIComponent(plan.id)}`} className={styles.action}>
                    {plan.firstTimeOnly && plan.price === 0 ? "Start Free Trial" : "Create Employer Account"} <ArrowRight size={16} aria-hidden="true" />
                  </Link>
                  <Link href={`/employer/subscriptions?planId=${encodeURIComponent(plan.id)}`} className={styles.termsLink}>
                    Existing employer? View plans →
                  </Link>
                </div>
              </article>
            ))}
          </div>

          {!pricingError && data?.copilotConfig && data.copilotConfig.enabled && (
            <div className={styles.planCard} data-tone="blue" {...cardEffects}>
              <div className={styles.addon}>
                <div className={styles.addonCopy}>
                  <div className="mb-3 flex items-center gap-3">
                    <span className={styles.iconTile} aria-hidden="true"><Zap /></span>
                    <span className={styles.badge}>{data.copilotConfig.badgeText || "Recommended Add-On"}</span>
                  </div>
                  <h3 className="text-lg font-bold text-white">{data.copilotConfig.title || "Add HireGo AI Co-Pilot"}</h3>
                  <p className={styles.description}>{data.copilotConfig.description}</p>
                  <ul className={styles.features}>{data.copilotConfig.benefits.map((benefit, index) => <li key={`${index}-${benefit}`}><CheckCircle2 size={15} aria-hidden="true" /><span>{benefit}</span></li>)}</ul>
                </div>
                <div className={styles.addonPrice}>
                  <div className={styles.priceValue}>{money(data.copilotConfig.addonPrice, data.copilotConfig.currency)}</div>
                  <div className={styles.priceNote}>{data.copilotConfig.addonJobLimit} role{data.copilotConfig.addonJobLimit === 1 ? "" : "s"}</div>
                  <Link href="/ai-hiring-copilot" className={`${styles.action} mt-3`}>
                    Add Co-Pilot <ArrowRight size={16} aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          )}
        </section>
      )}
    </div>
  );
}
