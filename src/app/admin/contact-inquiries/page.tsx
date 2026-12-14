"use client";

import { useCallback, useEffect, useState } from "react";
import AdminHeader from "@/components/admin/AdminHeader";
import AdminSidebar from "@/components/admin/AdminSidebar";

type Inquiry = { id: string; title: string; message: string; isRead: boolean; type: string; createdAt: string };
const emailStatus: Record<string, { label: string; color: string }> = {
  CONTACT_INQUIRY_PENDING: { label: "Email status pending", color: "text-amber-300 bg-amber-500/10" },
  CONTACT_INQUIRY_EMAIL_ACCEPTED: { label: "Email accepted by provider", color: "text-emerald-300 bg-emerald-500/10" },
  CONTACT_INQUIRY_EMAIL_FAILED: { label: "Email dispatch failed", color: "text-red-300 bg-red-500/10" },
};

export default function AdminContactInquiriesPage() {
  const [inquiries, setInquiries] = useState<Inquiry[]>([]);
  const [total, setTotal] = useState(0);
  const [unread, setUnread] = useState(0);
  const [pageSize, setPageSize] = useState(25);
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const params = new URLSearchParams({ page: String(page), search: query });
      const response = await fetch(`/api/admin/contact-inquiries?${params}`, { cache: "no-store" });
      const body = await response.json();
      if (!response.ok || !body.success || !Array.isArray(body.inquiries)) throw new Error(body.error || "Unable to load website inquiries.");
      setInquiries(body.inquiries);
      setTotal(body.total);
      setUnread(body.unread);
      setPageSize(body.pageSize);
    } catch (cause) {
      setInquiries([]);
      setError(cause instanceof Error ? cause.message : "Unable to load website inquiries.");
    } finally {
      setLoading(false);
    }
  }, [page, query]);

  useEffect(() => { void load(); }, [load]);

  async function review(inquiry: Inquiry) {
    setBusy(inquiry.id);
    setError("");
    try {
      const response = await fetch("/api/admin/contact-inquiries", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: inquiry.id, isRead: !inquiry.isRead }),
      });
      const body = await response.json();
      if (!response.ok || !body.success) throw new Error(body.error || "Unable to update inquiry.");
      await load();
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Unable to update inquiry.");
    } finally {
      setBusy(null);
    }
  }

  return (
    <div className="min-h-screen bg-[#0A0A0C] text-white">
      <AdminSidebar />
      <AdminHeader title="Website Inquiries" subtitle="Contact submissions and email notification status" />
      <main className="mx-auto max-w-[1600px] px-4 pb-12 pt-28 sm:px-6 md:ml-[116px] lg:px-10">
        <div className="space-y-5">
          <header className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h1 className="text-2xl font-bold">Website inquiries</h1>
              <p className="mt-2 text-sm text-white/60">Review public contact and pricing-plan requests sent to your admin inbox. These are inquiries, not confirmed hiring mandates.</p>
            </div>
            <button type="button" onClick={() => void load()} disabled={loading} className="rounded-xl border border-white/15 px-4 py-2 text-sm font-semibold hover:bg-white/10 disabled:opacity-50">Refresh</button>
          </header>
          <div className="rounded-2xl border border-white/10 bg-[#17171C] p-4 sm:p-5">
            <div className="flex flex-wrap gap-6">
              <div><p className="text-xs text-white/60">Matching inquiries</p><p className="mt-1 text-2xl font-bold">{total}</p></div>
              <div><p className="text-xs text-white/60">Awaiting your review</p><p className="mt-1 text-2xl font-bold text-amber-300">{unread}</p></div>
            </div>
            <form className="mt-4 flex flex-wrap gap-2" onSubmit={(e) => { e.preventDefault(); setPage(1); setQuery(search.trim()); }}>
              <label className="sr-only" htmlFor="inquiry-search">Search website inquiries</label>
              <input id="inquiry-search" value={search} onChange={(e) => setSearch(e.target.value)} maxLength={120} placeholder="Search by company, email, topic or reference" className="min-w-0 flex-1 rounded-xl border border-white/10 bg-black/30 px-3 py-2 text-sm text-white" />
              <button className="rounded-xl bg-primary px-4 py-2 text-sm font-semibold" type="submit">Search</button>
            </form>
          </div>
          {error && <div role="alert" className="rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-200">{error}</div>}
          {loading ? <p role="status" className="text-sm text-white/60">Loading inquiries…</p> : !error && !inquiries.length ? <p className="rounded-2xl border border-white/10 bg-[#17171C] p-6 text-sm text-white/60">No matching inquiries yet.</p> : (
            <div className="grid gap-4 xl:grid-cols-2">
              {inquiries.map((inquiry) => {
                const status = emailStatus[inquiry.type] || emailStatus.CONTACT_INQUIRY_PENDING;
                return (
                  <article key={inquiry.id} className="min-w-0 rounded-2xl border border-white/10 bg-[#17171C] p-5">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div className="min-w-0">
                        <h2 className="text-base font-bold break-words">{inquiry.title}</h2>
                        <p className="mt-1 text-xs text-white/50">{new Date(inquiry.createdAt).toLocaleString("en-IN", { timeZone: "Asia/Kolkata" })} IST</p>
                      </div>
                      <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${inquiry.isRead ? "bg-white/5 text-white/60" : "bg-blue-500/15 text-blue-300"}`}>{inquiry.isRead ? "Reviewed" : "New"}</span>
                    </div>
                    <p className={`mt-3 inline-block rounded-lg px-3 py-1.5 text-xs font-semibold ${status.color}`}>{status.label}</p>
                    <div className="mt-4 whitespace-pre-wrap break-words rounded-xl bg-black/25 p-4 text-sm leading-relaxed text-white/80">{inquiry.message}</div>
                    <button onClick={() => void review(inquiry)} disabled={busy !== null} className="mt-4 rounded-xl border border-white/15 px-4 py-2 text-sm font-semibold hover:bg-white/10 disabled:opacity-50" type="button">{busy === inquiry.id ? "Saving…" : inquiry.isRead ? "Mark as new" : "Mark reviewed"}</button>
                  </article>
                );
              })}
            </div>
          )}
          <div className="flex items-center gap-3">
            <button type="button" disabled={loading || page <= 1} onClick={() => setPage((value) => value - 1)} className="rounded-lg border border-white/15 px-3 py-2 text-sm disabled:opacity-30">Previous</button>
            <span className="text-sm text-white/60">Page {page} of {Math.max(1, Math.ceil(total / pageSize))}</span>
            <button type="button" disabled={loading || page * pageSize >= total} onClick={() => setPage((value) => value + 1)} className="rounded-lg border border-white/15 px-3 py-2 text-sm disabled:opacity-30">Next</button>
          </div>
        </div>
      </main>
    </div>
  );
}
