import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import {
  Trash2, Plus, Eye, EyeOff, LogIn, BookOpen, Users, ExternalLink,
  CalendarDays, MapPin, ClipboardList, UserCheck, Mic,
} from "lucide-react";
import { SessionsAdmin } from "@/components/admin/SessionsAdmin";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import type { Publication, Contact, Activity, MemberApplication, ActivityRegistration } from "@shared/schema";

const loginSchema = z.object({
  password: z.string().min(1, "Password required"),
});

const publicationSchema = z.object({
  titleAr: z.string().min(1, "Arabic title required"),
  titleEn: z.string().min(1, "English title required"),
  descriptionAr: z.string().optional(),
  descriptionEn: z.string().optional(),
  date: z.string().min(1, "Date required"),
  link: z.string().url("Must be a valid URL"),
  imageUrl: z.string().url("Must be a valid URL").optional().or(z.literal("")),
});

const activitySchema = z.object({
  programId: z.enum(["nahjak", "resala", "badir"], { required_error: "Select a program" }),
  titleAr: z.string().min(1, "Arabic title required"),
  titleEn: z.string().min(1, "English title required"),
  descriptionAr: z.string().optional(),
  descriptionEn: z.string().optional(),
  eventDate: z.string().min(1, "Event date required"),
  locationAr: z.string().optional(),
  locationEn: z.string().optional(),
  spotsTotal: z.coerce.number().int().min(1).optional().or(z.literal("")),
});

type LoginData = z.infer<typeof loginSchema>;
type PublicationData = z.infer<typeof publicationSchema>;
type ActivityData = z.infer<typeof activitySchema>;

type AdminTab = "sessions" | "publications" | "activities" | "members" | "contacts";

const PROGRAM_LABELS: Record<string, { name: string; color: string }> = {
  nahjak: { name: "Nahjak", color: "#4B8BFF" },
  resala: { name: "Resala", color: "#F5C842" },
  badir: { name: "Badir", color: "#22C55E" },
};

function formatDate(d: string | Date | null | undefined) {
  if (!d) return "—";
  return new Date(d).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
}

async function adminFetch(url: string, password: string, init?: RequestInit) {
  const res = await fetch(url, {
    ...init,
    headers: { ...init?.headers, "x-admin-password": password, "Content-Type": "application/json" },
  });
  if (!res.ok) throw new Error(`Request failed: ${res.status}`);
  return res.json();
}

