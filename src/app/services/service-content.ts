import { ShieldCheck, Bot, Video, CheckCircle2, Calendar, Code2, Award, Send, UserCheck } from "lucide-react";

export const enterpriseServices = [
  {
    tier: "Tier 01",
    name: "HireGo Managed Hiring",
    badge: "MOST POPULAR FOR MNCS · ZERO RISK",
    cardClass: "card-3d-blue",
    headline: "Full-Funnel Recruitment, Strictly Pay on Joining",
    tagline: "The primary choice for Global MNCs and tech leaders who want verified hires without agency overhead.",
    description:
      "HireGo executes the entire operational pipeline: autonomous sourcing, video resume screening, proctored code benchmarks, and calendar dispatch with secure interview transfer. Your company HR conducts final interviews, selects or rejects candidates, and shares feedback. You pay strictly when the candidate joins your payroll.",
    pricing: "100% Contingent · ₹0 Advance · Pay Only on Joining",
    warranty: "30 to 90 Days Free Replacement Guarantee",
    features: [
      "₹0 Upfront Retainer — 100% Contingent on Joining",
      "Calibrated 3-5 Candidate Shortlist in Minutes",
      "Verified Video Resumes & Proctored Coding Dossiers",
      "Company HR Conducts Final Interviews & Retains Decision",
      "Secure Interview Transfer System with Zero Middleman Interference",
      "Full 30-90 Days Free Replacement Protection",
    ],
    ctaText: "Engage Managed Hiring",
    ctaLink: "/contact",
    primary: true,
  },
  {
    tier: "Tier 02",
    name: "AI Hiring Co-Pilot",
    badge: "ENTERPRISE SOFTWARE OS · RECURRING",
    cardClass: "card-3d",
    headline: "Autonomous Operations Layer for In-House Talent Teams",
    tagline: "Best for high-growth tech teams wanting continuous autonomous sourcing and pre-screening.",
    description:
      "Deploy HireGo's proprietary intelligence architecture directly into your existing recruiting workflows. Automate multi-channel talent discovery, video resume collection, server-side MCQ & coding tests, and round-robin interviewer calendar dispatch.",
    pricing: "Subscription & Usage-Based Pricing",
    warranty: "Continuous Software Updates & Enterprise SLA",
    features: [
      "Autonomous Multi-Channel Talent Discovery Engine",
      "Custom 2-Minute Video Resume Screening Workflows",
      "Server-Side MCQ & Anti-Cheat Coding Sandbox",
      "Zero-Clash Multi-Calendar Round-Robin Dispatcher",
      "Automated Context Dossier & Scorecard Delivery",
      "Enterprise ATS & Calendar Integrations",
    ],
    ctaText: "Explore Software Plans & Pricing",
    ctaLink: "/pricing",
    primary: false,
  },
  {
    tier: "Tier 03",
    name: "Executive & Leadership Search",
    badge: "CONFIDENTIAL SEARCH · CXO & VP",
    cardClass: "card-3d-amber",
    headline: "Discreet Search for C-Suite, VP & Principal Tech Leaders",
    tagline: "Best for confidential executive appointments, VP Engineering, CTO, and Principal Architect hires.",
    description:
      "High-touch, discreet talent mapping for mission-critical engineering leaders and C-suite talent. Backed by extensive industry networks, competitive market intelligence, deep reference backchanneling, and customized leadership scorecards.",
    pricing: "Custom Milestone / Retained Terms",
    warranty: "Executive Onboarding Advisory & Extended Guarantee",
    features: [
      "Confidential Market Mapping & Discreet Headhunting",
      "Deep Technical & Cultural Fit Due Diligence",
      "Backchannel Peer & Leadership Reference Verification",
      "Executive Compensation & Equity Benchmarking",
      "Board-Level Scorecard Alignment & Dossiers",
      "Dedicated Executive Managing Partner",
    ],
    ctaText: "Initiate Executive Search",
    ctaLink: "/contact",
    primary: false,
  },
];

