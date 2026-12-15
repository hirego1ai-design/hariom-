import type { Metadata } from "next";
import MarketingShell from "@/components/marketing/MarketingShell";
import { marketingMetadata } from "@/lib/marketingMetadata";
import { ServicesHero } from "./_components/ServicesHero";
import { CandidateConsole } from "./_components/CandidateConsole";
import { EnterpriseServiceMatrix } from "./_components/EnterpriseServiceMatrix";
import { HiringOsArchitecture } from "./_components/HiringOsArchitecture";
import { DeliveryPipeline } from "./_components/DeliveryPipeline";
import { EnterpriseComparison } from "./_components/EnterpriseComparison";
import { EnterpriseCta } from "./_components/EnterpriseCta";

export const metadata: Metadata = marketingMetadata({
  path: "/services",
  title: "HireGo AI Services | Enterprise Hiring Operating System & Managed Recruitment",
  description:
    "HireGo AI operates as the autonomous Hiring Operating System for modern tech teams and global MNCs. Sourcing, screening, proctored testing, and interview transfer—while employer conducts final interviews.",
  image: "/marketing/og/services.webp",
});

export default function ServicesPage() {
  return (
    <MarketingShell>
      <div className="relative overflow-hidden bg-[#01050b] text-white">
        {/* Subtle Luxury Ambient Glows (Zero text-blocking clutter) */}
        <div className="pointer-events-none absolute -top-40 left-1/2 -translate-x-1/2 h-[500px] w-[900px] rounded-full bg-gradient-to-b from-blue-600/15 via-emerald-600/10 to-transparent blur-3xl" />
        <div className="pointer-events-none absolute top-[1200px] -right-40 h-[600px] w-[600px] rounded-full bg-blue-600/10 blur-[120px]" />
        <div className="pointer-events-none absolute top-[2400px] -left-40 h-[600px] w-[600px] rounded-full bg-emerald-600/10 blur-[120px]" />

        {/* 1. HERO SECTION */}
        <ServicesHero />
        <CandidateConsole />
        <EnterpriseServiceMatrix />
        <HiringOsArchitecture />
        <DeliveryPipeline />
        <EnterpriseComparison />
        <EnterpriseCta />

        {/* Structured Data JSON-LD */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify([
              {
                "@context": "https://schema.org",
                "@type": "BreadcrumbList",
                itemListElement: [
                  { "@type": "ListItem", position: 1, name: "Home", item: "https://www.hiregoai.com" },
                  { "@type": "ListItem", position: 2, name: "Services", item: "https://www.hiregoai.com/services" },
                ],
              },
              {
                "@context": "https://schema.org",
                "@type": "Service",
                name: "HireGo AI Hiring Operating System & Managed Recruitment",
                description:
                  "Autonomous recruitment operations, verified candidate video resumes, proctored coding assessments, and zero-upfront Pay on Joining managed hiring with human-controlled hiring decisions.",
                provider: {
                  "@type": "Organization",
                  name: "HireGo AI",
                  url: "https://www.hiregoai.com",
                  logo: "https://www.hiregoai.com/marketing/hirego-logo-hd.png",
                },
                url: "https://www.hiregoai.com/services",
              },
            ]),
          }}
        />
      </div>
    </MarketingShell>
  );
}
