"use client";

import React, { useState } from "react";
import Link from "next/link";

export type RoleDomainKey = "tech" | "ops" | "growth" | "people";
export type CompModelKey = "cash" | "equity";

interface TalentPassportMasterProps {
  initialDomain?: RoleDomainKey;
  mode?: "employer" | "public";
  candidateName?: string;
  candidateTitle?: string;
}

export default function TalentPassportMaster({
  initialDomain = "tech",
  mode: initialMode = "employer",
  candidateName = "Vikram Aditya",
  candidateTitle = "Principal Distributed Systems Architect",
}: TalentPassportMasterProps) {
  const [currentDomain, setCurrentDomain] = useState<RoleDomainKey>(initialDomain);
  const [currentCompModel, setCurrentCompModel] = useState<CompModelKey>("cash");
  const [viewerMode, setViewerMode] = useState<"employer" | "public">(initialMode);
  const [responsiveView, setResponsiveView] = useState<"desktop" | "mobile">("desktop");
  const [codeModalOpen, setCodeModalOpen] = useState(false);
  const [codeTab, setCodeTab] = useState<"go" | "race" | "bench">("go");
  const [actionModal, setActionModal] = useState<{ open: boolean; title: string; body: string; confirmText: string; btnColor: string } | null>(null);

  // Role Lens Data
  const DOMAIN_DATA = {
    tech: {
      roleTitle: "Staff Systems Architect (L6)",
      roleTag: "STAFF L6",
      tagColor: "bg-[#2563EB]",
      headline: `${candidateTitle} • Ex-Zepto, Swiggy Core`,
      bio: "Designed and scaled Zepto's order-dispatch orchestration pipeline from 10K to 480K peak RPM with sub-45ms P99 latency in Go & Kafka. Expert in distributed consensus (Raft), PostgreSQL sharding, and high-concurrency event brokers.",
      badges: ["🏆 Top 1% Go Systems Architect", "🛡️ Zero Security Flaws (2025 Audit)", "⚡ 480K QPS Production Proven"],
      radarLensText: "TECH ARCHITECT LENS • EVIDENCE-BASED",
      radarScore: 98.4,
      radarPolygon: "100,22 174,58 144,132 56,131 29,59",
      radarDimensions: [
        { title: "1. Distributed Systems & Concurrency", sub: "Raft, Kafka, Zero-Data Loss replication", score: "99 / 100", pillColor: "text-emerald-800 bg-emerald-100 border-emerald-400" },
        { title: "2. System Architecture & Sharding", sub: "Multi-region PostgreSQL, Redis cache tiers", score: "97 / 100", pillColor: "text-emerald-800 bg-emerald-100 border-emerald-400" },
        { title: "3. Production Resilience & SRE", sub: "Chaos engineering, circuit breakers, P99", score: "96 / 100", pillColor: "text-emerald-800 bg-emerald-100 border-emerald-400" },
        { title: "4. Algorithmic Optimization & DSA", sub: "Memory profiling, O(1) custom caching", score: "94 / 100", pillColor: "text-blue-800 bg-blue-100 border-blue-400" },
        { title: "5. Executive Communication & Mentorship", sub: "RFC authorship, cross-team technical clarity", score: "91 / 100", pillColor: "text-purple-800 bg-purple-100 border-purple-400" },
      ],
      donutTitle: "STACK",
      donutSubBadge: "PRODUCTION TIME ALLOCATION",
      donutArcs: [
        { stroke: "#FFE600", dash: "95.5 238.7", offset: "0" },
        { stroke: "#2563EB", dash: "59.7 238.7", offset: "-95.5" },
        { stroke: "#10B981", dash: "47.7 238.7", offset: "-155.2" },
        { stroke: "#8B5CF6", dash: "35.8 238.7", offset: "-202.9" },
      ],
      donutLegend: [
        { name: "Go / Rust Systems", pct: "40%", tag: "★ VERIFIED", color: "#FFE600" },
        { name: "Kafka / Raft Streaming", pct: "25%", tag: "★ VERIFIED", color: "#2563EB" },
        { name: "Postgres / Redis Clusters", pct: "20%", tag: "★ VERIFIED", color: "#10B981" },
        { name: "Kubernetes / Cloud SRE", pct: "15%", tag: "SELF", color: "#8B5CF6" },
      ],
      q1: { title: "Q1: Cache Stampede Mitigation at 500k QPS", score: "9.6 / 10", text: "Applied probabilistic early expiration (XFetch algorithm) + singleflight mutex request coalescing in Go channels." },
      q2: { title: "Q2: Multi-Tenant PostgreSQL Sharding Strategy", score: "9.3 / 10", text: "Hybrid partitioning: hash by tenant_id + created_at range partitions with pg_partman automation." },
    },
    ops: {
      roleTitle: "Head of Technical Product Operations",
      roleTag: "TECH OPS VP",
      tagColor: "bg-[#8B5CF6]",
      headline: "VP of Technical Operations & Platform Delivery • Scaled Quick-Commerce SLA to 99.98%",
      bio: "Led cross-functional dark-store logistics operations and platform resilience at Zepto. Decreased order dispatch breaches by 42% through automated dispatcher telemetry and dynamic fleet rebalancing.",
      badges: ["⚡ 99.98% Dark-Store SLA Delivery", "📉 -42% Order Dispatch Latency", "💼 14 Cross-Functional Squads Managed"],
      radarLensText: "PRODUCT OPERATIONS LENS • SLA & INCIDENT GOVERNANCE",
      radarScore: 96.8,
      radarPolygon: "100,28 168,64 140,128 62,126 34,66",
      radarDimensions: [
        { title: "1. Cross-Functional SLA & Dispatch", sub: "Sub-10m fulfillment orchestration, real-time routing", score: "98 / 100", pillColor: "text-purple-800 bg-purple-100 border-purple-400" },
        { title: "2. Incident Commander & Crisis Ops", sub: "P0 outage mitigation, automated Envoy traffic sever", score: "97 / 100", pillColor: "text-purple-800 bg-purple-100 border-purple-400" },
        { title: "3. Fleet Logistics Optimization", sub: "150,000 driver partner batching and fuel burn index", score: "95 / 100", pillColor: "text-amber-800 bg-amber-100 border-amber-400" },
        { title: "4. Infrastructure Cost Governance", sub: "Saved $180k/yr via server right-sizing & caching", score: "94 / 100", pillColor: "text-blue-800 bg-blue-100 border-blue-400" },
        { title: "5. Operational RFCs & Process Alignment", sub: "Standardized warehouse to engineering SOPs", score: "92 / 100", pillColor: "text-emerald-800 bg-emerald-100 border-emerald-400" },
      ],
      donutTitle: "OPS",
      donutSubBadge: "OPERATIONAL RUNTIME FOOTPRINT",
      donutArcs: [
        { stroke: "#8B5CF6", dash: "107 238.7", offset: "0" },
        { stroke: "#F59E0B", dash: "59.7 238.7", offset: "-107" },
        { stroke: "#10B981", dash: "47.7 238.7", offset: "-166.7" },
        { stroke: "#3B82F6", dash: "24.3 238.7", offset: "-214.4" },
      ],
      donutLegend: [
        { name: "Order & Dispatch Orchestration", pct: "45%", tag: "★ VERIFIED", color: "#8B5CF6" },
        { name: "Fleet Routing & Driver Logistics", pct: "25%", tag: "★ VERIFIED", color: "#F59E0B" },
        { name: "SLA Governance & Monitoring", pct: "20%", tag: "★ VERIFIED", color: "#10B981" },
        { name: "Vendor & Cloud Spend Audits", pct: "10%", tag: "AUDITED", color: "#3B82F6" },
      ],
      q1: { title: "Q1: Containment of Critical Logistics Pipeline Outage", score: "9.7 / 10", text: "De-escalated order-drop storm by routing traffic to backup regional fulfillment pods with zero lost customer transactions." },
      q2: { title: "Q2: Bridging Engineering Sprints with Ground Operations", score: "9.4 / 10", text: "Instituted joint telemetry sprints where warehouse shift managers co-reviewed automated dispatch error queues." },
    },
    growth: {
      roleTitle: "Lead Growth & MarTech Architect",
      roleTag: "GROWTH L6",
      tagColor: "bg-[#EF4444]",
      headline: "Principal Growth Engineer & MarTech Pipeline Architect • Ex-Swiggy Real-Time Growth",
      bio: "Specialized in high-velocity customer activation funnels, CDP event streaming, and real-time promo recommendation engines. Cut customer acquisition infrastructure cost by 28% while doubling event ingestion throughput.",
      badges: ["🎯 Real-Time CDP Ingestion (1.2M Events/s)", "📊 Dynamic Geofenced Promo Engines", "📈 +24% Checkout Conversion Lift"],
      radarLensText: "GROWTH & MARTECH LENS • FUNNEL & CONVERSION PIPELINES",
      radarScore: 95.6,
      radarPolygon: "100,24 162,60 148,130 58,128 30,62",
      radarDimensions: [
        { title: "1. Real-Time Geo-Targeting & PostGIS", sub: "150k live vehicle geofences with 1-second ping pings", score: "98 / 100", pillColor: "text-red-800 bg-red-100 border-red-400" },
        { title: "2. Customer Data Platform (CDP) Ingestion", sub: "Kafka event brokers processing 1.2M marketing events/s", score: "96 / 100", pillColor: "text-amber-800 bg-amber-100 border-amber-400" },
        { title: "3. A/B Experimentation Engine Design", sub: "Multi-arm bandit dynamic allocation for flash promos", score: "95 / 100", pillColor: "text-red-800 bg-red-100 border-red-400" },
        { title: "4. Funnel Conversion & Cart Recovery", sub: "Sub-50ms abandoned cart push dispatch via Braze/Kafka", score: "94 / 100", pillColor: "text-purple-800 bg-purple-100 border-purple-400" },
        { title: "5. CAC / LTV Attribution Pipelines", sub: "Deterministic attribution with clickhouse aggregation", score: "92 / 100", pillColor: "text-emerald-800 bg-emerald-100 border-emerald-400" },
      ],
      donutTitle: "GROWTH",
      donutSubBadge: "MARTECH STACK ALLOCATION",
      donutArcs: [
        { stroke: "#EF4444", dash: "83.5 238.7", offset: "0" },
        { stroke: "#F59E0B", dash: "71.6 238.7", offset: "-83.5" },
        { stroke: "#8B5CF6", dash: "47.7 238.7", offset: "-155.1" },
        { stroke: "#10B981", dash: "35.8 238.7", offset: "-202.8" },
      ],
      donutLegend: [
        { name: "Kafka Event CDP Pipelines", pct: "35%", tag: "★ VERIFIED", color: "#EF4444" },
        { name: "PostGIS Geo-Promo Routing", pct: "30%", tag: "★ VERIFIED", color: "#F59E0B" },
        { name: "A/B Testing Infrastructure", pct: "20%", tag: "★ VERIFIED", color: "#8B5CF6" },
        { name: "Attribution Data Analytics", pct: "15%", tag: "★ VERIFIED", color: "#10B981" },
      ],
      q1: { title: "Q1: Building Sub-50ms Geofenced Push Promotion Triggers", score: "9.5 / 10", text: "Integrated Redis spatial geo-indices with Kafka worker clusters to trigger localized meal offers the second users entered hunger clusters." },
      q2: { title: "Q2: Preventing Marketing Webhook Starvation on Primary DB", score: "9.4 / 10", text: "Decoupled transactional order ledger from marketing attribution webhooks via isolated event streams." },
    },
    people: {
      roleTitle: "Director of Engineering & Talent Org Design",
      roleTag: "ENG DIRECTOR",
      tagColor: "bg-[#10B981]",
      headline: "Engineering Director & Talent Org Builder • Scaled Engineering Team from 12 to 85+",
      bio: "Veteran technical leader who built high-retention engineering organizations across Zepto and Swiggy. Champion of blameless engineering culture, automated skill calibration, and high-velocity engineer onboarding.",
      badges: ["👥 85+ Engineers Hired & Mentored", "🏆 94% 2-Year Retention Rate", "⚡ Blameless Post-Mortem Advocate"],
      radarLensText: "PEOPLE & TALENT OPS LENS • ORG DESIGN & LEADERSHIP",
      radarScore: 97.2,
      radarPolygon: "100,20 172,56 142,132 54,130 26,58",
      radarDimensions: [
        { title: "1. Engineering Hiring Velocity & Bar Raising", sub: "Standardized rubric scoring, eliminated hiring bias", score: "98 / 100", pillColor: "text-emerald-800 bg-emerald-100 border-emerald-400" },
        { title: "2. Blameless Culture & Psychological Safety", sub: "Post-incident learning without finger-pointing", score: "98 / 100", pillColor: "text-teal-800 bg-teal-100 border-teal-400" },
        { title: "3. Career Progression Ladders & Matrix", sub: "Constructed dual-track IC vs Management rubrics", score: "96 / 100", pillColor: "text-emerald-800 bg-emerald-100 border-emerald-400" },
        { title: "4. Engineer Retention & Motivation", sub: "Achieved 94% 2-year retention in hyper-growth startup", score: "95 / 100", pillColor: "text-cyan-800 bg-cyan-100 border-cyan-400" },
        { title: "5. Performance Calibration & PIP Turnarounds", sub: "Data-driven OKR goal alignment and feedback cycles", score: "94 / 100", pillColor: "text-purple-800 bg-purple-100 border-purple-400" },
      ],
      donutTitle: "PEOPLE",
      donutSubBadge: "LEADERSHIP TIME ALLOCATION",
      donutArcs: [
        { stroke: "#10B981", dash: "95.5 238.7", offset: "0" },
        { stroke: "#06B6D4", dash: "71.6 238.7", offset: "-95.5" },
        { stroke: "#8B5CF6", dash: "43.0 238.7", offset: "-167.1" },
        { stroke: "#F59E0B", dash: "28.6 238.7", offset: "-210.1" },
      ],
      donutLegend: [
        { name: "Mentorship & 1-on-1 Growth", pct: "40%", tag: "CORE", color: "#10B981" },
        { name: "Technical Interviewing & Bar Raising", pct: "30%", tag: "ACTIVE", color: "#06B6D4" },
        { name: "Org Design & Headcount Planning", pct: "18%", tag: "STRATEGY", color: "#8B5CF6" },
        { name: "Performance Calibration & Culture", pct: "12%", tag: "GOVERNANCE", color: "#F59E0B" },
      ],
      q1: { title: "Q1: Technical Hiring Rubric Standardization", score: "9.9 / 10", text: "Reduced interviewer variance by 64% across 14 panel squads by enforcing observable evidence rubrics." },
      q2: { title: "Q2: Engineering Career Ladder Architecture", score: "9.7 / 10", text: "Created Staff/Principal dual-track criteria adopted company-wide, cutting senior engineer turnover to sub-6%." },
    },
  };

  const domain = DOMAIN_DATA[currentDomain];

  const CODE_SNIPPETS = {
    go: `// Proctored Lab Submission: High-Throughput Raft Heartbeat & Mutex Concurrency
// Language: Go 1.23 • Verified by HireGo Autonomous Test Runner
package raft

import (
    "context"
    "sync"
    "time"
)

// ConsensusWorker manages low-latency leader heartbeats with 0 goroutine leaks.
type ConsensusWorker struct {
    mu          sync.RWMutex
    term        uint64
    isLeader    bool
    peers       []string
    heartbeatCh chan HeartbeatMsg
    stopSignal  chan struct{}
}

func (w *ConsensusWorker) BroadcastHeartbeat(ctx context.Context) error {
    w.mu.RLock()
    defer w.mu.RUnlock()

    if !w.isLeader {
        return ErrNotLeader
    }

    // Zero-heap allocation request coalescing across 100k active channels
    for _, peer := range w.peers {
        select {
        case w.heartbeatCh <- HeartbeatMsg{PeerID: peer, Term: w.term, Timestamp: time.Now().UnixNano()}:
        case <-ctx.Done():
            return ctx.Err()
        default:
            // Non-blocking backpressure drops queue build-up during network partitioning
        }
    }
    return nil
}`,
    race: `=== RUN   TestConsensusWorker_ConcurrentHeartbeats
=== RUN   TestConsensusWorker_ConcurrentHeartbeats/1000_goroutines_parallel
--- PASS: TestConsensusWorker_ConcurrentHeartbeats (0.04s)
    --- PASS: TestConsensusWorker_ConcurrentHeartbeats/1000_goroutines_parallel (0.02s)
PASS
==================
WARNING: DATA RACE: None detected.
Found 0 data race(s) across 100,000 concurrent goroutine iterations.
Execution verified on HireGo Proctored Container Sandbox (Kernel 6.6-amd64)
Compilation exit code: 0`,
    bench: `goos: linux
goarch: amd64
pkg: github.com/hirego/proctored-labs/concurrency
cpu: AMD EPYC 7763 64-Core Processor
BenchmarkHeartbeatBroadcast-64    10000000    12.42 ns/op    0 B/op    0 allocs/op
BenchmarkMutexContention-64       25000000     4.81 ns/op    0 B/op    0 allocs/op
PASS
ok      github.com/hirego/proctored-labs/concurrency    0.412s
Memory Footprint: 2.1 MB RSS steady state under 480k QPS simulation.`
  };

  return (
    <div className={`min-h-screen bg-[#F8F9FA] text-[#0F172A] font-sans antialiased ${responsiveView === "mobile" ? "max-w-md mx-auto my-6 border-4 border-black rounded-3xl shadow-2xl overflow-hidden" : "w-full"}`}>
      
      {/* GLOBAL CONTROLS HEADER */}
      <header className="sticky top-0 z-40 bg-[#090A0F] text-white border-b-4 border-black px-4 py-3">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="text-xl font-black tracking-tight text-white font-mono">
              HireGo<span className="text-[#FFE600]">.AI</span>
            </span>
            <span className="px-2.5 py-0.5 rounded-full bg-[#FFE600] text-black font-mono font-black text-xs border-2 border-black flex items-center gap-1.5 shadow-[2px_2px_0px_#000]">
              <span className="w-1.5 h-1.5 rounded-full bg-black animate-ping" />
              TALENT PASSPORT 2.0 (100/100)
            </span>
          </div>

          <div className="flex items-center gap-2 bg-zinc-900 p-1.5 rounded-2xl border border-white/20">
            <button
              onClick={() => setViewerMode("employer")}
              className={`px-3 py-1.5 rounded-xl font-black text-xs transition flex items-center gap-1.5 ${
                viewerMode === "employer" ? "bg-[#FFE600] text-black shadow-[2px_2px_0px_#000]" : "text-zinc-400 hover:text-white"
              }`}
            >
              🏢 Registered Employer <span className="text-[10px] bg-black text-[#FFE600] px-1 rounded font-mono">FULL DECISION</span>
            </button>
            <button
              onClick={() => setViewerMode("public")}
              className={`px-3 py-1.5 rounded-xl font-bold text-xs transition flex items-center gap-1.5 ${
                viewerMode === "public" ? "bg-[#FFE600] text-black shadow-[2px_2px_0px_#000]" : "text-zinc-400 hover:text-white"
              }`}
            >
              👁️ Public Visitor <span className="text-[10px] bg-zinc-800 text-zinc-300 px-1 rounded font-mono">RESTRICTED</span>
            </button>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setResponsiveView("desktop")}
              className={`px-3 py-1.5 rounded-xl font-black text-xs border-2 border-black transition ${
                responsiveView === "desktop" ? "bg-[#FFE600] text-black shadow-sm" : "bg-zinc-800 text-zinc-400 hover:bg-zinc-700"
              }`}
            >
              🖥️ Desktop View
            </button>
            <button
              onClick={() => setResponsiveView("mobile")}
              className={`px-3 py-1.5 rounded-xl font-black text-xs border-2 border-black transition ${
                responsiveView === "mobile" ? "bg-[#FFE600] text-black shadow-sm" : "bg-zinc-800 text-zinc-400 hover:bg-zinc-700"
              }`}
            >
              📱 Mobile View
            </button>
          </div>
        </div>
      </header>

      {/* MAIN VIEWPORT */}
      <main className="py-6 px-4 md:px-8 max-w-7xl mx-auto w-full space-y-6">
        
        {/* PUBLIC VISITOR BANNER */}
        {viewerMode === "public" && (
          <div className="p-4 rounded-3xl bg-[#FEF08A] border-3 border-black shadow-[6px_6px_0px_#000] flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-black text-[#FFE600] flex items-center justify-center text-xl font-black">
                🔒
              </div>
              <div>
                <h3 className="font-black text-sm text-zinc-950">Browsing in Public Visitor Mode</h3>
                <p className="text-xs font-bold text-zinc-700">Detailed compensation history and 1-tap direct hiring are reserved for registered employers.</p>
              </div>
            </div>
            <button
              onClick={() => setViewerMode("employer")}
              className="px-4 py-2 rounded-xl bg-black text-[#FFE600] font-black text-xs border-2 border-black shadow-[3px_3px_0px_#000]"
            >
              Sign In as Verified Employer →
            </button>
          </div>
        )}

        {/* TOP VERDICT STRIP (10-Second Decision Engine) */}
        {viewerMode === "employer" && (
          <section className="p-5 md:p-6 rounded-3xl bg-[#FFE600] border-4 border-black shadow-[8px_8px_0px_#000] relative overflow-hidden">
            <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div className="space-y-3">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="px-3 py-1 rounded-full bg-black text-[#FFE600] font-mono font-black text-xs border-2 border-black flex items-center gap-1.5 shadow-[2px_2px_0px_rgba(0,0,0,0.3)]">
                    <span className="w-2 h-2 rounded-full bg-[#10B981] animate-pulse" />
                    ⚡ AUTONOMOUS VERDICT: STRONG HIRE (P98)
                  </span>
                  <span className="px-3 py-1 rounded-full bg-[#10B981] text-black font-black text-xs border-2 border-black shadow-sm flex items-center gap-1">
                    🛡️ OFFICIALLY JOB-READY: {domain.roleTag}
                  </span>
                  <span className="px-3 py-1 rounded-full bg-white text-black font-mono font-black text-xs border-2 border-black shadow-sm">
                    ⏱️ HIRE IN MINUTES (ZERO RESUME SCREENING LAG)
                  </span>
                  <span className="px-2.5 py-1 rounded-full bg-white text-black font-mono font-bold text-xs border-2 border-black">
                    ID: HG-8492-IND
                  </span>
                </div>

                <h2 className="text-xl md:text-2xl font-black text-black tracking-tight">
                  Should you hire {candidateName}? <span className="underline decoration-black decoration-3">3 Verified High-Impact Reasons</span>
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5 pt-1 text-xs font-bold text-black">
                  <div className="flex items-center gap-2 bg-white/95 p-2.5 rounded-2xl border-2 border-black shadow-sm">
                    <span className="text-lg">🚀</span>
                    <div>
                      <span className="text-[10px] text-zinc-500 uppercase block font-mono">AVAILABILITY (CONFIRMED)</span>
                      <strong>7 Days Notice</strong> (Offer In-Hand / Buyout Ready)
                    </div>
                  </div>
                  <div className="flex items-center gap-2 bg-white/95 p-2.5 rounded-2xl border-2 border-black shadow-sm">
                    <span className="text-lg">💰</span>
                    <div>
                      <span className="text-[10px] text-zinc-500 uppercase block font-mono">COMPENSATION TARGET</span>
                      <strong>₹48 LPA Base</strong> (Equity Optional / All-Cash Flexible)
                    </div>
                  </div>
                  <div className="flex items-center gap-2 bg-white/95 p-2.5 rounded-2xl border-2 border-black shadow-sm">
                    <span className="text-lg">🛡️</span>
                    <div>
                      <span className="text-[10px] text-zinc-500 uppercase block font-mono">HUMAN INTEGRITY SCAN</span>
                      <strong>99.8%</strong> (Zero AI Proxy in Proctored Lab)
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row lg:flex-col gap-2 shrink-0">
                <button
                  onClick={() => setActionModal({
                    open: true,
                    title: "⚡ Instant Fast-Track Interview",
                    body: `Initiating direct Fast-Track Interview with ${candidateName} under the ${domain.roleTitle} track. Bypassing initial screening because candidate is pre-certified.`,
                    confirmText: "Dispatch Fast-Track Slot",
                    btnColor: "bg-[#10B981]",
                  })}
                  className="px-6 py-3 rounded-2xl bg-[#10B981] hover:bg-[#059669] text-black font-black text-xs border-3 border-black shadow-[4px_4px_0px_#000] flex items-center justify-center gap-2"
                >
                  <span>⚡</span> 1-TAP FAST-TRACK INTERVIEW
                </button>
                <div className="flex gap-2">
                  <button
                    onClick={() => setActionModal({
                      open: true,
                      title: "📜 Direct Offer Dispatch",
                      body: `Prepare and dispatch a certified digital offer letter for ${domain.roleTitle}. Notice period is 7 days.`,
                      confirmText: "Open Digital Offer Builder",
                      btnColor: "bg-[#FFE600]",
                    })}
                    className="flex-1 py-2 px-3 rounded-xl bg-white hover:bg-zinc-100 text-black font-black text-xs border-2 border-black shadow-[2px_2px_0px_#000]"
                  >
                    📄 Direct Offer
                  </button>
                  <button
                    onClick={() => setActionModal({
                      open: true,
                      title: "📅 15-Minute Executive Briefing",
                      body: `Directly schedule a 15-minute confidential sync with ${candidateName} via HireGo's encrypted video channel.`,
                      confirmText: "Send Briefing Invite",
                      btnColor: "bg-[#A78BFA]",
                    })}
                    className="flex-1 py-2 px-3 rounded-xl bg-[#A78BFA] hover:bg-purple-400 text-black font-black text-xs border-2 border-black shadow-[2px_2px_0px_#000]"
                  >
                    📅 15m Briefing
                  </button>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* ROLE LENS SWITCHER */}
        <section className="p-4 rounded-3xl bg-white border-3 border-black shadow-[6px_6px_0px_#000] space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b-2 border-black">
            <div className="flex items-center gap-2">
              <span className="text-lg">🎯</span>
              <div>
                <h3 className="font-black text-sm text-black uppercase tracking-wider font-mono">
                  Evaluate Candidate Through Role Lens:
                </h3>
                <p className="text-[11px] font-bold text-zinc-600">
                  {candidateName} has 8.5 years of cross-functional depth. Select your target role to adapt all charts, skills, and rubrics:
                </p>
              </div>
            </div>
            <span className="text-[10px] font-mono font-black text-zinc-500 uppercase px-2 py-0.5 rounded bg-zinc-100 border border-zinc-300">
              Dynamic Skill Mapping
            </span>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-2 font-mono">
            {[
              { id: "tech", label: "Tech & Systems", sub: "Staff Architect L6", icon: "💻" },
              { id: "ops", label: "Product & Operations", sub: "Technical Ops Lead", icon: "⚙️" },
              { id: "growth", label: "Growth & MarTech", sub: "Lead Growth Eng", icon: "📈" },
              { id: "people", label: "People & Org Ops", sub: "Engineering Director", icon: "👥" },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setCurrentDomain(tab.id as RoleDomainKey)}
                className={`p-2.5 rounded-2xl border-3 border-black text-left font-bold text-xs transition ${
                  currentDomain === tab.id
                    ? "bg-[#FFE600] text-black shadow-[3px_3px_0px_#000]"
                    : "bg-zinc-50 text-zinc-700 hover:bg-zinc-100"
                }`}
              >
                <div className="flex items-center gap-1.5 text-xs font-black">
                  <span>{tab.icon}</span> <span>{tab.label}</span>
                </div>
                <span className="text-[10px] block opacity-80 pt-0.5">{tab.sub}</span>
              </button>
            ))}
          </div>
        </section>

        {/* 2-COLUMN CORE GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          
          {/* LEFT COLUMN: Candidate Summary + Video Resume + 360 Radar + Assessments (Cols 7) */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Candidate Header Card */}
            <div className="p-6 rounded-3xl bg-white border-3 border-black shadow-[6px_6px_0px_#000] space-y-4">
              <div className="flex flex-col sm:flex-row items-start justify-between gap-4">
                <div className="flex items-start gap-3.5">
                  <div className="w-16 h-16 rounded-2xl bg-zinc-900 border-3 border-black relative shrink-0 flex items-center justify-center text-2xl font-black text-[#FFE600]">
                    VA
                    <span className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-[#10B981] border-2 border-black flex items-center justify-center text-[10px] text-white font-bold">
                      ✓
                    </span>
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h1 className="text-2xl font-black text-black tracking-tight">{candidateName}</h1>
                      <span className={`text-[10px] font-mono font-black text-white px-2 py-0.5 rounded-md ${domain.tagColor}`}>
                        {domain.roleTag}
                      </span>
                    </div>
                    <p className="text-xs font-bold text-zinc-700 mt-1">{domain.headline}</p>
                    <div className="flex flex-wrap items-center gap-2 pt-2 text-[10px] font-mono font-bold text-zinc-600">
                      <span>📍 Bengaluru, India (Open to Hybrid / Relocation)</span>
                      <span>⏱️ 8.5 Yrs Exp</span>
                      <span className="text-emerald-700 bg-emerald-50 px-1.5 py-0.5 rounded border border-emerald-300">⚡ 7 Days Notice</span>
                      <span className="text-purple-700 bg-purple-50 px-1.5 py-0.5 rounded border border-purple-300">🎓 IIT Kharagpur (B.Tech CS)</span>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col gap-2 shrink-0">
                  <button className="px-3 py-1.5 rounded-xl bg-zinc-100 hover:bg-zinc-200 text-black font-mono font-bold text-[11px] border-2 border-black shadow-sm">
                    📄 Export Dossier (PDF)
                  </button>
                  <button className="px-3 py-1.5 rounded-xl bg-zinc-100 hover:bg-zinc-200 text-black font-mono font-bold text-[11px] border-2 border-black shadow-sm">
                    🔗 Share Passport
                  </button>
                </div>
              </div>

              {/* Proven Impact Summary */}
              <div className="p-3.5 rounded-2xl bg-zinc-50 border-2 border-black space-y-1.5">
                <span className="text-[10px] font-mono font-black uppercase text-purple-700 block">
                  PROVEN IMPACT SUMMARY ({domain.roleTag}):
                </span>
                <p className="text-xs font-bold text-zinc-800 leading-relaxed">{domain.bio}</p>
              </div>

              {/* Verified Badges */}
              <div className="flex flex-wrap gap-2 pt-1">
                {domain.badges.map((b) => (
                  <span key={b} className="px-2.5 py-1 rounded-xl bg-[#FEF08A] text-black font-mono font-bold text-[11px] border-2 border-black shadow-sm">
                    {b}
                  </span>
                ))}
              </div>

              {/* Pre-Flight Checklist */}
              <div className="p-3 rounded-2xl bg-[#090A0F] text-white border-2 border-black space-y-2">
                <div className="flex items-center justify-between text-xs font-mono font-bold">
                  <span className="text-emerald-400">⚡ PRE-FLIGHT CHECKED • READY TO HIRE TODAY</span>
                  <span className="text-zinc-400">4 OF 4 CHECKS PASSED</span>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-[10px] font-mono">
                  <div className="p-1.5 rounded-lg bg-zinc-900 border border-zinc-700">
                    <span className="text-zinc-500 block">TECHNICAL LAB</span>
                    <span className="text-emerald-400 font-bold">✓ 98.4% Staff L6</span>
                  </div>
                  <div className="p-1.5 rounded-lg bg-zinc-900 border border-zinc-700">
                    <span className="text-zinc-500 block">VIDEO PITCH</span>
                    <span className="text-emerald-400 font-bold">✓ 96% Clear (138 WPM)</span>
                  </div>
                  <div className="p-1.5 rounded-lg bg-zinc-900 border border-zinc-700">
                    <span className="text-zinc-500 block">BUDGET TARGET</span>
                    <span className="text-emerald-400 font-bold">✓ ₹48L (Flexible)</span>
                  </div>
                  <div className="p-1.5 rounded-lg bg-zinc-900 border border-zinc-700">
                    <span className="text-zinc-500 block">START DATE</span>
                    <span className="text-emerald-400 font-bold">✓ 7 Days Notice</span>
                  </div>
                </div>
              </div>
            </div>

            {/* UPPER-SIDE VIDEO RESUME & AI COMMUNICATION REPORT */}
            <div className="p-6 rounded-3xl bg-white border-3 border-black shadow-[6px_6px_0px_#000] space-y-4">
              <div className="flex items-center justify-between pb-3 border-b-2 border-black">
                <div>
                  <span className="text-[10px] font-mono font-black uppercase text-purple-700 block">
                    WHISPER AI + GEMINI MULTIMODAL AUDIT
                  </span>
                  <h3 className="text-lg font-black text-black">60-Second Video Resume &amp; Communication Report</h3>
                </div>
                <span className="px-2.5 py-0.5 rounded-full bg-[#FFE600] text-black font-mono font-black text-[10px] border-2 border-black shadow-sm">
                  VERIFIED 1080P RECORDING
                </span>
              </div>

              {/* Video Player Mock */}
              <div className="relative rounded-2xl overflow-hidden border-3 border-black bg-black aspect-video flex items-center justify-center shadow-sm">
                <div className="absolute top-3 left-3 flex items-center gap-2 z-20">
                  <span className="px-2 py-0.5 rounded bg-red-600 text-white font-mono font-black text-[9px] flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-white animate-ping" /> REC HIGH-DEF 1080P
                  </span>
                </div>
                <div className="absolute top-3 right-3 font-mono text-[10px] text-zinc-400 font-bold z-20">
                  00:32 / 00:58
                </div>

                {/* Animated Equalizer Waveform */}
                <div className="absolute bottom-12 left-4 right-4 flex items-end justify-center gap-1.5 h-10 z-20 pointer-events-none">
                  {[24, 65, 90, 45, 80, 100, 70, 85, 40, 75, 95, 30].map((h, i) => (
                    <div
                      key={i}
                      style={{ height: `${h}%` }}
                      className="w-1.5 bg-[#FFE600] rounded-sm transition-all duration-300"
                    />
                  ))}
                </div>

                <div className="text-center space-y-2 z-10 px-4">
                  <div className="w-14 h-14 rounded-full bg-[#FFE600] text-black text-2xl font-black flex items-center justify-center mx-auto border-2 border-black shadow-md cursor-pointer hover:scale-105 transition">
                    ▶
                  </div>
                  <p className="text-xs font-mono font-bold text-zinc-300">
                    &quot;...by migrating state into an in-memory Redis cluster with Write-Ahead Logging, we eliminated database lock contention.&quot;
                  </p>
                </div>
              </div>

              {/* AI Chapter Bookmarks */}
              <div className="grid grid-cols-3 gap-2 text-[10px] font-mono font-bold">
                <div className="p-2 rounded-xl bg-zinc-50 border-2 border-black">
                  <span className="text-zinc-500 block">00:08</span>
                  <span className="text-black">Architecture Hook</span>
                </div>
                <div className="p-2 rounded-xl bg-[#FEF08A] border-2 border-black">
                  <span className="text-zinc-700 block">00:24 ★</span>
                  <span className="text-black font-black">Zepto Scale Problem</span>
                </div>
                <div className="p-2 rounded-xl bg-zinc-50 border-2 border-black">
                  <span className="text-zinc-500 block">00:45</span>
                  <span className="text-black">Mentorship Style</span>
                </div>
              </div>

              {/* Speech Telemetry */}
              <div className="p-4 rounded-2xl bg-zinc-50 border-2 border-black space-y-3">
                <div className="flex items-center justify-between pb-2 border-b border-zinc-200">
                  <span className="text-xs font-black text-black">AI COMMUNICATION EVALUATION REPORT</span>
                  <span className="text-xs font-mono font-black text-emerald-800 bg-emerald-100 px-2 py-0.5 rounded border border-emerald-400">
                    OVERALL COMM SCORE: 96% (P98)
                  </span>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-2 text-[10px] font-mono font-bold">
                  <div className="p-2 rounded-xl bg-white border border-zinc-300">
                    <span className="text-zinc-500 block">SPEECH CADENCE</span>
                    <strong className="text-black block text-xs">138 WPM</strong>
                    <span className="text-emerald-700">Optimal (130-150)</span>
                  </div>
                  <div className="p-2 rounded-xl bg-white border border-zinc-300">
                    <span className="text-zinc-500 block">PAUSE RATIO</span>
                    <strong className="text-black block text-xs">12%</strong>
                    <span className="text-emerald-700">Natural Breathing</span>
                  </div>
                  <div className="p-2 rounded-xl bg-white border border-zinc-300">
                    <span className="text-zinc-500 block">FILLER WORDS</span>
                    <strong className="text-black block text-xs">2 Words</strong>
                    <span className="text-emerald-700">0.2% Low Density</span>
                  </div>
                  <div className="p-2 rounded-xl bg-white border border-zinc-300">
                    <span className="text-zinc-500 block">WHISPER CONFIDENCE</span>
                    <strong className="text-black block text-xs">99.4%</strong>
                    <span className="text-emerald-700">Studio 48kHz</span>
                  </div>
                </div>
              </div>
            </div>

            {/* 360 AI COMPETENCY SPIDER RADAR */}
            <div className="p-6 rounded-3xl bg-white border-3 border-black shadow-[6px_6px_0px_#000] space-y-4">
              <div className="flex items-center justify-between pb-3 border-b-2 border-black">
                <div>
                  <span className="text-[10px] font-mono font-black uppercase text-blue-700 block">
                    {domain.radarLensText}
                  </span>
                  <h3 className="text-lg font-black text-black">360° AI Competency Spider Radar</h3>
                </div>
                <span className="text-2xl font-black font-mono text-emerald-700">
                  {domain.radarScore} <span className="text-xs font-normal text-zinc-500">DOMAIN INDEX</span>
                </span>
              </div>

              {/* Spider Radar & Dimension Breakdown */}
              <div className="flex flex-col md:flex-row items-center gap-6">
                <div className="relative w-56 h-56 flex items-center justify-center shrink-0">
                  <svg className="w-full h-full" viewBox="0 0 200 200">
                    <polygon points="100,20 176,55 147,135 53,135 24,55" fill="rgba(241, 245, 249, 0.8)" stroke="#CBD5E1" strokeWidth="1.5" />
                    <polygon points="100,45 153,70 133,126 67,126 47,70" fill="rgba(226, 232, 240, 0.6)" stroke="#94A3B8" strokeWidth="1.2" />
                    <polygon points="100,70 130,85 119,117 81,117 70,85" fill="rgba(203, 213, 225, 0.4)" stroke="#64748B" strokeWidth="1" />
                    
                    {/* Dynamic Polygon */}
                    <polygon points={domain.radarPolygon} fill="rgba(16, 185, 129, 0.4)" stroke="#000" strokeWidth="3" />
                    <circle cx="100" cy="100" r="14" fill="#000" stroke="#FFE600" strokeWidth="1.5" />
                    <text x="100" y="104" textAnchor="middle" fill="#FFE600" fontFamily="monospace" fontSize="9" fontWeight="900">P98</text>
                  </svg>
                </div>

                <div className="flex-1 space-y-2 w-full">
                  {domain.radarDimensions.map((d) => (
                    <div key={d.title} className="p-2 rounded-xl bg-zinc-50 border border-zinc-200 flex items-center justify-between">
                      <div>
                        <h4 className="font-black text-xs text-black">{d.title}</h4>
                        <p className="text-[10px] text-zinc-500 font-bold">{d.sub}</p>
                      </div>
                      <span className={`font-mono font-black text-xs px-2 py-0.5 rounded-md border ${d.pillColor}`}>{d.score}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* PROCTORED ASSESSMENTS Q&A AUDIT */}
            <div className="p-6 rounded-3xl bg-white border-3 border-black shadow-[6px_6px_0px_#000] space-y-4">
              <div className="flex items-center justify-between pb-3 border-b-2 border-black">
                <div className="flex items-center gap-2">
                  <span className="text-xl">🧩</span>
                  <div>
                    <h3 className="text-lg font-black text-black">Proctored Assessment (Q&amp;A Audit)</h3>
                    <p className="text-xs font-bold text-zinc-500">Autonomous evaluation against Staff L6 System Architecture rubrics</p>
                  </div>
                </div>
                <span className="px-2.5 py-1 rounded-full bg-[#A7F3D0] text-emerald-900 font-mono font-black text-xs border-2 border-black">
                  AVERAGE: 9.5 / 10
                </span>
              </div>

              <div className="space-y-3">
                <div className="p-3.5 rounded-2xl bg-[#F8FAFC] border-2 border-black space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-black text-black">{domain.q1.title}</span>
                    <span className="font-mono font-black text-xs text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded border border-emerald-300">{domain.q1.score}</span>
                  </div>
                  <p className="text-[11px] font-bold text-zinc-700">{domain.q1.text}</p>
                </div>

                <div className="p-3.5 rounded-2xl bg-[#F8FAFC] border-2 border-black space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-black text-black">{domain.q2.title}</span>
                    <span className="font-mono font-black text-xs text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded border border-emerald-300">{domain.q2.score}</span>
                  </div>
                  <p className="text-[11px] font-bold text-zinc-700">{domain.q2.text}</p>
                </div>
              </div>
            </div>

            {/* PILLAR 1: PRODUCTION FAILURE POSTMORTEM */}
            <div className="p-6 rounded-3xl bg-white border-3 border-black shadow-[6px_6px_0px_#000] space-y-4">
              <div className="flex items-center justify-between pb-3 border-b-2 border-black">
                <div className="flex items-center gap-2">
                  <span className="text-xl">⚠️</span>
                  <div>
                    <span className="text-[10px] font-mono font-black uppercase text-amber-700 block">INTELLECTUAL HONESTY &amp; RESILIENCE (PILLAR 1)</span>
                    <h3 className="text-lg font-black text-black">Worst Production Outage &amp; Root-Cause Lesson</h3>
                  </div>
                </div>
                <span className="px-2.5 py-1 rounded-full bg-amber-100 text-amber-950 font-mono font-black text-xs border-2 border-black flex items-center gap-1 shadow-sm">
                  <span>🛡️</span> SEV-1 BLAMELESS POSTMORTEM
                </span>
              </div>

              <div className="p-4 rounded-2xl bg-amber-50/80 border-2 border-amber-300 space-y-2.5">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 rounded-md bg-black text-[#FFE600] font-mono font-black text-[10px]">INCIDENT #ZP-8029</span>
                    <span className="text-xs font-black text-zinc-900">Geospatial Shard Deadlock during Peak Festive Rush (Zepto)</span>
                  </div>
                  <span className="text-[10px] font-mono font-bold text-zinc-500">Duration: 42 mins</span>
                </div>
                <p className="text-xs font-bold text-zinc-700 leading-relaxed">
                  <strong>The Failure:</strong> An unindexed migration on the driver ping dispatch table coupled with a sudden 3.4x spike in simultaneous orders caused cascade lock contention across our primary PostgreSQL write-shard, freezing driver assignments in 14 dark-stores.
                </p>
                <p className="text-xs font-bold text-zinc-700 leading-relaxed">
                  <strong>The Fix &amp; Leadership:</strong> Led the Sev-1 incident bridge, invoked automated circuit-breakers to decouple write-path transactions to in-memory Redis streams, and restored dispatch within 42 minutes with zero lost consumer orders.
                </p>
                <div className="pt-2 border-t border-amber-200/80 flex flex-wrap items-center justify-between text-[10px] font-mono font-bold text-amber-900">
                  <span>🛡️ Guardrail Added: Automated EXPLAIN query cost check in CI pipeline</span>
                  <span className="text-emerald-700">★ 0 Recurrence in 18 Months</span>
                </div>
              </div>
            </div>

            {/* PILLAR 5: TWO-WAY 24-HOUR ANTI-GHOSTING SLA CONTRACT */}
            <div className="p-5 md:p-6 rounded-3xl bg-[#FEF08A] border-3 border-black shadow-[6px_6px_0px_#000] space-y-3">
              <div className="flex items-center justify-between pb-2 border-b-2 border-black">
                <div className="flex items-center gap-2">
                  <span className="text-lg">⏱️</span>
                  <div>
                    <span className="text-[10px] font-mono font-black uppercase text-zinc-800 block">HIRING FRICTION ELIMINATOR (PILLAR 5)</span>
                    <h4 className="text-sm font-black text-black">Two-Way 24-Hour Anti-Ghosting SLA Contract</h4>
                  </div>
                </div>
                <span className="px-2 py-0.5 rounded-full bg-black text-[#FFE600] font-mono font-black text-[10px] border border-black animate-pulse">
                  ACTIVE ENFORCEMENT
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs font-bold">
                <div className="p-3 rounded-2xl bg-white border-2 border-black space-y-1">
                  <span className="text-[10px] font-mono font-black uppercase text-blue-700 block">CANDIDATE COMMITMENT</span>
                  <p className="text-black text-xs">{candidateName} is contractually bound to respond to 1-Tap Fast-Track interview invites within <strong>24 Hours</strong>.</p>
                  <span className="text-[9px] font-mono text-emerald-700 block">Status: 100% On-Time Response Record</span>
                </div>
                <div className="p-3 rounded-2xl bg-white border-2 border-black space-y-1">
                  <span className="text-[10px] font-mono font-black uppercase text-purple-700 block">EMPLOYER GUARANTEE</span>
                  <p className="text-black text-xs">Zero recruiter ghosting. If either party declines, an anonymous 1-click structured debrief is transmitted.</p>
                  <span className="text-[9px] font-mono text-purple-700 block">Escrow: Zero Candidate Ghosting History</span>
                </div>
              </div>
            </div>

          </div>

          {/* RIGHT COLUMN: Flexible Compensation + Cadence Matrix + Tech Footprint + Timeline + 360 Vouching (Cols 5) */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* COMPENSATION MODELS (All-Cash vs Hybrid) */}
            <div className="p-6 rounded-3xl bg-white border-3 border-black shadow-[6px_6px_0px_#000] space-y-4">
              <div className="flex items-center justify-between pb-3 border-b-2 border-black">
                <div>
                  <span className="text-[10px] font-mono font-black uppercase text-emerald-700 block">REAL-TIME MARKET BENCHMARK</span>
                  <h3 className="text-lg font-black text-black">Compensation Models</h3>
                </div>
                <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-mono font-black border border-emerald-400">
                  FLEXIBLE STRUCTURING
                </span>
              </div>

              <div className="p-2.5 rounded-xl bg-amber-50 border-2 border-amber-400 text-[11px] font-bold text-amber-900 flex items-center gap-2">
                <span>💡</span>
                <span><strong>Equity Optional:</strong> Not every company offers stock. Candidate supports both <strong>Pure Fixed All-Cash</strong> and <strong>Hybrid ESOP</strong> models.</span>
              </div>

              <div className="grid grid-cols-2 gap-2 text-xs font-bold font-mono">
                <button
                  onClick={() => setCurrentCompModel("cash")}
                  className={`p-2 rounded-xl border-2 border-black text-center font-black transition ${
                    currentCompModel === "cash" ? "bg-[#FFE600] text-black shadow-[2px_2px_0px_#000]" : "bg-zinc-100 text-zinc-600 hover:bg-zinc-200"
                  }`}
                >
                  🏢 Enterprise All-Cash
                </button>
                <button
                  onClick={() => setCurrentCompModel("equity")}
                  className={`p-2 rounded-xl border-2 border-black text-center font-black transition ${
                    currentCompModel === "equity" ? "bg-[#FFE600] text-black shadow-[2px_2px_0px_#000]" : "bg-zinc-100 text-zinc-600 hover:bg-zinc-200"
                  }`}
                >
                  🚀 Startup Hybrid (ESOP)
                </button>
              </div>

              {/* Numbers Readout */}
              <div className="p-4 rounded-2xl bg-[#F8FAFC] border-2 border-black space-y-2.5">
                {currentCompModel === "cash" ? (
                  <>
                    <div className="flex items-baseline justify-between">
                      <span className="text-xs font-bold text-zinc-600">Fixed Annual Cash Base:</span>
                      <span className="text-2xl font-black font-mono text-black">₹52,00,000 <span className="text-xs font-normal text-zinc-500">/ yr</span></span>
                    </div>
                    <div className="flex items-baseline justify-between">
                      <span className="text-xs font-bold text-zinc-600">Annual Performance Bonus (15%):</span>
                      <span className="text-base font-black font-mono text-emerald-700">₹7,80,000 <span className="text-xs font-normal text-zinc-500">variable</span></span>
                    </div>
                    <div className="flex items-baseline justify-between">
                      <span className="text-xs font-bold text-zinc-600">Equity Grant (ESOPs):</span>
                      <span className="text-xs font-mono font-bold text-zinc-400 bg-zinc-200 px-2 py-0.5 rounded">0% (Pure Cash Model)</span>
                    </div>
                    <div className="flex items-baseline justify-between pt-2 border-t border-zinc-200">
                      <span className="text-xs font-black text-black">Total Fixed + Bonus CTC:</span>
                      <span className="text-xl font-black font-mono text-emerald-700">₹59.8 LPA</span>
                    </div>
                  </>
                ) : (
                  <>
                    <div className="flex items-baseline justify-between">
                      <span className="text-xs font-bold text-zinc-600">Base Annual Cash:</span>
                      <span className="text-2xl font-black font-mono text-black">₹48,00,000 <span className="text-xs font-normal text-zinc-500">/ yr</span></span>
                    </div>
                    <div className="flex items-baseline justify-between">
                      <span className="text-xs font-bold text-zinc-600">4-Year Startup ESOP Grant:</span>
                      <span className="text-base font-black font-mono text-purple-700">₹24,00,000 <span className="text-xs font-normal text-zinc-500">vested</span></span>
                    </div>
                    <div className="flex items-baseline justify-between">
                      <span className="text-xs font-bold text-zinc-600">Annual Equity Component:</span>
                      <span className="text-xs font-mono font-bold text-purple-700 bg-purple-100 px-2 py-0.5 rounded border border-purple-300">₹6,00,000 / yr</span>
                    </div>
                    <div className="flex items-baseline justify-between pt-2 border-t border-zinc-200">
                      <span className="text-xs font-black text-black">Total Target Compensation:</span>
                      <span className="text-xl font-black font-mono text-emerald-700">₹54 LPA</span>
                    </div>
                  </>
                )}
              </div>

              {/* Visual Benchmark Slider */}
              <div className="space-y-2 pt-1">
                <div className="flex justify-between text-[10px] font-mono font-bold text-zinc-500 px-1">
                  <span>P25 (₹38L)</span>
                  <span>P50 (₹46L)</span>
                  <span className="text-black font-black bg-[#FFE600] px-1 rounded border border-black">
                    {currentCompModel === "cash" ? "VIKRAM (₹52L ALL-CASH)" : "VIKRAM (₹48L BASE)"}
                  </span>
                  <span>P90 (₹58L)</span>
                </div>
                <div className="relative py-1">
                  <div className="h-4 w-full bg-zinc-200 rounded-full border-2 border-black overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-blue-400 via-[#FFE600] to-emerald-500 w-[72%]" />
                  </div>
                </div>
              </div>
            </div>

            {/* PILLAR 3: WORKSTYLE & OPERATING CADENCE MATRIX */}
            <div className="p-6 rounded-3xl bg-white border-3 border-black shadow-[6px_6px_0px_#000] space-y-4">
              <div className="flex items-center justify-between pb-3 border-b-2 border-black">
                <div>
                  <span className="text-[10px] font-mono font-black uppercase text-purple-700 block">TEAM INTEGRATION TELEMETRY (PILLAR 3)</span>
                  <h3 className="text-lg font-black text-black">Workstyle &amp; Cadence Matrix</h3>
                </div>
                <span className="px-2 py-0.5 rounded-full bg-purple-100 text-purple-950 font-mono font-black text-[10px] border border-purple-400">
                  98% CULTURE FIT
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3 text-xs font-bold">
                <div className="p-3 rounded-2xl bg-zinc-50 border-2 border-black space-y-1">
                  <span className="text-[10px] font-mono text-zinc-500 uppercase block">COMMUNICATION STYLE</span>
                  <strong className="text-black text-sm block">75% Async / 25% Sync</strong>
                  <span className="text-[10px] text-zinc-600">RFCs &amp; Notion docs over recurring meetings.</span>
                </div>
                <div className="p-3 rounded-2xl bg-zinc-50 border-2 border-black space-y-1">
                  <span className="text-[10px] font-mono text-zinc-500 uppercase block">PR REVIEW VELOCITY</span>
                  <strong className="text-black text-sm block">3.4 Hours Avg</strong>
                  <span className="text-[10px] text-emerald-700">6x faster than 24h baseline. Zero blocking.</span>
                </div>
                <div className="p-3 rounded-2xl bg-zinc-50 border-2 border-black space-y-1">
                  <span className="text-[10px] font-mono text-zinc-500 uppercase block">TIME ZONE OVERLAP</span>
                  <strong className="text-black text-sm block">IST (UTC +5:30)</strong>
                  <span className="text-[10px] text-zinc-600">4-Hour core overlap with SF &amp; London.</span>
                </div>
                <div className="p-3 rounded-2xl bg-zinc-50 border-2 border-black space-y-1">
                  <span className="text-[10px] font-mono text-zinc-500 uppercase block">EXECUTION AUTONOMY</span>
                  <strong className="text-black text-sm block">Autonomous Builder</strong>
                  <span className="text-[10px] text-zinc-600">High problem context, zero babysitting.</span>
                </div>
              </div>
            </div>

            {/* TECH & DOMAIN ALLOCATION DONUT CHART */}
            <div className="p-6 rounded-3xl bg-white border-3 border-black shadow-[6px_6px_0px_#000] space-y-4">
              <div className="flex items-center justify-between pb-3 border-b-2 border-black">
                <div>
                  <span className="text-[10px] font-mono font-black uppercase text-blue-700 block">{domain.donutSubBadge}</span>
                  <h3 className="text-lg font-black text-black">Tech Stack Footprint</h3>
                </div>
                <span className="text-xs font-mono font-bold text-zinc-500">8.5 YRS</span>
              </div>

              <div className="flex items-center justify-between gap-4 py-2">
                <div className="relative w-36 h-36 shrink-0">
                  <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                    <circle cx="50" cy="50" r="38" fill="none" stroke="#E2E8F0" strokeWidth="14" />
                    {domain.donutArcs.map((arc, i) => (
                      <circle
                        key={i}
                        cx="50"
                        cy="50"
                        r="38"
                        fill="none"
                        stroke={arc.stroke}
                        strokeWidth="14"
                        strokeDasharray={arc.dash}
                        strokeDashoffset={arc.offset}
                      />
                    ))}
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center font-mono pointer-events-none">
                    <span className="text-xs font-black text-black">{domain.donutTitle}</span>
                    <span className="text-[9px] font-bold text-zinc-500">8.5 YRS</span>
                  </div>
                </div>

                <div className="flex-1 space-y-1.5 text-xs font-bold">
                  {domain.donutLegend.map((l) => (
                    <div key={l.name} className="flex items-center justify-between p-1 rounded-lg hover:bg-zinc-50">
                      <span className="flex items-center gap-1.5">
                        <span className="w-2.5 h-2.5 rounded-full border border-black" style={{ backgroundColor: l.color }} />
                        {l.name}
                      </span>
                      <span className="font-mono font-black">{l.pct} <span className="text-[10px] text-emerald-700">{l.tag}</span></span>
                    </div>
                  ))}
                </div>
              </div>

              {/* PILLAR 4: INSPECT PROCTORED LAB CODE DIFF TRIGGER */}
              <div className="pt-2 border-t border-zinc-100">
                <button
                  onClick={() => setCodeModalOpen(true)}
                  className="w-full py-2.5 px-3 rounded-2xl bg-black hover:bg-zinc-800 text-[#FFE600] font-mono font-black text-xs border-2 border-black shadow-[3px_3px_0px_#000] flex items-center justify-center gap-2"
                >
                  <span>🔍</span> Inspect Proctored Lab PR Diff &amp; Benchmark Logs (Pillar 4)
                </button>
              </div>
            </div>

            {/* CAREER IMPACT TIMELINE */}
            <div className="p-6 rounded-3xl bg-white border-3 border-black shadow-[6px_6px_0px_#000] space-y-4">
              <div className="flex items-center justify-between pb-3 border-b-2 border-black">
                <div>
                  <span className="text-[10px] font-mono font-black uppercase text-purple-700 block">PROVEN TRACK RECORD</span>
                  <h3 className="text-lg font-black text-black">Career Impact Timeline</h3>
                </div>
                <span className="text-xs font-mono font-bold text-zinc-500">3 VERIFIED ROLES</span>
              </div>

              <div className="space-y-3">
                <div className="p-3.5 rounded-2xl bg-zinc-50 border-2 border-black space-y-1">
                  <div className="flex items-center justify-between">
                    <h4 className="font-black text-xs text-black">Staff Systems Engineer • Zepto</h4>
                    <span className="font-mono text-[10px] text-zinc-500 font-bold">2023 - Present</span>
                  </div>
                  <p className="text-[11px] font-bold text-zinc-700">
                    Architected dark-store dispatch orchestrator. Cut latency by 38% and supported 480k daily orders with 99.99% uptime.
                  </p>
                </div>
                <div className="p-3.5 rounded-2xl bg-zinc-50 border-2 border-black space-y-1">
                  <div className="flex items-center justify-between">
                    <h4 className="font-black text-xs text-black">Senior Backend Engineer • Swiggy</h4>
                    <span className="font-mono text-[10px] text-zinc-500 font-bold">2020 - 2023</span>
                  </div>
                  <p className="text-[11px] font-bold text-zinc-700">
                    Built real-time delivery partner geo-spatial indexer. Handled 150,000 live drivers with 1-second pings in Java &amp; PostGIS.
                  </p>
                </div>
              </div>
            </div>

            {/* PILLAR 2: CRYPTOGRAPHIC 360° BLIND PEER & MANAGER VOUCHING */}
            <div className="p-6 rounded-3xl bg-white border-3 border-black shadow-[6px_6px_0px_#000] space-y-4">
              <div className="flex items-center justify-between pb-3 border-b-2 border-black">
                <div>
                  <span className="text-[10px] font-mono font-black uppercase text-blue-700 block">AUTHENTIC REPUTATION (PILLAR 2)</span>
                  <h3 className="text-lg font-black text-black">Cryptographic Peer Vouching</h3>
                </div>
                <span className="px-2.5 py-0.5 rounded-full bg-blue-100 text-blue-900 font-mono font-black text-[10px] border border-blue-400">
                  3/3 REHIRE GUARANTEE
                </span>
              </div>

              <div className="space-y-3">
                <div className="p-3.5 rounded-2xl bg-zinc-50 border-2 border-black space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="font-black text-xs text-black">VP of Engineering • Zepto</span>
                    <span className="text-[9px] font-mono font-bold bg-white px-2 py-0.5 rounded border border-zinc-300 text-zinc-600">@zepto.com VERIFIED</span>
                  </div>
                  <p className="text-[11px] font-bold text-zinc-700 italic">
                    &quot;Top 1% systems architect I&apos;ve managed. Unflappable during Sev-1 outages. Led the postmortem with zero finger-pointing.&quot;
                  </p>
                  <div className="flex items-center justify-between text-[9px] font-mono font-bold text-zinc-500 pt-1 border-t border-zinc-200">
                    <span>Prompt: &apos;Would you rehire in top 5%?&apos;</span>
                    <span className="text-emerald-700 font-black">Answer: Absolutely (100%)</span>
                  </div>
                </div>

                <div className="p-3.5 rounded-2xl bg-zinc-50 border-2 border-black space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="font-black text-xs text-black">Principal Staff Engineer (Peer) • Swiggy</span>
                    <span className="text-[9px] font-mono font-bold bg-white px-2 py-0.5 rounded border border-zinc-300 text-zinc-600">@swiggy.in VERIFIED</span>
                  </div>
                  <p className="text-[11px] font-bold text-zinc-700 italic">
                    &quot;Best RFC partner on the team. When our distributed cache had consistency race conditions, Vikram provided empirical profiling rather than dogma.&quot;
                  </p>
                </div>
              </div>
            </div>

          </div>

        </div>

        {/* BOTTOM FIXED DOCK */}
        {viewerMode === "employer" && (
          <div className="sticky bottom-4 z-30 p-3.5 rounded-2xl bg-black text-white border-3 border-black shadow-[8px_8px_0px_#000] flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#FFE600] text-black font-black flex items-center justify-center text-lg">
                ⚡
              </div>
              <div>
                <span className="text-xs font-black block">Ready to hire {candidateName}?</span>
                <span className="text-[10px] font-mono text-zinc-400">Guaranteed 7-day joining • Zero recruiter ghosting • Flexible CTC structuring</span>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => setActionModal({
                  open: true,
                  title: "⚡ Instant Fast-Track Interview",
                  body: `Initiating direct Fast-Track Interview with ${candidateName} under the ${domain.roleTitle} track. Bypassing initial screening.`,
                  confirmText: "Dispatch Fast-Track Slot",
                  btnColor: "bg-[#10B981]",
                })}
                className="px-5 py-2.5 rounded-xl bg-[#10B981] hover:bg-[#059669] text-black font-black text-xs border-2 border-black shadow-[2px_2px_0px_#000]"
              >
                <span>⚡</span> 1-Tap Fast-Track
              </button>
              <button
                onClick={() => setActionModal({
                  open: true,
                  title: "📜 Direct Offer Dispatch",
                  body: `Prepare and dispatch a certified digital offer letter for ${domain.roleTitle}.`,
                  confirmText: "Open Digital Offer Builder",
                  btnColor: "bg-[#FFE600]",
                })}
                className="px-4 py-2.5 rounded-xl bg-[#FFE600] hover:bg-yellow-400 text-black font-black text-xs border-2 border-black shadow-[2px_2px_0px_#000]"
              >
                Make Direct Offer
              </button>
            </div>
          </div>
        )}

      </main>

      {/* PILLAR 4: INTERACTIVE CODE DIFF MODAL */}
      {codeModalOpen && (
        <div className="fixed inset-0 bg-black/75 backdrop-blur-md z-50 flex items-center justify-center p-4">
          <div className="bg-[#090A0F] text-white rounded-3xl border-4 border-white shadow-[10px_10px_0px_#000] p-6 max-w-4xl w-full max-h-[85vh] flex flex-col space-y-4">
            <div className="flex items-center justify-between pb-3 border-b-2 border-zinc-800">
              <div className="flex items-center gap-3">
                <span className="w-3 h-3 rounded-full bg-[#10B981] animate-ping" />
                <div>
                  <span className="text-[10px] font-mono text-[#FFE600] font-bold block">VERIFIED CODE ARTIFACT • SHA256: e82f91a27c03</span>
                  <h3 className="font-black text-base md:text-lg text-white">Proctored Lab: Distributed Raft Heartbeat &amp; Mutex Concurrency</h3>
                </div>
              </div>
              <button
                onClick={() => setCodeModalOpen(false)}
                className="w-8 h-8 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-white font-black text-xs border border-zinc-600"
              >
                ✕
              </button>
            </div>

            <div className="flex items-center gap-2 border-b border-zinc-800 pb-2 text-xs font-mono font-bold">
              <button
                onClick={() => setCodeTab("go")}
                className={`px-3 py-1.5 rounded-lg ${codeTab === "go" ? "bg-[#FFE600] text-black font-black" : "bg-zinc-800 text-zinc-300"}`}
              >
                raft_worker.go
              </button>
              <button
                onClick={() => setCodeTab("race")}
                className={`px-3 py-1.5 rounded-lg ${codeTab === "race" ? "bg-[#FFE600] text-black font-black" : "bg-zinc-800 text-zinc-300"}`}
              >
                race_detector_test.log
              </button>
              <button
                onClick={() => setCodeTab("bench")}
                className={`px-3 py-1.5 rounded-lg ${codeTab === "bench" ? "bg-[#FFE600] text-black font-black" : "bg-zinc-800 text-zinc-300"}`}
              >
                benchmark_profile.txt
              </button>
            </div>

            <div className="flex-1 overflow-auto bg-black p-4 rounded-xl border border-zinc-800 font-mono text-xs leading-relaxed">
              <pre className="text-emerald-400">
                <code>{CODE_SNIPPETS[codeTab]}</code>
              </pre>
            </div>

            <div className="flex flex-wrap items-center justify-between pt-2 border-t border-zinc-800 text-xs font-mono text-zinc-400 gap-2">
              <span>✅ Compiler: Go 1.23 • Race Detector: PASS • Memory Allocations: 0 allocs/op</span>
              <button
                onClick={() => setCodeModalOpen(false)}
                className="px-4 py-2 rounded-xl bg-[#FFE600] text-black font-black font-sans text-xs border-2 border-black"
              >
                Close Viewer
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ACTION MODAL */}
      {actionModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl border-4 border-black shadow-[8px_8px_0px_#000] p-6 max-w-md w-full space-y-4">
            <div className="flex items-center justify-between pb-2 border-b-2 border-black">
              <h3 className="font-black text-lg text-black">{actionModal.title}</h3>
              <button
                onClick={() => setActionModal(null)}
                className="w-8 h-8 rounded-xl bg-zinc-100 hover:bg-zinc-200 border-2 border-black font-black text-xs"
              >
                ✕
              </button>
            </div>
            <p className="text-xs font-bold text-zinc-700 leading-relaxed">{actionModal.body}</p>
            <div className="pt-2 flex justify-end gap-2">
              <button
                onClick={() => setActionModal(null)}
                className="px-4 py-2 rounded-xl bg-zinc-200 text-black font-bold text-xs border-2 border-black"
              >
                Dismiss
              </button>
              <button
                onClick={() => {
                  alert(`Dispatched successfully to ${candidateName}!`);
                  setActionModal(null);
                }}
                className={`px-5 py-2 rounded-xl ${actionModal.btnColor} text-black font-black text-xs border-2 border-black shadow-sm`}
              >
                {actionModal.confirmText}
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