export const osKernels = [
  {
    id: "K-01",
    title: "Intelligent Sourcing Kernel",
    badge: "AUTONOMOUS DISCOVERY",
    desc: "Scours verified technical talent networks, cross-referencing active GitHub repositories, LinkedIn footprints, open-source commits, and verified tech stacks. Delivers active candidates matching exact compensation and notice criteria.",
    icon: Bot,
    accent: "text-blue-400",
    border: "border-blue-500/20",
  },
  {
    id: "K-02",
    title: "Video Resume & Proof-of-Work Kernel",
    badge: "AUTHENTIC VERIFICATION",
    desc: "Replaces unverified 3-page PDFs with 2-minute video demonstrations of real engineering solutions. Dual-camera & screen integrity proctoring ensures authenticity before scheduling any human interview.",
    icon: Video,
    accent: "text-emerald-400",
    border: "border-emerald-500/20",
  },
  {
    id: "K-03",
    title: "Calibrated Assessment & Sandbox Kernel",
    badge: "SERVER-SIDE EVALUATION",
    desc: "Role-tailored MCQ and runtime code execution sandbox. Evaluates algorithmic complexity, memory allocation, edge-case coverage, and production design patterns with zero human intervention required.",
    icon: Code2,
    accent: "text-cyan-400",
    border: "border-cyan-500/20",
  },
  {
    id: "K-04",
    title: "Zero-Clash Calendar & Governance Kernel",
    badge: "ORCHESTRATION DESK",
    desc: "Intelligent round-robin interviewer calendar dispatch across global time zones. Automates video room generation, dispatches candidate reminders via WhatsApp/SMS, and consolidates structured scorecards for final HR review.",
    icon: Calendar,
    accent: "text-purple-400",
    border: "border-purple-500/20",
  },
];

export const deliveryPipeline = [
  {
    step: "01",
    title: "Role Calibration & Rubric",
    desc: "We define target tech stack depth, compensation boundaries, assessment rubrics, and interview stages with your engineering leadership.",
    actor: "Employer + HireGo",
  },
  {
    step: "02",
    title: "Autonomous Talent Discovery",
    desc: "HireGo's sourcing engine identifies matching candidates from approved pools and engages them with calibrated role briefs.",
    actor: "HireGo AI Sourcing Kernel",
  },
  {
    step: "03",
    title: "Video Resume & Coding Proof",
    desc: "Candidates submit 2-minute video responses and proctored technical benchmarks evaluated server-side.",
    actor: "HireGo Verification Engine",
  },
  {
    step: "04",
    title: "Company HR Final Interviews",
    desc: "Your hiring team receives a ranked 3D candidate dossier and conducts all final interviews. You retain 100% hiring authority.",
    actor: "Company HR & Hiring Managers",
    highlight: true,
  },
  {
    step: "05",
    title: "Offer, Joining & 90-Day Warranty",
    desc: "Candidate accepts and joins your team. On Managed Hiring, fees trigger strictly upon physical joining date backed by 30-90 days warranty.",
    actor: "Successful Placement",
  },
];

export const hiregoWorkflowSteps = [
  {
    number: "01",
    name: "Autonomous Talent Sourcing",
    tagline: "Zero Keyword Guesswork",
    desc: "AI identifies passive & active engineers across verified GitHub, LinkedIn, and real open-source technical footprints.",
    icon: Bot,
    color: "from-blue-500/20 to-blue-600/5",
    border: "border-blue-500/30",
    accent: "text-blue-400",
  },
  {
    number: "02",
    name: "Video Resume & Skills Screening",
    tagline: "Authentic Pre-Screening",
    desc: "Candidates record 2-minute technical demonstrations. Speech-to-context AI checks communication and domain depth.",
    icon: Video,
    color: "from-emerald-500/20 to-emerald-600/5",
    border: "border-emerald-500/30",
    accent: "text-emerald-400",
  },
  {
    number: "03",
    name: "Proctored Anti-Cheat Testing",
    tagline: "Bank-Grade Proctoring",
    desc: "Sandboxed algorithmic & MCQ tests with dual-camera monitoring, tab tracking, and code runtime verification.",
    icon: ShieldCheck,
    color: "from-cyan-500/20 to-cyan-600/5",
    border: "border-cyan-500/30",
    accent: "text-cyan-400",
  },
  {
    number: "04",
    name: "Zero-Clash Interview Scheduling",
    tagline: "Automated Orchestration",
    desc: "Coordinates interviewer availability, provisions secure Google Meet/Teams rooms, and sends candidate reminders.",
    icon: Calendar,
    color: "from-purple-500/20 to-purple-600/5",
    border: "border-purple-500/30",
    accent: "text-purple-400",
  },
  {
    number: "05",
    name: "Secure Interview Transfer System",
    tagline: "Context Handed to Employer",
    desc: "Transfers the verified candidate, dossier, recorded video proof, and calibrated questions directly into employer hands.",
    icon: Send,
    color: "from-amber-500/20 to-amber-600/5",
    border: "border-amber-500/30",
    accent: "text-amber-400",
  },
];

