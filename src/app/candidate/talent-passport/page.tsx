import TalentPassportMaster from "@/components/candidate/TalentPassportMaster";

export const metadata = {
  title: "Talent Passport 2.0 | HireGo AI",
  description: "Evidence-backed 100/100 candidate profile with 360 radar, live speech metrics, and multi-domain role lens.",
};

export default function CandidateTalentPassportPage() {
  return <TalentPassportMaster mode="employer" candidateName="Vikram Aditya" />;
}
