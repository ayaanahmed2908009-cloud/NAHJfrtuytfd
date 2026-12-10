import { useEffect, useRef, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  Plus, Trash2, Pencil, CalendarDays, Clock, MapPin, Users, Download, Upload, Link2, ImageIcon,
  PlayCircle, Loader2, X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { PROGRAM_STYLES, youtubeId } from "@/lib/sessions";
import type { PublicSession, SessionRegistration, SessionMediaItem } from "@shared/schema";

type SessionForm = {
  programId: string;
  titleEn: string; titleAr: string;
  speakerNameEn: string; speakerNameAr: string;
  speakerTitleEn: string; speakerTitleAr: string;
  descriptionEn: string; descriptionAr: string;
  sessionDate: string; startTime: string; endTime: string;
  locationEn: string; locationAr: string;
  capacity: string;
  registrationOpen: boolean;
};

const EMPTY_FORM: SessionForm = {
  programId: "resala", titleEn: "", titleAr: "", speakerNameEn: "", speakerNameAr: "",
  speakerTitleEn: "", speakerTitleAr: "", descriptionEn: "", descriptionAr: "",
  sessionDate: "", startTime: "18:00", endTime: "20:00", locationEn: "", locationAr: "",
  capacity: "", registrationOpen: true,
};

function toForm(s: PublicSession): SessionForm {
  return {
    programId: s.programId, titleEn: s.titleEn, titleAr: s.titleAr,
    speakerNameEn: s.speakerNameEn ?? "", speakerNameAr: s.speakerNameAr ?? "",
    speakerTitleEn: s.speakerTitleEn ?? "", speakerTitleAr: s.speakerTitleAr ?? "",
    descriptionEn: s.descriptionEn ?? "", descriptionAr: s.descriptionAr ?? "",
    sessionDate: s.sessionDate, startTime: s.startTime, endTime: s.endTime,
    locationEn: s.locationEn ?? "", locationAr: s.locationAr ?? "",
    capacity: s.capacity == null ? "" : String(s.capacity),
    registrationOpen: s.registrationOpen,
  };
}

function toPayload(f: SessionForm) {
  const opt = (v: string) => (v.trim() ? v.trim() : null);
  return {
    programId: f.programId,
    titleEn: f.titleEn.trim(), titleAr: f.titleAr.trim(),
    speakerNameEn: opt(f.speakerNameEn), speakerNameAr: opt(f.speakerNameAr),
    speakerTitleEn: opt(f.speakerTitleEn), speakerTitleAr: opt(f.speakerTitleAr),
    descriptionEn: opt(f.descriptionEn), descriptionAr: opt(f.descriptionAr),
    sessionDate: f.sessionDate, startTime: f.startTime, endTime: f.endTime,
    locationEn: opt(f.locationEn), locationAr: opt(f.locationAr),
    capacity: f.capacity.trim() ? Math.max(1, parseInt(f.capacity, 10)) : null,
    registrationOpen: f.registrationOpen,
  };
}

function fmtDate(d: string) {
  return new Date(`${d}T12:00:00+03:00`).toLocaleDateString("en-GB", {
    weekday: "short", day: "numeric", month: "short", year: "numeric", timeZone: "Asia/Riyadh",
  });
}

// Shrink photos in the browser before upload so the gallery loads fast.
async function prepareImage(file: File): Promise<Blob> {
  if (file.type === "image/gif") return file;
  const bitmap = await createImageBitmap(file).catch(() => null);
  if (!bitmap) return file;
  const MAX = 2000;
  const scale = Math.min(1, MAX / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(bitmap.width * scale);
  canvas.height = Math.round(bitmap.height * scale);
  canvas.getContext("2d")!.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  const blob = await new Promise<Blob | null>((r) => canvas.toBlob(r, "image/jpeg", 0.85));
  return blob && blob.size < file.size ? blob : file;
}

function csvCell(v: unknown) {
  const s = v == null ? "" : String(v);
  return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
}

export function SessionsAdmin({ password }: { password: string }) {
  const queryClient = useQueryClient();
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [editing, setEditing] = useState<"new" | string | null>(null);
  const [panel, setPanel] = useState<"registrations" | "gallery">("registrations");

  const api = async (url: string, init?: RequestInit & { json?: unknown }) => {
    const headers: Record<string, string> = { "x-admin-password": password, ...(init?.headers as Record<string, string>) };
    let body = init?.body;
    if (init?.json !== undefined) {
      headers["Content-Type"] = "application/json";
      body = JSON.stringify(init.json);
    }
    const res = await fetch(url, { ...init, headers, body });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(data.error || `Request failed (${res.status})`);
    return data;
  };

  const { data: sessions = [], isLoading } = useQuery<PublicSession[]>({ queryKey: ["/api/sessions"] });
  const selected = sessions.find((s) => s.id === selectedId) ?? null;

  useEffect(() => {
    if (!selectedId && sessions.length) setSelectedId((sessions.find((s) => !s.isPast) ?? sessions[sessions.length - 1]).id);
  }, [sessions, selectedId]);

  const refreshSessions = () => queryClient.invalidateQueries({ queryKey: ["/api/sessions"] });

  const deleteSession = useMutation({
    mutationFn: (id: string) => api(`/api/admin/sessions/${id}`, { method: "DELETE" }),
    onSuccess: (_d, id) => {
      if (selectedId === id) setSelectedId(null);
      refreshSessions();
    },
  });

  const toggleOpen = useMutation({
    mutationFn: (s: PublicSession) =>
      api(`/api/admin/sessions/${s.id}`, { method: "PATCH", json: { registrationOpen: !s.registrationOpen } }),
    onSuccess: refreshSessions,
  });

  return (
    <div className="grid lg:grid-cols-[360px_1fr] gap-8">
      {/* Session list */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5 h-fit">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold text-[#0a2a3a]">Sessions ({sessions.length})</h2>
          <Button size="sm" className="bg-[#D4A847] hover:bg-[#c49a3d] text-white" onClick={() => setEditing("new")}
            data-testid="button-new-session">
            <Plus className="w-4 h-4 mr-1" /> New
          </Button>
        </div>
        {isLoading ? <p className="text-gray-400 text-center py-8">Loading...</p>
          : sessions.length === 0 ? <p className="text-gray-400 text-center py-8">No sessions yet.</p>
          : (
            <div className="space-y-2">
              {sessions.map((s) => {
                const prog = PROGRAM_STYLES[s.programId];
                return (
                  <button key={s.id} onClick={() => setSelectedId(s.id)}
                    className={`w-full text-left p-3 rounded-lg border transition-colors ${selectedId === s.id ? "border-[#D4A847] bg-[#D4A847]/5" : "border-gray-100 bg-gray-50 hover:bg-gray-100"}`}
                    data-testid={`admin-session-${s.id}`}>
                    <div className="flex items-center gap-2 mb-1">
                      {prog && <span className="text-[10px] font-bold px-2 py-0.5 rounded-full text-black" style={{ background: prog.color }}>{prog.en}</span>}
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${s.isPast ? "bg-gray-200 text-gray-600" : "bg-green-100 text-green-700"}`}>
                        {s.isPast ? "Past" : "Upcoming"}
                      </span>
                    </div>
                    <p className="font-semibold text-[#0a2a3a] text-sm leading-snug">{s.titleEn}</p>
                    <p className="text-xs text-gray-500 mt-1">{fmtDate(s.sessionDate)} · {s.registeredCount} registered · {s.mediaCount} photos</p>
                  </button>
                );
              })}
            </div>
          )}
      </div>

      {/* Detail */}
      <div className="space-y-6 min-w-0">
        {editing && (
          <SessionEditor
            initial={editing === "new" ? EMPTY_FORM : toForm(sessions.find((s) => s.id === editing)!)}
            isNew={editing === "new"}
            onCancel={() => setEditing(null)}
            onSave={async (form) => {
              const payload = toPayload(form);
              const saved = editing === "new"
                ? await api("/api/admin/sessions", { method: "POST", json: payload })
                : await api(`/api/admin/sessions/${editing}`, { method: "PATCH", json: payload });
              await refreshSessions();
              setSelectedId(saved.id);
              setEditing(null);
            }}
          />
        )}

        {selected && !editing && (
          <>
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="min-w-0">
                  <h2 className="text-xl font-bold text-[#0a2a3a]">{selected.titleEn}</h2>
                  <p className="text-gray-500 text-sm" dir="rtl">{selected.titleAr}</p>
                  {selected.speakerNameEn && (
                    <p className="text-sm text-gray-700 mt-2"><strong>{selected.speakerNameEn}</strong>{selected.speakerTitleEn && ` — ${selected.speakerTitleEn}`}</p>
                  )}
                  <div className="flex flex-wrap gap-x-5 gap-y-1 text-sm text-gray-500 mt-3">
                    <span className="flex items-center gap-1"><CalendarDays className="w-4 h-4" />{fmtDate(selected.sessionDate)}</span>
                    <span className="flex items-center gap-1"><Clock className="w-4 h-4" />{selected.startTime}–{selected.endTime}</span>
                    {selected.locationEn && <span className="flex items-center gap-1"><MapPin className="w-4 h-4" />{selected.locationEn}</span>}
                    <span className="flex items-center gap-1"><Users className="w-4 h-4" />
                      {selected.registeredCount}{selected.capacity ? ` / ${selected.capacity}` : ""} registered
                    </span>
                  </div>
                </div>
                <div className="flex gap-2 shrink-0">
                  <Button variant="outline" size="sm" onClick={() => setEditing(selected.id)} data-testid="button-edit-session">
                    <Pencil className="w-4 h-4 mr-1" /> Edit
                  </Button>
                  <Button variant="outline" size="sm" className="text-red-500 hover:text-red-600 hover:bg-red-50"
                    onClick={() => {
                      if (confirm(`Delete "${selected.titleEn}" with all its registrations and photos? This cannot be undone.`)) {
                        deleteSession.mutate(selected.id);
                      }
                    }} data-testid="button-delete-session">
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>
              <label className="flex items-center gap-3 mt-5 pt-4 border-t border-gray-100 cursor-pointer w-fit">
                <input type="checkbox" checked={selected.registrationOpen} disabled={toggleOpen.isPending}
                  onChange={() => toggleOpen.mutate(selected)} className="w-4 h-4 accent-[#D4A847]"
                  data-testid="toggle-registration-open" />
                <span className="text-sm font-medium text-gray-700">
                  Registration open {selected.isPast && <span className="text-gray-400">(closes automatically once the session has ended)</span>}
                </span>
              </label>
            </div>

            <div className="flex gap-1 border-b border-gray-200">
              {(["registrations", "gallery"] as const).map((p) => (
                <button key={p} onClick={() => setPanel(p)}
                  className={`px-5 py-3 text-sm font-medium border-b-2 -mb-px ${panel === p ? "border-[#D4A847] text-[#D4A847]" : "border-transparent text-gray-500 hover:text-gray-700"}`}
                  data-testid={`panel-${p}`}>
                  {p === "registrations" ? `Registrations (${selected.registeredCount})` : `Media Gallery (${selected.mediaCount})`}
                </button>
              ))}
            </div>

            {panel === "registrations"
              ? <RegistrationsPanel session={selected} api={api} onChange={refreshSessions} />
              : <GalleryPanel session={selected} api={api} password={password} onChange={refreshSessions} />}
          </>
        )}
      </div>
    </div>
  );
}

type Api = (url: string, init?: RequestInit & { json?: unknown }) => Promise<any>;

function SessionEditor({ initial, isNew, onSave, onCancel }: {
  initial: SessionForm; isNew: boolean; onSave: (f: SessionForm) => Promise<void>; onCancel: () => void;
}) {
  const [form, setForm] = useState(initial);
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const set = (k: keyof SessionForm) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.titleEn.trim() || !form.titleAr.trim()) return setError("Both titles are required.");
    if (!form.sessionDate || !form.startTime || !form.endTime) return setError("Date, start and end time are required.");
    if (form.endTime <= form.startTime) return setError("End time must be after start time.");
    setError(null);
    setSaving(true);
    try { await onSave(form); } catch (err: any) { setError(err.message); } finally { setSaving(false); }
  };

  const row = "grid grid-cols-1 sm:grid-cols-2 gap-4";
  const label = "block text-sm font-medium text-gray-700 mb-1.5";

  return (
    <form onSubmit={submit} className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 space-y-4" data-testid="session-editor">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-bold text-[#0a2a3a]">{isNew ? "New Session" : "Edit Session"}</h2>
        <button type="button" onClick={onCancel} className="text-gray-400 hover:text-gray-600"><X className="w-5 h-5" /></button>
      </div>
      <div>
        <label className={label}>Program</label>
        <select value={form.programId} onChange={set("programId")}
          className="w-full border border-gray-200 rounded-md px-3 py-2 text-sm">
          <option value="resala">Resala — رسالة</option>
          <option value="nahjak">Nahjak — نهجك</option>
          <option value="badir">Badir — بادر</option>
        </select>
      </div>
      <div className={row}>
        <div><label className={label}>Title (English) *</label><Input value={form.titleEn} onChange={set("titleEn")} data-testid="input-session-title-en" /></div>
        <div><label className={label}>العنوان (عربي) *</label><Input dir="rtl" value={form.titleAr} onChange={set("titleAr")} data-testid="input-session-title-ar" /></div>
      </div>
      <div className={row}>
        <div><label className={label}>Guest speaker (English)</label><Input value={form.speakerNameEn} onChange={set("speakerNameEn")} /></div>
        <div><label className={label}>ضيف الجلسة (عربي)</label><Input dir="rtl" value={form.speakerNameAr} onChange={set("speakerNameAr")} /></div>
      </div>
      <div className={row}>
        <div><label className={label}>Speaker position (English)</label><Input value={form.speakerTitleEn} onChange={set("speakerTitleEn")} /></div>
        <div><label className={label}>المنصب (عربي)</label><Input dir="rtl" value={form.speakerTitleAr} onChange={set("speakerTitleAr")} /></div>
      </div>
      <div className={row}>
        <div><label className={label}>Description (English)</label><Textarea rows={3} value={form.descriptionEn} onChange={set("descriptionEn")} /></div>
        <div><label className={label}>الوصف (عربي)</label><Textarea dir="rtl" rows={3} value={form.descriptionAr} onChange={set("descriptionAr")} /></div>
      </div>
      <div className="grid grid-cols-3 gap-4">
        <div><label className={label}>Date *</label><Input type="date" value={form.sessionDate} onChange={set("sessionDate")} data-testid="input-session-date" /></div>
        <div><label className={label}>Start *</label><Input type="time" value={form.startTime} onChange={set("startTime")} /></div>
        <div><label className={label}>End *</label><Input type="time" value={form.endTime} onChange={set("endTime")} /></div>
      </div>
      <p className="text-xs text-gray-400 -mt-2">Times are Riyadh time.</p>
      <div className={row}>
        <div><label className={label}>Location (English)</label><Input value={form.locationEn} onChange={set("locationEn")} /></div>
        <div><label className={label}>الموقع (عربي)</label><Input dir="rtl" value={form.locationAr} onChange={set("locationAr")} /></div>
      </div>
      <div className={row}>
        <div><label className={label}>Capacity</label><Input type="number" min={1} placeholder="Leave empty for unlimited" value={form.capacity} onChange={set("capacity")} /></div>
        <label className="flex items-center gap-3 sm:mt-7 cursor-pointer">
          <input type="checkbox" checked={form.registrationOpen} className="w-4 h-4 accent-[#D4A847]"
            onChange={(e) => setForm((f) => ({ ...f, registrationOpen: e.target.checked }))} />
          <span className="text-sm font-medium text-gray-700">Registration open</span>
        </label>
      </div>
      {error && <p className="text-red-500 text-sm">{error}</p>}
      <div className="flex gap-3">
        <Button type="submit" disabled={saving} className="bg-[#D4A847] hover:bg-[#c49a3d] text-white" data-testid="button-save-session">
          {saving ? "Saving..." : isNew ? "Create Session" : "Save Changes"}
        </Button>
        <Button type="button" variant="outline" onClick={onCancel}>Cancel</Button>
      </div>
    </form>
  );
}

function RegistrationsPanel({ session, api, onChange }: { session: PublicSession; api: Api; onChange: () => void }) {
  const queryClient = useQueryClient();
  const key = ["/api/admin/sessions", session.id, "registrations"];
  const { data: regs = [], isLoading } = useQuery<SessionRegistration[]>({
    queryKey: key,
    queryFn: () => api(`/api/admin/sessions/${session.id}/registrations`),
    staleTime: 0,
  });

  const remove = useMutation({
    mutationFn: (id: string) => api(`/api/admin/session-registrations/${id}`, { method: "DELETE" }),
    onSuccess: () => { queryClient.invalidateQueries({ queryKey: key }); onChange(); },
  });

  const exportCsv = () => {
    const rows = [["#", "Full name", "Email", "Phone", "Registered at"],
      ...regs.map((r, i) => [i + 1, r.fullName, r.email, r.phone, r.createdAt ? new Date(r.createdAt).toLocaleString("en-GB", { timeZone: "Asia/Riyadh" }) : ""])];
    const csv = "﻿" + rows.map((r) => r.map(csvCell).join(",")).join("\n");
    const url = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = `registrations-${session.sessionDate}-${session.titleEn.replace(/[^\w]+/g, "-").slice(0, 40)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-bold text-[#0a2a3a]">{regs.length} registered{session.capacity ? ` of ${session.capacity}` : ""}</h3>
        <Button variant="outline" size="sm" onClick={exportCsv} disabled={regs.length === 0} data-testid="button-export-csv">
          <Download className="w-4 h-4 mr-1" /> Export CSV
        </Button>
      </div>
      {isLoading ? <p className="text-gray-400 text-center py-8">Loading...</p>
        : regs.length === 0 ? <p className="text-gray-400 text-center py-8">No registrations yet.</p>
        : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-100 text-left text-gray-500">
                  <th className="pb-2 pr-3 font-semibold">#</th>
                  <th className="pb-2 pr-3 font-semibold">Name</th>
                  <th className="pb-2 pr-3 font-semibold">Email</th>
                  <th className="pb-2 pr-3 font-semibold">Phone</th>
                  <th className="pb-2 pr-3 font-semibold">Registered</th>
                  <th />
                </tr>
              </thead>
              <tbody>
                {regs.map((r, i) => (
                  <tr key={r.id} className="border-b border-gray-50">
                    <td className="py-2 pr-3 text-gray-400">{i + 1}</td>
                    <td className="py-2 pr-3 font-medium text-[#0a2a3a]">{r.fullName}</td>
                    <td className="py-2 pr-3"><a className="text-[#c49a3d] hover:underline" href={`mailto:${r.email}`}>{r.email}</a></td>
                    <td className="py-2 pr-3" dir="ltr">{r.phone}</td>
                    <td className="py-2 pr-3 text-gray-400 whitespace-nowrap">
                      {r.createdAt && new Date(r.createdAt).toLocaleString("en-GB", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit", timeZone: "Asia/Riyadh" })}
                    </td>
                    <td className="py-2 text-right">
                      <button className="text-red-300 hover:text-red-600" title="Remove"
                        onClick={() => confirm(`Remove ${r.fullName}?`) && remove.mutate(r.id)}>
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
    </div>
  );
}

function GalleryPanel({ session, api, password, onChange }: { session: PublicSession; api: Api; password: string; onChange: () => void }) {
  const queryClient = useQueryClient();
  const key = [`/api/sessions/${session.id}/media`];
  const fileInput = useRef<HTMLInputElement>(null);
  const [captionEn, setCaptionEn] = useState("");
  const [captionAr, setCaptionAr] = useState("");
  const [url, setUrl] = useState("");
  const [urlKind, setUrlKind] = useState<"image" | "video">("video");
  const [progress, setProgress] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const { data: media = [], isLoading } = useQuery<SessionMediaItem[]>({ queryKey: key, staleTime: 0 });

  const refresh = () => { queryClient.invalidateQueries({ queryKey: key }); onChange(); };

  const upload = async (files: FileList | null) => {
    if (!files?.length) return;
    setError(null);
    const list = Array.from(files);
    const failed: string[] = [];
    for (let i = 0; i < list.length; i++) {
      setProgress(`Uploading ${i + 1} of ${list.length}...`);
      try {
        const blob = await prepareImage(list[i]);
        const qs = new URLSearchParams();
        if (captionEn.trim()) qs.set("captionEn", captionEn.trim());
        if (captionAr.trim()) qs.set("captionAr", captionAr.trim());
        const res = await fetch(`/api/admin/sessions/${session.id}/media?${qs}`, {
          method: "POST",
          headers: { "x-admin-password": password, "Content-Type": blob.type || list[i].type },
          body: blob,
        });
        if (!res.ok) throw new Error();
      } catch {
        failed.push(list[i].name);
      }
    }
    setProgress(null);
    if (failed.length) setError(`Could not upload: ${failed.join(", ")} (JPEG/PNG/WebP/GIF, max 8 MB).`);
    if (fileInput.current) fileInput.current.value = "";
    refresh();
  };

  const addUrl = useMutation({
    mutationFn: () => api(`/api/admin/sessions/${session.id}/media-url`, {
      method: "POST", json: { url: url.trim(), kind: urlKind, captionEn, captionAr },
    }),
    onSuccess: () => { setUrl(""); refresh(); },
    onError: (e: Error) => setError(e.message),
  });

  const remove = useMutation({
    mutationFn: (id: string) => api(`/api/admin/media/${id}`, { method: "DELETE" }),
    onSuccess: refresh,
  });

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 space-y-6">
      {!session.isPast && (
        <p className="text-sm bg-amber-50 text-amber-800 rounded-lg px-4 py-3">
          The public gallery shows this session's photos once the session has ended.
        </p>
      )}

      <div className="space-y-3">
        <div className="grid sm:grid-cols-2 gap-3">
          <Input placeholder="Caption (English, optional)" value={captionEn} onChange={(e) => setCaptionEn(e.target.value)} />
          <Input dir="rtl" placeholder="التعليق (عربي، اختياري)" value={captionAr} onChange={(e) => setCaptionAr(e.target.value)} />
        </div>
        <p className="text-xs text-gray-400">The caption is applied to the photos or link you add next.</p>
        <div className="flex flex-wrap gap-3 items-center">
          <input ref={fileInput} type="file" accept="image/jpeg,image/png,image/webp,image/gif" multiple className="hidden"
            onChange={(e) => upload(e.target.files)} data-testid="input-upload-photos" />
          <Button onClick={() => fileInput.current?.click()} disabled={!!progress} className="bg-[#D4A847] hover:bg-[#c49a3d] text-white">
            {progress ? <><Loader2 className="w-4 h-4 mr-2 animate-spin" />{progress}</> : <><Upload className="w-4 h-4 mr-2" />Upload photos</>}
          </Button>
          <span className="text-xs text-gray-400">You can select several photos at once.</span>
        </div>
        <div className="flex flex-wrap gap-2 items-center pt-2">
          <select value={urlKind} onChange={(e) => setUrlKind(e.target.value as "image" | "video")}
            className="border border-gray-200 rounded-md px-2 py-2 text-sm">
            <option value="video">Video link</option>
            <option value="image">Image link</option>
          </select>
          <Input className="flex-1 min-w-[220px]" placeholder="https://youtube.com/watch?v=... or image URL" value={url} onChange={(e) => setUrl(e.target.value)} />
          <Button variant="outline" disabled={!url.trim() || addUrl.isPending} onClick={() => { setError(null); addUrl.mutate(); }}>
            <Link2 className="w-4 h-4 mr-1" /> Add link
          </Button>
        </div>
        {error && <p className="text-red-500 text-sm">{error}</p>}
      </div>

      {isLoading ? <p className="text-gray-400 text-center py-8">Loading...</p>
        : media.length === 0 ? (
          <div className="text-center py-10 text-gray-400">
            <ImageIcon className="w-10 h-10 mx-auto mb-2 opacity-30" />
            <p>No photos yet.</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
            {media.map((m) => {
              const yt = m.kind === "video" ? youtubeId(m.url) : null;
              return (
                <div key={m.id} className="relative group rounded-lg overflow-hidden bg-gray-100 aspect-[4/3]">
                  {m.kind === "image" ? <img src={m.url} alt="" loading="lazy" className="w-full h-full object-cover" />
                    : yt ? <img src={`https://i.ytimg.com/vi/${yt}/hqdefault.jpg`} alt="" className="w-full h-full object-cover" />
                    : <div className="w-full h-full bg-[#0a2a3a]" />}
                  {m.kind === "video" && <PlayCircle className="absolute inset-0 m-auto w-10 h-10 text-white" />}
                  {(m.captionEn || m.captionAr) && (
                    <p className="absolute bottom-0 inset-x-0 bg-black/60 text-white text-[11px] px-2 py-1 truncate">{m.captionEn || m.captionAr}</p>
                  )}
                  <button onClick={() => confirm("Delete this item?") && remove.mutate(m.id)}
                    className="absolute top-2 right-2 bg-white/90 rounded-full p-1.5 text-red-500 sm:opacity-0 sm:group-hover:opacity-100 focus:opacity-100 transition"
                    title="Delete" data-testid={`button-delete-media-${m.id}`}>
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              );
            })}
          </div>
        )}
    </div>
  );
}
