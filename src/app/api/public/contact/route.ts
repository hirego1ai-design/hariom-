import { createHash } from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import { ApiError, enforceRateLimit, handleApiError, readValidatedJson } from "@/lib/apiSecurity";
import { prisma } from "@/lib/prisma";
import { sendEmail } from "@/lib/email";
import { buildPublicAppUrl } from "@/lib/env";
import { CONTACT_TOPICS, CONTACT_INQUIRY_TYPES, contactInquirySchema, escapeInquiryHtml, formatContactInquiry } from "@/lib/contactInquiry";

export const runtime = "nodejs";
export const maxDuration = 30;

// Stable per-admin IDs protect a saved inquiry from duplicate form retries.
function notificationId(requestId: string, userId: string) {
  const hash = createHash("sha256").update(`contact-inquiry:${requestId}:${userId}`).digest("hex");
  return `${hash.slice(0, 8)}-${hash.slice(8, 12)}-4${hash.slice(13, 16)}-a${hash.slice(17, 20)}-${hash.slice(20, 32)}`;
}

export async function POST(request: NextRequest) {
  try {
    await enforceRateLimit(request, "public_contact_inquiry", 5, 60_000);
    const inquiry = await readValidatedJson(request, contactInquirySchema, 16_384);
    const title = `Website inquiry: ${CONTACT_TOPICS[inquiry.topic]}`;
    const message = formatContactInquiry(inquiry);
    const admins = await prisma.user.findMany({ where: { role: "ADMIN" }, select: { id: true } });
    if (!admins.length) throw new ApiError("Our inquiry desk is temporarily unavailable. Please email support@hiregoai.com.", 503);
    const ids = admins.map((admin) => notificationId(inquiry.requestId, admin.id));
    // Persist before contacting the external mail service. Never confirm an unsaved lead.
    const created = await prisma.notification.createMany({
      data: admins.map((admin, index) => ({
        id: ids[index],
        userId: admin.id,
        title,
        message,
        type: CONTACT_INQUIRY_TYPES[0],
      })),
      skipDuplicates: true,
    });
    if (created.count > 0) {
      let accepted = false;
      try {
        const inboxUrl = buildPublicAppUrl("/admin/contact-inquiries");
        const result = await sendEmail({
          to: "rahul@hiregoai.com",
          subject: title,
          text: `New website inquiry received.\n\n${message}\n\nReview in the admin inbox: ${inboxUrl}`,
          html: `<h2>New website inquiry received</h2><p style="white-space:pre-wrap;line-height:1.6">${escapeInquiryHtml(message)}</p><p><a href="${escapeInquiryHtml(inboxUrl)}">Review in the admin inbox</a></p>`,
        });
        accepted = result.success && Boolean(result.provider);
      } catch {
        console.error("[Contact Inquiry] Email dispatch failed.");
      }
      try {
        await prisma.notification.updateMany({
          where: { id: { in: ids }, type: CONTACT_INQUIRY_TYPES[0] },
          data: { type: accepted ? CONTACT_INQUIRY_TYPES[1] : CONTACT_INQUIRY_TYPES[2] },
        });
      } catch {
        // The original saved inquiry is still visible with its pending status.
        console.error("[Contact Inquiry] Unable to update email dispatch status.");
      }
    }
    return NextResponse.json({ success: true, reference: inquiry.requestId }, { status: created.count > 0 ? 201 : 200, headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    return handleApiError(error);
  }
}
