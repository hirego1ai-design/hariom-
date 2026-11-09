import TalentPassportMaster from "@/components/candidate/TalentPassportMaster";

export const metadata = {
  title: "Employer Talent Passport View | HireGo AI",
  description: "Instant 10-second hiring decision engine with 360 radar, live speech metrics, verified code diffs, and fast-track dispatch.",
};

export default function EmployerTalentPassportPage() {
  return <TalentPassportMaster mode="employer" candidateName="Vikram Aditya" />;
}
