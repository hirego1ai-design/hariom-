import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { requireAdminSession } from "@/lib/routeAuthorization";
import { ApiError, enforceRateLimit, handleApiError, readValidatedJson } from "@/lib/apiSecurity";
import { CONTACT_INQUIRY_TYPES } from "@/lib/contactInquiry";

const PAGE_SIZE = 25;
const querySchema = z.object({
  page: z.coerce.number().int().min(1).max(10_000).default(1),
  search: z.string().trim().max(120).default(""),
});
const reviewSchema = z.object({ id: z.string().uuid(), isRead: z.boolean() }).strict();

export async function GET(request: NextRequest) {
  try {
    const admin = await requireAdminSession(request);
    await enforceRateLimit(request, "admin_contact_inquiries_read", 60, 60_000);
    const query = querySchema.parse(Object.fromEntries(request.nextUrl.searchParams.entries()));
    const scope = { userId: admin.id, type: { in: [...CONTACT_INQUIRY_TYPES] } };
    const where = {
      ...scope,
      ...(query.search ? { OR: [
        { title: { contains: query.search, mode: "insensitive" as const } },
        { message: { contains: query.search, mode: "insensitive" as const } },
      ] } : {}),
    };
    const [inquiries, total, unread] = await prisma.$transaction([
      prisma.notification.findMany({ where, orderBy: [{ createdAt: "desc" }, { id: "desc" }], skip: (query.page - 1) * PAGE_SIZE, take: PAGE_SIZE }),
      prisma.notification.count({ where }),
      prisma.notification.count({ where: { ...scope, isRead: false } }),
    ]);
    return NextResponse.json({ success: true, inquiries, total, unread, pageSize: PAGE_SIZE }, { headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    return handleApiError(error);
  }
}

export async function PUT(request: NextRequest) {
  try {
    const admin = await requireAdminSession(request);
    await enforceRateLimit(request, "admin_contact_inquiries_review", 60, 60_000);
    const body = await readValidatedJson(request, reviewSchema);
    const result = await prisma.notification.updateMany({
      where: { id: body.id, userId: admin.id, type: { in: [...CONTACT_INQUIRY_TYPES] } },
      data: { isRead: body.isRead },
    });
    if (!result.count) throw new ApiError("Inquiry not found.", 404);
    return NextResponse.json({ success: true });
  } catch (error) {
    return handleApiError(error);
  }
}
