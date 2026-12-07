"use client";

import * as React from "react";
import { Loader2, Mail, Send, Trash2 } from "lucide-react";
import {
  deleteInquiryLeadAction,
  replyInquiryLeadAction,
  updateInquiryLeadAction,
} from "@/actions/portfolio";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import type { InquiryLeadData, LeadStatusType } from "@/types/portfolio";

export function AdminLeadsTab({
  initialLeads,
  onNotify,
  onRefresh,
}: {
  initialLeads: InquiryLeadData[];
  onNotify: (ok: boolean, msg: string) => void;
  onRefresh: () => void;
}) {
  const [filter, setFilter] = React.useState<LeadStatusType | "ALL">("ALL");
  const [replyingTo, setReplyingTo] = React.useState<InquiryLeadData | null>(
    null
  );
  const [subject, setSubject] = React.useState("");
  const [replyBody, setReplyBody] = React.useState("");
  const [busyId, setBusyId] = React.useState<string | null>(null);

  const handleStatusChange = async (
    lead: InquiryLeadData,
    status: LeadStatusType
  ) => {
    setBusyId(lead.id);
    const res = await updateInquiryLeadAction({
      id: lead.id,
      status,
      adminNotes: lead.adminNotes ?? undefined,
    });
    setBusyId(null);
    onNotify(res.ok, res.message);
    if (res.ok) onRefresh();
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Hapus inquiry lead ini?")) return;
    setBusyId(id);
    const res = await deleteInquiryLeadAction(id);
    setBusyId(null);
    onNotify(res.ok, res.message);
    if (res.ok) onRefresh();
  };

  const openReply = (lead: InquiryLeadData) => {
    setReplyingTo(lead);
    setSubject(`Re: ${lead.topic} — Eddo Gustian`);
    setReplyBody(
      `Halo ${lead.name},\n\nTerima kasih telah menghubungi saya terkait ${lead.topic}.\n\n`
    );
  };

  const handleSendReply = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!replyingTo) return;
    setBusyId(replyingTo.id);
    const res = await replyInquiryLeadAction({
      id: replyingTo.id,
      toEmail: replyingTo.email,
      subject,
      replyBody,
    });
    setBusyId(null);
    onNotify(res.ok, res.message);
    if (res.ok) {
      setReplyingTo(null);
      onRefresh();
    }
  };

  const filtered =
    filter === "ALL"
      ? initialLeads
      : initialLeads.filter((l) => l.status === filter);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex gap-1.5">
          {(["ALL", "NEW", "CONTACTED", "CLOSED"] as const).map((st) => (
            <button
              key={st}
              type="button"
              onClick={() => setFilter(st)}
              className={`px-3 py-1.5 rounded-md font-mono text-xs border cursor-pointer ${
                filter === st
                  ? "bg-zinc-950 text-white border-zinc-950"
                  : "bg-white text-zinc-600 border-zinc-200"
              }`}
            >
              {st}
            </button>
          ))}
        </div>
        <span className="font-mono text-xs text-zinc-500">
          Total: {filtered.length} prospek
        </span>
      </div>

      {replyingTo && (
        <form
          onSubmit={handleSendReply}
          className="rounded-xl border border-zinc-300 bg-white p-5 space-y-3"
        >
          <div className="flex items-center justify-between">
            <h4 className="text-sm font-bold text-zinc-950">
              Balas Email ke {replyingTo.name} ({replyingTo.email})
            </h4>
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={() => setReplyingTo(null)}
            >
              Batal
            </Button>
          </div>
          <Input
            required
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            className="h-9 text-xs"
          />
          <Textarea
            required
            rows={4}
            value={replyBody}
            onChange={(e) => setReplyBody(e.target.value)}
            className="text-xs"
          />
          <div className="flex justify-end gap-2">
            <a
              href={`mailto:${replyingTo.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(replyBody)}`}
              className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 px-3 h-9 text-xs font-medium hover:bg-zinc-50"
            >
              Buka Mail Client
            </a>
            <Button
              type="submit"
              disabled={busyId === replyingTo.id}
              className="bg-zinc-950 text-white h-9 px-4 text-xs"
            >
              {busyId === replyingTo.id ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
              ) : (
                <Send className="w-3.5 h-3.5" />
              )}
              Kirim via Resend
            </Button>
          </div>
        </form>
      )}

      {filtered.length === 0 ? (
        <div className="rounded-xl border border-dashed border-zinc-300 bg-white p-10 text-center font-mono text-xs text-zinc-500">
          Belum ada inquiry lead pada status ini.
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map((lead) => (
            <div
              key={lead.id}
              className="rounded-xl border border-zinc-200 bg-white p-5 space-y-3"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-sm font-bold text-zinc-950">
                      {lead.name}
                    </span>
                    <span className="font-mono text-xs text-zinc-500">
                      {lead.email}
                    </span>
                    {lead.company && (
                      <Badge variant="outline" className="text-[10px]">
                        {lead.company}
                      </Badge>
                    )}
                    <Badge
                      className={`font-mono text-[10px] ${
                        lead.status === "NEW"
                          ? "bg-emerald-600 text-white"
                          : lead.status === "CONTACTED"
                            ? "bg-zinc-800 text-white"
                            : "bg-zinc-200 text-zinc-700"
                      }`}
                    >
                      {lead.status}
                    </Badge>
                  </div>
                  <p className="font-mono text-[11px] text-zinc-500">
                    Topik: {lead.topic}
                    {lead.packageSlug ? ` · Paket: ${lead.packageSlug}` : ""}
                    {lead.budget ? ` · Budget: ${lead.budget}` : ""} ·{" "}
                    {new Date(lead.createdAt).toLocaleString("id-ID")}
                  </p>
                </div>

                <div className="flex items-center gap-1.5">
                  <select
                    value={lead.status}
                    disabled={busyId === lead.id}
                    onChange={(e) =>
                      handleStatusChange(
                        lead,
                        e.target.value as LeadStatusType
                      )
                    }
                    className="h-8 rounded-md border border-zinc-200 bg-white px-2 font-mono text-xs"
                  >
                    <option value="NEW">NEW</option>
                    <option value="CONTACTED">CONTACTED</option>
                    <option value="CLOSED">CLOSED</option>
                  </select>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => openReply(lead)}
                    className="h-8 text-xs"
                  >
                    <Mail className="w-3.5 h-3.5" />
                    Balas
                  </Button>
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon-sm"
                    onClick={() => handleDelete(lead.id)}
                  >
                    <Trash2 className="w-3.5 h-3.5 text-red-600" />
                  </Button>
                </div>
              </div>

              <p className="text-sm text-zinc-700 leading-relaxed whitespace-pre-line rounded-lg bg-zinc-50 border border-zinc-100 p-3">
                {lead.message}
              </p>

              {lead.adminNotes && (
                <p className="font-mono text-[11px] text-zinc-500 whitespace-pre-line">
                  Catatan: {lead.adminNotes}
                </p>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
