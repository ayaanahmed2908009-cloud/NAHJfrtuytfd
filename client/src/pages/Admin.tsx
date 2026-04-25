import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Trash2, Plus, Eye, EyeOff, LogIn, BookOpen, Users, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { apiRequest } from "@/lib/queryClient";
import type { Publication, Contact } from "@shared/schema";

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

type LoginData = z.infer<typeof loginSchema>;
type PublicationData = z.infer<typeof publicationSchema>;

export default function Admin() {
  const [adminPassword, setAdminPassword] = useState<string | null>(null);
  const [authError, setAuthError] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [activeTab, setActiveTab] = useState<"publications" | "contacts">("publications");
  const queryClient = useQueryClient();

  const loginForm = useForm<LoginData>({
    resolver: zodResolver(loginSchema),
    defaultValues: { password: "" },
  });

  const pubForm = useForm<PublicationData>({
    resolver: zodResolver(publicationSchema),
    defaultValues: { titleAr: "", titleEn: "", descriptionAr: "", descriptionEn: "", date: "", link: "", imageUrl: "" },
  });

  const { data: publications = [], isLoading: pubLoading } = useQuery<Publication[]>({
    queryKey: ["/api/publications"],
    enabled: !!adminPassword,
  });

  const { data: contacts = [], isLoading: contactsLoading } = useQuery<Contact[]>({
    queryKey: ["/api/admin/contacts"],
    enabled: !!adminPassword && activeTab === "contacts",
    queryFn: async () => {
      const res = await fetch("/api/admin/contacts", {
        headers: { "x-admin-password": adminPassword! },
      });
      if (res.status === 401) throw new Error("Unauthorized");
      return res.json();
    },
  });

  const createPubMutation = useMutation({
    mutationFn: async (data: PublicationData) => {
      const res = await fetch("/api/admin/publications", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-admin-password": adminPassword!,
        },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error("Failed to create publication");
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/publications"] });
      pubForm.reset();
    },
  });

  const deletePubMutation = useMutation({
    mutationFn: async (id: string) => {
      const res = await fetch(`/api/admin/publications/${id}`, {
        method: "DELETE",
        headers: { "x-admin-password": adminPassword! },
      });
      if (!res.ok) throw new Error("Failed to delete publication");
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/publications"] });
    },
  });

  const handleLogin = async (data: LoginData) => {
    const res = await fetch("/api/admin/contacts", {
      headers: { "x-admin-password": data.password },
    });
    if (res.ok) {
      setAdminPassword(data.password);
      setAuthError(false);
    } else {
      setAuthError(true);
    }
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
              <FormField
                control={loginForm.control}
                name="password"
                render={({ field }) => (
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
                          className="absolute right-3 top-1/2 -translate-y-1/2 text-black/40 hover:text-black/70"
                        >
                          {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                        </button>
                      </div>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              {authError && (
                <p className="text-red-500 text-sm text-center" data-testid="auth-error">
                  Incorrect password. Please try again.
                </p>
              )}
              <Button type="submit" className="w-full bg-[#D4A847] hover:bg-[#c49a3d] text-white" data-testid="button-login">
                Sign In
              </Button>
            </form>
          </Form>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50" dir="ltr">
      <header className="bg-[#0a2a3a] text-white px-6 py-4 flex items-center justify-between shadow-lg">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-[#D4A847] rounded-full flex items-center justify-center">
            <span className="text-[#0a2a3a] font-bold text-sm">N</span>
          </div>
          <h1 className="text-lg font-bold">Nahj Admin Dashboard</h1>
        </div>
        <Button
          variant="outline"
          size="sm"
          onClick={() => setAdminPassword(null)}
          className="text-white border-white/30 hover:bg-white/10 bg-transparent"
          data-testid="button-logout"
        >
          Sign Out
        </Button>
      </header>

      <div className="max-w-6xl mx-auto px-6 py-8">
        <div className="flex gap-2 mb-8 border-b border-gray-200 pb-0">
          <button
            onClick={() => setActiveTab("publications")}
            className={`flex items-center gap-2 px-5 py-3 font-medium text-sm border-b-2 transition-colors -mb-px ${
              activeTab === "publications"
                ? "border-[#D4A847] text-[#D4A847]"
                : "border-transparent text-gray-500 hover:text-gray-700"
            }`}
            data-testid="tab-publications"
          >
            <BookOpen className="w-4 h-4" />
            Publications
          </button>
          <button
            onClick={() => setActiveTab("contacts")}
            className={`flex items-center gap-2 px-5 py-3 font-medium text-sm border-b-2 transition-colors -mb-px ${
              activeTab === "contacts"
                ? "border-[#D4A847] text-[#D4A847]"
                : "border-transparent text-gray-500 hover:text-gray-700"
            }`}
            data-testid="tab-contacts"
          >
            <Users className="w-4 h-4" />
            Form Registrations
            {contacts.length > 0 && (
              <span className="bg-[#D4A847] text-white text-xs rounded-full px-2 py-0.5">
                {contacts.length}
              </span>
            )}
          </button>
        </div>

        {activeTab === "publications" && (
          <div className="grid lg:grid-cols-2 gap-8">
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
              <h2 className="text-lg font-bold text-[#0a2a3a] mb-5 flex items-center gap-2">
                <Plus className="w-5 h-5 text-[#D4A847]" />
                Add New Publication
              </h2>

              <Form {...pubForm}>
                <form
                  onSubmit={pubForm.handleSubmit((data) => createPubMutation.mutate(data))}
                  className="space-y-4"
                >
                  <div className="grid grid-cols-2 gap-4">
                    <FormField
                      control={pubForm.control}
                      name="titleEn"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Title (English)</FormLabel>
                          <FormControl>
                            <Input placeholder="Publication title" {...field} data-testid="input-title-en" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={pubForm.control}
                      name="titleAr"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>العنوان (عربي)</FormLabel>
                          <FormControl>
                            <Input placeholder="عنوان المنشور" {...field} dir="rtl" data-testid="input-title-ar" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <FormField
                      control={pubForm.control}
                      name="descriptionEn"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Description (English)</FormLabel>
                          <FormControl>
                            <Textarea placeholder="Short description..." rows={3} className="resize-none" {...field} data-testid="input-desc-en" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={pubForm.control}
                      name="descriptionAr"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>الوصف (عربي)</FormLabel>
                          <FormControl>
                            <Textarea placeholder="وصف قصير..." rows={3} className="resize-none" {...field} dir="rtl" data-testid="input-desc-ar" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <FormField
                      control={pubForm.control}
                      name="date"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Date / Year</FormLabel>
                          <FormControl>
                            <Input placeholder="e.g. 2024" {...field} data-testid="input-date" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={pubForm.control}
                      name="link"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Publication URL</FormLabel>
                          <FormControl>
                            <Input placeholder="https://..." {...field} data-testid="input-link" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <FormField
                    control={pubForm.control}
                    name="imageUrl"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Photo URL (optional)</FormLabel>
                        <FormControl>
                          <Input placeholder="https://... (image for the card)" {...field} data-testid="input-image-url" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <Button
                    type="submit"
                    className="w-full bg-[#D4A847] hover:bg-[#c49a3d] text-white"
                    disabled={createPubMutation.isPending}
                    data-testid="button-add-publication"
                  >
                    {createPubMutation.isPending ? "Adding..." : "Add Publication"}
                  </Button>

                  {createPubMutation.isSuccess && (
                    <p className="text-green-600 text-sm text-center">Publication added successfully!</p>
                  )}
                </form>
              </Form>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
              <h2 className="text-lg font-bold text-[#0a2a3a] mb-5">
                Publications ({publications.length})
              </h2>

              {pubLoading ? (
                <div className="text-center py-12 text-gray-400">Loading...</div>
              ) : publications.length === 0 ? (
                <div className="text-center py-12 text-gray-400">
                  <BookOpen className="w-12 h-12 mx-auto mb-3 opacity-30" />
                  <p>No publications yet. Add one using the form.</p>
                </div>
              ) : (
                <div className="space-y-3 max-h-[500px] overflow-y-auto">
                  {publications.map((pub) => (
                    <div
                      key={pub.id}
                      className="flex items-start justify-between gap-3 p-4 bg-gray-50 rounded-lg border border-gray-100"
                      data-testid={`publication-item-${pub.id}`}
                    >
                      <div className="flex-1 min-w-0">
                        <p className="font-semibold text-[#0a2a3a] truncate">{pub.titleEn}</p>
                        <p className="text-sm text-gray-500 mt-0.5">{pub.date}</p>
                        <a
                          href={pub.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs text-[#D4A847] hover:underline mt-1 truncate max-w-full"
                        >
                          <ExternalLink className="w-3 h-3 shrink-0" />
                          {pub.link}
                        </a>
                      </div>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => deletePubMutation.mutate(pub.id)}
                        disabled={deletePubMutation.isPending}
                        className="text-red-400 hover:text-red-600 hover:bg-red-50 shrink-0"
                        data-testid={`button-delete-${pub.id}`}
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {activeTab === "contacts" && (
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <h2 className="text-lg font-bold text-[#0a2a3a] mb-5 flex items-center gap-2">
              <Users className="w-5 h-5 text-[#D4A847]" />
              Form Registrations
              <span className="text-sm font-normal text-gray-500">({contacts.length} total)</span>
            </h2>

            {contactsLoading ? (
              <div className="text-center py-12 text-gray-400">Loading...</div>
            ) : contacts.length === 0 ? (
              <div className="text-center py-12 text-gray-400">
                <Users className="w-12 h-12 mx-auto mb-3 opacity-30" />
                <p>No registrations yet.</p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-gray-100 text-left">
                      <th className="pb-3 font-semibold text-gray-500 pr-4">Name</th>
                      <th className="pb-3 font-semibold text-gray-500 pr-4">Email</th>
                      <th className="pb-3 font-semibold text-gray-500 pr-4">Role</th>
                      <th className="pb-3 font-semibold text-gray-500 pr-4">Message</th>
                      <th className="pb-3 font-semibold text-gray-500">Date</th>
                    </tr>
                  </thead>
                  <tbody>
                    {contacts.map((contact, idx) => (
                      <tr
                        key={contact.id}
                        className={`border-b border-gray-50 ${idx % 2 === 0 ? "" : "bg-gray-50/50"}`}
                        data-testid={`contact-row-${contact.id}`}
                      >
                        <td className="py-3 pr-4 font-medium text-[#0a2a3a]">{contact.name}</td>
                        <td className="py-3 pr-4 text-gray-600">{contact.email}</td>
                        <td className="py-3 pr-4">
                          <span className="inline-block px-2 py-0.5 bg-[#D4A847]/10 text-[#D4A847] rounded text-xs font-medium">
                            {contact.role}
                          </span>
                        </td>
                        <td className="py-3 pr-4 text-gray-500 max-w-xs truncate">{contact.message || "—"}</td>
                        <td className="py-3 text-gray-400 whitespace-nowrap">
                          {contact.createdAt
                            ? new Date(contact.createdAt).toLocaleDateString("en-GB", {
                                day: "numeric",
                                month: "short",
                                year: "numeric",
                              })
                            : "—"}
                        </td>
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
