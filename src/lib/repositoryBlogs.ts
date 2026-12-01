import type { EditorialContent, User } from "@prisma/client";
import { z } from "zod";
import { editorialPayloadSchema, normalizeEditorialPayload, validateEditorialPublication } from "@/lib/contentCms";
import entries from "@/content/repository-blogs.json";

export type PublicEditorialItem = Pick<EditorialContent,
  "id" | "type" | "slug" | "title" | "excerpt" | "category" | "tags" |
  "contentHtml" | "contentText" | "featuredImageFileId" | "featuredImageAlt" |
  "ogImageFileId" | "seoTitle" | "seoDescription" | "canonicalUrl" |
  "publishedAt" | "scheduledAt" | "createdAt" | "updatedAt" |
  "dateline" | "companyBoilerplate" | "mediaContactName" | "mediaContactEmail" | "mediaContactPhone"
> & { author: Pick<User, "name"> };

const repositorySchema = editorialPayloadSchema.extend({
  type: z.literal("BLOG"),
  publishedAt: z.string().datetime(),
  updatedAt: z.string().datetime(),
});
const posts: PublicEditorialItem[] = entries.map((entry) => {
  const raw = repositorySchema.parse(entry);
  const payload = normalizeEditorialPayload(raw);
  validateEditorialPublication({ ...payload, status: "PUBLISHED" });
  if (payload.inlineMediaFileIds.length || payload.featuredImageFileId || payload.ogImageFileId) {
    throw new Error("Repository blogs must not reference unverified CMS media.");
  }
  const published = new Date(raw.publishedAt);
  const updated = new Date(raw.updatedAt);
  if (updated < published) throw new Error("Invalid repository blog dates.");
  return {
    ...payload,
    id: `repo-blog:${payload.slug}`,
    canonicalUrl: `https://www.hiregoai.com/blog/${payload.slug}`,
    author: { name: "HireGo AI Editorial Team" },
    createdAt: published, publishedAt: published, updatedAt: updated, scheduledAt: null,
    dateline: null, companyBoilerplate: null, mediaContactName: null,
    mediaContactEmail: null, mediaContactPhone: null,
  };
});
if (new Set(posts.map((post) => post.slug)).size !== posts.length) throw new Error("Duplicate repository blog slug.");

export function repositoryBlogs(now = new Date()) {
  return posts.filter((post) => post.publishedAt && post.publishedAt <= now);
}

export function repositoryBlog(slug: string) {
  return repositoryBlogs().find((post) => post.slug === slug) ?? null;
}

export function mergePublicEditorial(cms: PublicEditorialItem[], includeRepository: boolean) {
  const keys = new Set(cms.map((item) => `${item.type}:${item.slug}`));
  return [...cms, ...(includeRepository ? repositoryBlogs().filter((item) => !keys.has(`${item.type}:${item.slug}`)) : [])]
    .sort((a, b) => (b.publishedAt ?? b.scheduledAt ?? b.createdAt).getTime() -
      (a.publishedAt ?? a.scheduledAt ?? a.createdAt).getTime()).slice(0, 60);
}
