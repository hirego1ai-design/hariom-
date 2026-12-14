import fs from "node:fs";
import test from "node:test";
import assert from "node:assert/strict";

function read(path: string) {
  return fs.readFileSync(new URL(path, import.meta.url), "utf8");
}

test("public job discovery and details share one eligibility policy", () => {
  const listPage = read("../app/jobs/page.tsx");
  const searchRoute = read("../app/api/jobs/search/route.ts");
  const publicJobs = read("../lib/publicJobs.ts");

  assert.match(listPage, /activePublicJobWhere\(new Date\(\)\)/);
  assert.match(listPage, /public-jobs-initial-v2/);
  assert.match(searchRoute, /activePublicJobWhere\(new Date\(\)\)/);
  assert.match(publicJobs, /NOT:\s*\{\s*aiFocusAreas:\s*"QA_TEST_PUBLIC_JOB"\s*\}/);
});

test("candidate navigation exposes interviews and removes the dead dashboard chat destination", () => {
  const sidebar = read("../components/candidate/CandidateSidebar.tsx");
  const dashboard = read("../app/dashboard/page.tsx");
  const legacyChat = read("../app/messages/chat/page.tsx");

  assert.match(sidebar, /label:\s*"Interviews",\s*href:\s*"\/interviews"/);
  assert.match(dashboard, /fetch\("\/api\/interviews"/);
  assert.match(dashboard, /href="\/interviews"/);
  assert.doesNotMatch(dashboard, /\/messages\/chat/);
  assert.match(legacyChat, /redirect\("\/notifications"\)/);
});

test("employer mobile navigation keeps every primary tool reachable", () => {
  const sidebar = read("../components/employer/EmployerSidebar.tsx");

  assert.match(sidebar, /const mobilePrimaryItems = employerNavItems\.slice\(0, 4\)/);
  assert.match(sidebar, /const mobileMoreItems = employerNavItems\.slice\(4\)/);
  assert.match(sidebar, /aria-label="More employer tools"/);
  assert.match(sidebar, /mobileMoreItems\.map/);
});

test("public post-job funnel sends employers to account or job creation", () => {
  const marketing = read("../components/marketing/MarketingPage.tsx");
  const signIn = read("../app/employer/employer-sign-in/page.tsx");
  const freePosting = read("../app/free-job-posting/page.tsx");

  assert.match(marketing, /function PostJobPublicContent/);
  assert.match(marketing, /Create Employer Account/);
  assert.match(marketing, /create-job-basic-info/);
  assert.match(signIn, /const redirectParam = searchParams\.get\("redirect"\)/);
  assert.match(signIn, /const safeRedirect/);
  assert.match(signIn, /router\.replace\(safeRedirect\)/);
  assert.match(freePosting, /Sign In & Post/);
});

test("skipping candidate onboarding steps does not clear persisted qualifications", () => {
  const education = read("../app/onboarding/education/page.tsx");
  const experience = read("../app/onboarding/experience/page.tsx");
  const skills = read("../app/onboarding/skills/page.tsx");

  assert.doesNotMatch(education, /handleSkip = \(\) => persistEducationAndContinue\(\[\]\)/);
  assert.doesNotMatch(experience, /handleSkip = \(\) => void persistExperienceAndContinue\(\[\], 0\)/);
  assert.doesNotMatch(skills, /onClick=\{\(\) => void saveAndContinue\(\[\]\)\}/);
  for (const [source, expectedStep, nextRoute] of [
    [education, 4, "experience"],
    [experience, 5, "skills"],
    [skills, 6, "resume-upload"],
  ] as const) {
    assert.match(source, /const handleSkip = \(\) => \{/);
    assert.match(source, new RegExp(`markStepComplete\\(${expectedStep}\\);\\s*router\\.push\\("\\/onboarding\\/${nextRoute}"\\)`));
  }
});


test("public consultation requests persist before email and never simulate success", () => {
  const form = read("../components/marketing/ContactFormView.tsx");
  const route = read("../app/api/public/contact/route.ts");
  const admin = read("../app/api/admin/contact-inquiries/route.ts");
  const normal = read("../app/api/notifications/route.ts");
  assert.match(form, /fetch\("\/api\/public\/contact"/);
  assert.doesNotMatch(form, /setTimeout/);
  assert.match(form, /!response.ok \|\| !result.success/);
  assert.ok(route.indexOf("prisma.notification.createMany") < route.indexOf("await sendEmail"));
  assert.match(route, /to: "rahul@hiregoai.com"/);
  assert.match(route, /skipDuplicates: true/);
  assert.match(route, /readValidatedJson\(request, contactInquirySchema/);
  assert.match(admin, /requireAdminSession\(request\)/);
  assert.match(admin, /userId: admin.id/);
  assert.match(normal, /notIn: \[\.\.\.CONTACT_INQUIRY_TYPES\]/);
});

test("self-serve pricing uses the live catalogue and displays all configured benefits", () => {
  const pricing = read("../components/marketing/EmployerPricingPreview.tsx");
  assert.match(pricing, /fetch\("\/api\/public\/employer-pricing"/);
  assert.doesNotMatch(pricing, /DEFAULT_PLANS|DEFAULT_COPILOT|slice\(0, 4\)/);
  assert.match(pricing, /\(plan.marketingBenefits \|\| \[\]\)\.map/);
});


test("pricing service showcases use compact scoped layouts and preserve customer routes", () => {
  const marketing = read("../components/marketing/MarketingPage.tsx");
  const showcase = read("../components/marketing/PricingServiceShowcase.tsx");
  const css = read("../components/marketing/PricingServiceShowcase.module.css");
  assert.match(marketing, /<PricingServiceShowcase \/>/);
  assert.match(showcase, /AI Hiring Co-Pilot: Put Repetitive Hiring Operations on Autopilot\./);
  assert.match(showcase, /Managed Hiring: Don’t Want to Manage Software\? We Deliver the Entire Hire\./);
  for (const path of ["/ai-hiring-copilot", "/features", "/employer/managed-hiring/request", "/pay-per-hire", "/contact?topic=managed-hiring"]) {
    assert.ok(showcase.includes(path));
  }
  assert.match(css, /padding: clamp\(18px, 2\.2vw, 30px\)/);
  assert.match(css, /@container \(min-width: 830px\)/);
  assert.doesNotMatch(showcase, /Aarav Sharma|42 Sourced|96% Match/);
});