export const employerResponsibilitySteps = [
  {
    title: "1. Only Company HR & Leads Conduct Interview",
    desc: "No third-party recruiters or middlemen in the meeting. Your internal engineering leads and HR hold the direct conversation.",
    icon: UserCheck,
  },
  {
    title: "2. Sole Selection & Rejection Authority",
    desc: "Your team makes the final call. HireGo never forces candidates or makes automated hiring decisions on your behalf.",
    icon: Award,
  },
  {
    title: "3. Share Feedback & Close the Loop",
    desc: "Submit your decision with one click. Selected candidates move to offer & joining; rejected roles get refreshed candidates immediately.",
    icon: CheckCircle2,
  },
];

export const mncPillars = [
  {
    title: "₹0 Upfront Risk & 100% Contingent",
    desc: "Large MNCs cannot risk budget on unproven agency retainers. You pay strictly when the candidate physically joins your payroll.",
    highlight: "CFO & Procurement Friendly",
  },
  {
    title: "Zero Recruiter & Manager Burnout",
    desc: "Engineering managers at MNCs save 90% of screening time. They only interview the top 2-3 pre-vetted, proctored candidates.",
    highlight: "Top 0.5% Pre-Screened Only",
  },
  {
    title: "Full Proctoring & Enterprise Security",
    desc: "Bank-grade anti-cheat proctoring, dual-cam verification, runtime code execution, and enterprise NDA security standard.",
    highlight: "Enterprise Compliance",
  },
  {
    title: "30 to 90 Days Free Replacement",
    desc: "Every single placement is backed by a full replacement warranty. If a hire leaves within 30-90 days, we replace at zero fee.",
    highlight: "Full Retention Insurance",
  },
];

export const comparisonData = [
  {
    dimension: "Candidate Sourcing",
    hirego: "Autonomous AI Discovery Across GitHub & Tech Networks",
    agency: "Manual LinkedIn Message Spamming",
    jobBoards: "Waiting for Influx of Random Applicants",
  },
  {
    dimension: "Technical Pre-Screening",
    hirego: "Verified Video Resumes + Anti-Cheat Proctored Code",
    agency: "Unverified Keyword Matching on PDF Resumes",
    jobBoards: "Raw Unverified Resumes with Zero Context",
  },
  {
    dimension: "Interview Operations",
    hirego: "Secure Interview Transfer System · ONLY Employer Interviews",
    agency: "Commission-Driven Agency Broker Pushiness",
    jobBoards: "Complete Manual Scheduling Burden on In-House HR",
  },
  {
    dimension: "Selection & Rejection",
    hirego: "100% Employer Decision Authority (Zero Automated Rejections)",
    agency: "Heavy Sales Pressure to Close Quick Deals",
    jobBoards: "Manual Sifting & Overwhelming Pipeline Chaos",
  },
  {
    dimension: "Commercial Risk (MNC Preferred)",
    hirego: "₹0 Upfront · Strictly Pay on Joining · 30-90 Days Warranty",
    agency: "Hefty Upfront Retainers & Rigid Commissions",
    jobBoards: "Expensive Non-Refundable Job Slot Upfront Fees",
  },
];