export default function Admin() {
  const [adminPassword, setAdminPassword] = useState<string | null>(null);
  const [authError, setAuthError] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [activeTab, setActiveTab] = useState<AdminTab>("sessions");
  const [selectedActivityId, setSelectedActivityId] = useState<string | null>(null);
  const queryClient = useQueryClient();

  const loginForm = useForm<LoginData>({
    resolver: zodResolver(loginSchema),
    defaultValues: { password: "" },
  });

  const pubForm = useForm<PublicationData>({
    resolver: zodResolver(publicationSchema),
    defaultValues: { titleAr: "", titleEn: "", descriptionAr: "", descriptionEn: "", date: "", link: "", imageUrl: "" },
  });

  const actForm = useForm<ActivityData>({
    resolver: zodResolver(activitySchema),
    defaultValues: { programId: undefined, titleAr: "", titleEn: "", descriptionAr: "", descriptionEn: "", eventDate: "", locationAr: "", locationEn: "", spotsTotal: "" },
  });

  const { data: publications = [], isLoading: pubLoading } = useQuery<Publication[]>({
    queryKey: ["/api/publications"],
    enabled: !!adminPassword,
  });

  const { data: contacts = [], isLoading: contactsLoading } = useQuery<Contact[]>({
    queryKey: ["/api/admin/contacts"],
    enabled: !!adminPassword && activeTab === "contacts",
    queryFn: () => adminFetch("/api/admin/contacts", adminPassword!),
  });

  const { data: allActivities = [], isLoading: activitiesLoading } = useQuery<Activity[]>({
    queryKey: ["/api/admin/activities"],
    enabled: !!adminPassword && activeTab === "activities",
    queryFn: () => fetch("/api/activities").then(r => r.json()),
  });

  const { data: memberApps = [], isLoading: membersLoading } = useQuery<MemberApplication[]>({
    queryKey: ["/api/admin/member-applications"],
    enabled: !!adminPassword && activeTab === "members",
    queryFn: () => adminFetch("/api/admin/member-applications", adminPassword!),
  });

  const { data: activityRegs = [] } = useQuery<ActivityRegistration[]>({
    queryKey: ["/api/admin/activity-registrations", selectedActivityId],
    enabled: !!adminPassword && !!selectedActivityId,
    queryFn: () => adminFetch(`/api/admin/activity-registrations?activityId=${selectedActivityId}`, adminPassword!),
  });

  const createPubMutation = useMutation({
    mutationFn: async (data: PublicationData) =>
      adminFetch("/api/admin/publications", adminPassword!, { method: "POST", body: JSON.stringify(data) }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/publications"] });
      pubForm.reset();
    },
  });

  const deletePubMutation = useMutation({
    mutationFn: (id: string) =>
      adminFetch(`/api/admin/publications/${id}`, adminPassword!, { method: "DELETE" }),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["/api/publications"] }),
  });

  const createActMutation = useMutation({
    mutationFn: async (data: ActivityData) => {
      const payload = { ...data, spotsTotal: data.spotsTotal === "" ? null : data.spotsTotal };
      return adminFetch("/api/admin/activities", adminPassword!, { method: "POST", body: JSON.stringify(payload) });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/activities"] });
      queryClient.invalidateQueries({ queryKey: ["/api/activities"] });
      actForm.reset();
    },
  });

  const deleteActMutation = useMutation({
    mutationFn: (id: string) =>
      adminFetch(`/api/admin/activities/${id}`, adminPassword!, { method: "DELETE" }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/activities"] });
      queryClient.invalidateQueries({ queryKey: ["/api/activities"] });
      if (selectedActivityId === deleteActMutation.variables) setSelectedActivityId(null);
    },
  });

  const handleLogin = async (data: LoginData) => {
    const res = await fetch("/api/admin/check", { headers: { "x-admin-password": data.password } });
    if (res.ok) { setAdminPassword(data.password); setAuthError(false); }
    else setAuthError(true);
  };

  if (!adminPassword) {
    return (
      <div className="min-h-screen bg-[#0a2a3a] flex items-center justify-center px-4" dir="ltr">
        <div className="w-full max-w-md bg-white rounded-2xl shadow-2xl p-8">
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-[#D4A847]/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <LogIn className="w-8 h-8 text-[#D4A847]" />
            </div>
            <h1 className="text-2xl font-bold text-[#0a2a3a]">Nahj Admin</h1>
            <p className="text-black/50 mt-1 text-sm">Enter your admin password to continue</p>
          </div>
          <Form {...loginForm}>
            <form onSubmit={loginForm.handleSubmit(handleLogin)} className="space-y-5">
              <FormField control={loginForm.control} name="password" render={({ field }) => (
                <FormItem>
                  <FormLabel>Admin Password</FormLabel>
                  <FormControl>
                    <div className="relative">
                      <Input
                        type={showPassword ? "text" : "password"}
                        placeholder="Enter password"
                        {...field}
                        data-testid="input-admin-password"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                      >
                        {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )} />
              {authError && <p className="text-red-500 text-sm text-center">Incorrect password. Try again.</p>}
              <Button type="submit" className="w-full bg-[#D4A847] hover:bg-[#c49a3d] text-white" data-testid="button-login">
                Sign In
              </Button>
            </form>
          </Form>
        </div>
      </div>
    );
  }

  const tabs: { id: AdminTab; label: string; icon: React.ReactNode; count?: number }[] = [
    { id: "sessions", label: "Sessions", icon: <Mic className="w-4 h-4" /> },
    { id: "publications", label: "Publications", icon: <BookOpen className="w-4 h-4" /> },
    { id: "activities", label: "Activities", icon: <CalendarDays className="w-4 h-4" />, count: allActivities.length || undefined },
    { id: "members", label: "Member Applications", icon: <UserCheck className="w-4 h-4" />, count: memberApps.length || undefined },
    { id: "contacts", label: "Form Registrations", icon: <Users className="w-4 h-4" />, count: contacts.length || undefined },
  ];

  return (
    <div className="min-h-screen bg-gray-50" dir="ltr">
      <header className="bg-[#0a2a3a] text-white px-6 py-4 flex items-center justify-between shadow-lg">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-[#D4A847] rounded-full flex items-center justify-center">
            <span className="text-[#0a2a3a] font-bold text-sm">N</span>
          </div>
          <h1 className="text-lg font-bold">Nahj Admin Dashboard</h1>
        </div>
        <Button variant="outline" size="sm" onClick={() => setAdminPassword(null)}
          className="text-white border-white/30 hover:bg-white/10 bg-transparent" data-testid="button-logout">
          Sign Out
        </Button>
      </header>

      <div className="max-w-6xl mx-auto px-6 py-8">
        {/* Tabs */}
        <div className="flex gap-1 mb-8 border-b border-gray-200 overflow-x-auto">
          {tabs.map(tab => (
            <button key={tab.id} onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-5 py-3 font-medium text-sm border-b-2 transition-colors -mb-px whitespace-nowrap ${
                activeTab === tab.id ? "border-[#D4A847] text-[#D4A847]" : "border-transparent text-gray-500 hover:text-gray-700"
              }`} data-testid={`tab-${tab.id}`}>
              {tab.icon}
              {tab.label}
              {tab.count !== undefined && tab.count > 0 && (
                <span className="bg-[#D4A847] text-white text-xs rounded-full px-2 py-0.5">{tab.count}</span>
              )}
            </button>
          ))}
        </div>

        {activeTab === "sessions" && <SessionsAdmin password={adminPassword} />}

        {/* ── Publications Tab ── */}
        {activeTab === "publications" && (
          <div className="grid lg:grid-cols-2 gap-8">
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
              <h2 className="text-lg font-bold text-[#0a2a3a] mb-5 flex items-center gap-2">
                <Plus className="w-5 h-5 text-[#D4A847]" /> Add New Publication
              </h2>
              <Form {...pubForm}>
                <form onSubmit={pubForm.handleSubmit((data) => createPubMutation.mutate(data))} className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <FormField control={pubForm.control} name="titleEn" render={({ field }) => (
                      <FormItem><FormLabel>Title (English)</FormLabel><FormControl>
                        <Input placeholder="Publication title" {...field} data-testid="input-title-en" />
                      </FormControl><FormMessage /></FormItem>
                    )} />
                    <FormField control={pubForm.control} name="titleAr" render={({ field }) => (
                      <FormItem><FormLabel>العنوان (عربي)</FormLabel><FormControl>
                        <Input placeholder="عنوان المنشور" {...field} dir="rtl" data-testid="input-title-ar" />
                      </FormControl><FormMessage /></FormItem>
                    )} />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <FormField control={pubForm.control} name="descriptionEn" render={({ field }) => (
                      <FormItem><FormLabel>Description (EN)</FormLabel><FormControl>
                        <Textarea placeholder="Brief description" rows={3} {...field} data-testid="input-desc-en" />
                      </FormControl><FormMessage /></FormItem>
                    )} />
                    <FormField control={pubForm.control} name="descriptionAr" render={({ field }) => (
                      <FormItem><FormLabel>الوصف (عربي)</FormLabel><FormControl>
                        <Textarea placeholder="وصف قصير" rows={3} {...field} dir="rtl" data-testid="input-desc-ar" />
                      </FormControl><FormMessage /></FormItem>
                    )} />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <FormField control={pubForm.control} name="date" render={({ field }) => (
                      <FormItem><FormLabel>Date / Year</FormLabel><FormControl>
                        <Input placeholder="e.g. 2024" {...field} data-testid="input-date" />
                      </FormControl><FormMessage /></FormItem>
                    )} />
                    <FormField control={pubForm.control} name="link" render={({ field }) => (
                      <FormItem><FormLabel>Publication URL</FormLabel><FormControl>
                        <Input placeholder="https://..." {...field} data-testid="input-link" />
                      </FormControl><FormMessage /></FormItem>
                    )} />
                  </div>
                  <FormField control={pubForm.control} name="imageUrl" render={({ field }) => (
                    <FormItem><FormLabel>Photo URL (optional)</FormLabel><FormControl>
                      <Input placeholder="https://... (image for the card)" {...field} data-testid="input-image-url" />
                    </FormControl><FormMessage /></FormItem>
                  )} />
                  <Button type="submit" className="w-full bg-[#D4A847] hover:bg-[#c49a3d] text-white"
                    disabled={createPubMutation.isPending} data-testid="button-add-publication">
                    {createPubMutation.isPending ? "Adding..." : "Add Publication"}
                  </Button>
                  {createPubMutation.isSuccess && <p className="text-green-600 text-sm text-center">Publication added!</p>}
                </form>
              </Form>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
              <h2 className="text-lg font-bold text-[#0a2a3a] mb-5">Publications ({publications.length})</h2>
              {pubLoading ? <div className="text-center py-12 text-gray-400">Loading...</div>
                : publications.length === 0 ? (
                  <div className="text-center py-12 text-gray-400">
                    <BookOpen className="w-12 h-12 mx-auto mb-3 opacity-30" />
                    <p>No publications yet.</p>
                  </div>
                ) : (
                  <div className="space-y-3 max-h-[500px] overflow-y-auto">
                    {publications.map(pub => (
                      <div key={pub.id} className="flex items-start justify-between gap-3 p-4 bg-gray-50 rounded-lg border border-gray-100" data-testid={`publication-item-${pub.id}`}>
                        <div className="flex-1 min-w-0">
                          <p className="font-semibold text-[#0a2a3a] truncate">{pub.titleEn}</p>
                          <p className="text-sm text-gray-500 mt-0.5">{pub.date}</p>
                          <a href={pub.link} target="_blank" rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-xs text-[#D4A847] hover:underline mt-1 truncate max-w-full">
                            <ExternalLink className="w-3 h-3 shrink-0" />{pub.link}
                          </a>
                        </div>
                        <Button variant="ghost" size="icon" onClick={() => deletePubMutation.mutate(pub.id)}
                          disabled={deletePubMutation.isPending}
                          className="text-red-400 hover:text-red-600 hover:bg-red-50 shrink-0" data-testid={`button-delete-${pub.id}`}>
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    ))}
                  </div>
                )}
            </div>
          </div>
        )}

        {/* ── Activities Tab ── */}
        {activeTab === "activities" && (
          <div className="grid lg:grid-cols-2 gap-8">
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
              <h2 className="text-lg font-bold text-[#0a2a3a] mb-5 flex items-center gap-2">
                <Plus className="w-5 h-5 text-[#D4A847]" /> Add New Activity
              </h2>
              <Form {...actForm}>
                <form onSubmit={actForm.handleSubmit((data) => createActMutation.mutate(data))} className="space-y-4">
                  <FormField control={actForm.control} name="programId" render={({ field }) => (
                    <FormItem><FormLabel>Program</FormLabel><FormControl>
                      <select {...field} className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#D4A847]/30" data-testid="select-program">
                        <option value="">Select program...</option>
                        <option value="nahjak">Nahjak — نهجك</option>
                        <option value="resala">Resala — رسالة</option>
                        <option value="badir">Badir — بادر</option>
                      </select>
                    </FormControl><FormMessage /></FormItem>
                  )} />
                  <div className="grid grid-cols-2 gap-4">
                    <FormField control={actForm.control} name="titleEn" render={({ field }) => (
                      <FormItem><FormLabel>Title (English)</FormLabel><FormControl>
                        <Input placeholder="Activity title" {...field} data-testid="input-act-title-en" />
                      </FormControl><FormMessage /></FormItem>
                    )} />
                    <FormField control={actForm.control} name="titleAr" render={({ field }) => (
                      <FormItem><FormLabel>العنوان (عربي)</FormLabel><FormControl>
                        <Input placeholder="عنوان النشاط" {...field} dir="rtl" data-testid="input-act-title-ar" />
                      </FormControl><FormMessage /></FormItem>
                    )} />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <FormField control={actForm.control} name="descriptionEn" render={({ field }) => (
                      <FormItem><FormLabel>Description (EN)</FormLabel><FormControl>
                        <Textarea placeholder="What happens at this activity?" rows={2} {...field} />
                      </FormControl><FormMessage /></FormItem>
                    )} />
                    <FormField control={actForm.control} name="descriptionAr" render={({ field }) => (
                      <FormItem><FormLabel>الوصف (عربي)</FormLabel><FormControl>
                        <Textarea placeholder="وصف النشاط" rows={2} {...field} dir="rtl" />
                      </FormControl><FormMessage /></FormItem>
                    )} />
                  </div>
                  <FormField control={actForm.control} name="eventDate" render={({ field }) => (
                    <FormItem><FormLabel>Event Date & Time</FormLabel><FormControl>
                      <Input type="datetime-local" {...field} data-testid="input-event-date" />
                    </FormControl><FormMessage /></FormItem>
                  )} />
                  <div className="grid grid-cols-2 gap-4">
                    <FormField control={actForm.control} name="locationEn" render={({ field }) => (
                      <FormItem><FormLabel>Location (EN)</FormLabel><FormControl>
                        <Input placeholder="e.g. Riyadh" {...field} />
                      </FormControl><FormMessage /></FormItem>
                    )} />
                    <FormField control={actForm.control} name="locationAr" render={({ field }) => (
                      <FormItem><FormLabel>الموقع (عربي)</FormLabel><FormControl>
                        <Input placeholder="مثال: الرياض" {...field} dir="rtl" />
                      </FormControl><FormMessage /></FormItem>
                    )} />
                  </div>
                  <FormField control={actForm.control} name="spotsTotal" render={({ field }) => (
                    <FormItem><FormLabel>Total Spots (optional)</FormLabel><FormControl>
                      <Input type="number" placeholder="Leave empty for unlimited" {...field} />
                    </FormControl><FormMessage /></FormItem>
                  )} />
                  <Button type="submit" className="w-full bg-[#D4A847] hover:bg-[#c49a3d] text-white"
                    disabled={createActMutation.isPending} data-testid="button-add-activity">
                    {createActMutation.isPending ? "Adding..." : "Add Activity"}
                  </Button>
                  {createActMutation.isSuccess && <p className="text-green-600 text-sm text-center">Activity added!</p>}
                </form>
              </Form>
            </div>

            <div className="space-y-4">
              <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                <h2 className="text-lg font-bold text-[#0a2a3a] mb-5">All Activities ({allActivities.length})</h2>
                {activitiesLoading ? <div className="text-center py-8 text-gray-400">Loading...</div>
                  : allActivities.length === 0 ? (
                    <div className="text-center py-8 text-gray-400">
                      <CalendarDays className="w-12 h-12 mx-auto mb-3 opacity-30" />
                      <p>No activities yet.</p>
                    </div>
                  ) : (
                    <div className="space-y-3 max-h-80 overflow-y-auto">
                      {allActivities.map(act => {
                        const prog = PROGRAM_LABELS[act.programId] || { name: act.programId, color: "#999" };
                        return (
                          <div key={act.id}
                            className={`flex items-start justify-between gap-3 p-4 rounded-lg border cursor-pointer transition-colors ${selectedActivityId === act.id ? "border-[#D4A847] bg-[#D4A847]/5" : "border-gray-100 bg-gray-50 hover:bg-gray-100"}`}
                            onClick={() => setSelectedActivityId(selectedActivityId === act.id ? null : act.id)}
                            data-testid={`activity-item-${act.id}`}>
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center gap-2 mb-1">
                                <span className="text-xs font-bold px-2 py-0.5 rounded-full text-white" style={{ background: prog.color }}>
                                  {prog.name}
                                </span>
                              </div>
                              <p className="font-semibold text-[#0a2a3a] truncate text-sm">{act.titleEn}</p>
                              <p className="text-xs text-gray-500 mt-0.5 flex items-center gap-1">
                                <CalendarDays className="w-3 h-3" />
                                {new Date(act.eventDate).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" })}
                              </p>
                              {act.locationEn && (
                                <p className="text-xs text-gray-400 flex items-center gap-1 mt-0.5">
                                  <MapPin className="w-3 h-3" />{act.locationEn}
                                </p>
                              )}
                            </div>
                            <Button variant="ghost" size="icon" onClick={(e) => { e.stopPropagation(); deleteActMutation.mutate(act.id); }}
                              className="text-red-400 hover:text-red-600 hover:bg-red-50 shrink-0" data-testid={`button-delete-act-${act.id}`}>
                              <Trash2 className="w-4 h-4" />
                            </Button>
                          </div>
                        );
                      })}
                    </div>
                  )}
              </div>

              {/* Registrations panel */}
              {selectedActivityId && (
                <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                  <h2 className="text-lg font-bold text-[#0a2a3a] mb-4 flex items-center gap-2">
                    <ClipboardList className="w-5 h-5 text-[#D4A847]" />
                    Registrations ({activityRegs.length})
                  </h2>
                  {activityRegs.length === 0 ? (
                    <p className="text-center text-gray-400 py-6">No registrations yet for this activity.</p>
                  ) : (
                    <div className="overflow-x-auto">
                      <table className="w-full text-sm">
                        <thead>
                          <tr className="border-b border-gray-100 text-left">
                            <th className="pb-2 font-semibold text-gray-500 pr-4">Name</th>
                            <th className="pb-2 font-semibold text-gray-500 pr-4">Email</th>
                            <th className="pb-2 font-semibold text-gray-500 pr-4">Phone</th>
                            <th className="pb-2 font-semibold text-gray-500">Date</th>
                          </tr>
                        </thead>
                        <tbody>
                          {activityRegs.map((reg, idx) => (
                            <tr key={reg.id} className={`border-b border-gray-50 ${idx % 2 === 0 ? "" : "bg-gray-50/50"}`}>
                              <td className="py-2 pr-4 font-medium text-[#0a2a3a]">{reg.name}</td>
                              <td className="py-2 pr-4 text-gray-600">{reg.email}</td>
                              <td className="py-2 pr-4 text-gray-500">{reg.phone || "—"}</td>
                              <td className="py-2 text-gray-400 whitespace-nowrap">{formatDate(reg.createdAt)}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        )}

        {/* ── Member Applications Tab ── */}
        {activeTab === "members" && (
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <h2 className="text-lg font-bold text-[#0a2a3a] mb-5 flex items-center gap-2">
              <UserCheck className="w-5 h-5 text-[#D4A847]" />
              Member Applications
              <span className="text-sm font-normal text-gray-500">({memberApps.length} total)</span>
            </h2>
            {membersLoading ? <div className="text-center py-12 text-gray-400">Loading...</div>
              : memberApps.length === 0 ? (
                <div className="text-center py-12 text-gray-400">
                  <UserCheck className="w-12 h-12 mx-auto mb-3 opacity-30" />
                  <p>No member applications yet.</p>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-gray-100 text-left">
                        {["Name", "Email", "Phone", "Age", "City", "Team", "Attended?", "Why Join", "Date"].map(h => (
                          <th key={h} className="pb-3 font-semibold text-gray-500 pr-3 whitespace-nowrap">{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {memberApps.map((app, idx) => {
                        const prog = PROGRAM_LABELS[app.team?.toLowerCase() || ""] || null;
                        return (
                          <tr key={app.id} className={`border-b border-gray-50 ${idx % 2 === 0 ? "" : "bg-gray-50/50"}`}
                            data-testid={`member-row-${app.id}`}>
                            <td className="py-3 pr-3 font-medium text-[#0a2a3a] whitespace-nowrap">{app.fullName}</td>
                            <td className="py-3 pr-3 text-gray-600 text-xs">{app.email}</td>
                            <td className="py-3 pr-3 text-gray-500">{app.phone}</td>
                            <td className="py-3 pr-3 text-gray-500">{app.age}</td>
                            <td className="py-3 pr-3 text-gray-500">{app.city}</td>
                            <td className="py-3 pr-3">
                              <span className="inline-block px-2 py-0.5 rounded text-xs font-bold text-white"
                                style={{ background: prog?.color || "#D4A847" }}>
                                {app.team}
                              </span>
                            </td>
                            <td className="py-3 pr-3 text-gray-500">{app.attendedEvents}</td>
                            <td className="py-3 pr-3 text-gray-500 max-w-[180px] truncate text-xs">{app.whyJoin || "—"}</td>
                            <td className="py-3 text-gray-400 whitespace-nowrap">{formatDate(app.createdAt)}</td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              )}
          </div>
        )}

        {/* ── Contacts Tab ── */}
        {activeTab === "contacts" && (
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <h2 className="text-lg font-bold text-[#0a2a3a] mb-5 flex items-center gap-2">
              <Users className="w-5 h-5 text-[#D4A847]" />
              Form Registrations
              <span className="text-sm font-normal text-gray-500">({contacts.length} total)</span>
            </h2>
            {contactsLoading ? <div className="text-center py-12 text-gray-400">Loading...</div>
              : contacts.length === 0 ? (
                <div className="text-center py-12 text-gray-400">
                  <Users className="w-12 h-12 mx-auto mb-3 opacity-30" />
                  <p>No registrations yet.</p>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-gray-100 text-left">
                        {["Name", "Email", "Role", "Message", "Date"].map(h => (
                          <th key={h} className="pb-3 font-semibold text-gray-500 pr-4">{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {contacts.map((contact, idx) => (
                        <tr key={contact.id} className={`border-b border-gray-50 ${idx % 2 === 0 ? "" : "bg-gray-50/50"}`}
                          data-testid={`contact-row-${contact.id}`}>
                          <td className="py-3 pr-4 font-medium text-[#0a2a3a]">{contact.name}</td>
                          <td className="py-3 pr-4 text-gray-600">{contact.email}</td>
                          <td className="py-3 pr-4">
                            <span className="inline-block px-2 py-0.5 bg-[#D4A847]/10 text-[#D4A847] rounded text-xs font-medium">
                              {contact.role}
                            </span>
                          </td>
                          <td className="py-3 pr-4 text-gray-500 max-w-xs truncate">{contact.message || "—"}</td>
                          <td className="py-3 text-gray-400 whitespace-nowrap">{formatDate(contact.createdAt)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
          </div>
        )}
      </div>
    </div>
  );
}
