import { z } from "zod";

export const CONTACT_TOPICS = {
  "flat-charge-hiring": "Fixed Flat Charge Plan",
  "managed-hiring": "Standard Managed Hire (8.33%)",
  "tech-hiring": "Tech & Specialist Hire (10%)",
  "executive-search": "Executive & Leadership Search",
  "enterprise-hiring": "Enterprise Volume Hiring",
  "software-plans": "Software & AI Co-Pilot Plans",
  general: "General Inquiry",
} as const;

export const CONTACT_TIMELINES = {
  immediate: "Immediate (1–2 weeks)",
  "30days": "Within 30 days",
  exploring: "Planning / exploring",
} as const;

export const CONTACT_INQUIRY_TYPES = [
  "CONTACT_INQUIRY_PENDING",
  "CONTACT_INQUIRY_EMAIL_ACCEPTED",
  "CONTACT_INQUIRY_EMAIL_FAILED",
] as const;

export const contactInquirySchema = z.object({
  requestId: z.string().uuid(),
  topic: z.enum(["flat-charge-hiring", "managed-hiring", "tech-hiring", "executive-search", "enterprise-hiring", "software-plans", "general"]),
  fullName: z.string().trim().min(2).max(120),
  workEmail: z.string().trim().email().max(254).transform((email) => email.toLowerCase()),
  companyName: z.string().trim().min(1).max(180),
  phoneNumber: z.string().trim().max(60).optional().default(""),
  roleTitle: z.string().trim().min(1).max(300),
  timeline: z.enum(["immediate", "30days", "exploring"]),
  message: z.string().trim().max(3000).optional().default(""),
}).strict();

export type ContactInquiry = z.infer<typeof contactInquirySchema>;

export function formatContactInquiry(inquiry: ContactInquiry) {
  return [
    `Reference: ${inquiry.requestId}`,
    `Topic: ${CONTACT_TOPICS[inquiry.topic]}`,
    `Name: ${inquiry.fullName}`,
    `Email: ${inquiry.workEmail}`,
    `Company: ${inquiry.companyName}`,
    `Phone / WhatsApp: ${inquiry.phoneNumber || "Not provided"}`,
    `Hiring requirement / inquiry: ${inquiry.roleTitle}`,
    `Timeline: ${CONTACT_TIMELINES[inquiry.timeline]}`,
    `Additional context: ${inquiry.message || "Not provided"}`,
  ].join("\n");
}

export function escapeInquiryHtml(value: string) {
  return value.replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[char] || char));
}
