import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Users, Star, Globe, Award, ArrowLeft, ArrowRight, X, CheckCircle2, Loader2 } from "lucide-react";
import { useLanguage } from "@/lib/language-context";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useMutation } from "@tanstack/react-query";

const applicationSchema = z.object({
  fullName: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email"),
  phone: z.string().min(7, "Please enter a valid phone number"),
  age: z.string().min(1, "Age is required"),
  city: z.string().min(1, "City is required"),
  team: z.enum(["Resala", "Badir", "Nomakkin"], { required_error: "Please select a team" }),
  attendedEvents: z.enum(["Yes", "No"], { required_error: "Please answer this question" }),
  whichEvents: z.string().optional(),
  whyJoin: z.string().optional(),
});

type ApplicationData = z.infer<typeof applicationSchema>;

const benefits = {
  ar: [
    { icon: Users, title: "شبكة علاقات حصرية", description: "تواصل مع شباب طموح ومحترفين من مختلف القطاعات" },
    { icon: Star, title: "وصول مبكر للبرامج", description: "كن من أوائل المستفيدين من برامج نهجك ورسالة وبادر" },
    { icon: Globe, title: "تمثيل محلي وعالمي", description: "مثّل نهج في الفعاليات الإقليمية والدولية" },
    { icon: Award, title: "شهادات وتكريم", description: "احصل على شهادات عضوية وتكريم من الجمعية والشركاء" },
  ],
  en: [
    { icon: Users, title: "Exclusive Network", description: "Connect with ambitious youth and professionals across all sectors" },
    { icon: Star, title: "Early Program Access", description: "Be among the first to benefit from Nahjak, Resala, and Badir" },
    { icon: Globe, title: "Local & Global Representation", description: "Represent Nahj at regional and international events" },
    { icon: Award, title: "Certifications & Recognition", description: "Receive membership certificates and recognition from Nahj and partners" },
  ],
};

export function BecomeMemberSection() {
  const { isRTL, language } = useLanguage();
  const ArrowIcon = isRTL ? ArrowLeft : ArrowRight;
  const list = benefits[language === "ar" ? "ar" : "en"];
  const [open, setOpen] = useState(false);
  const [success, setSuccess] = useState(false);

  const form = useForm<ApplicationData>({
    resolver: zodResolver(applicationSchema),
    defaultValues: { fullName: "", email: "", phone: "", age: "", city: "", team: undefined, attendedEvents: undefined, whichEvents: "", whyJoin: "" },
  });

  const submitMutation = useMutation({
    mutationFn: async (data: ApplicationData) => {
      const res = await fetch("/api/member-applications", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error("Failed to submit");
      return res.json();
    },
    onSuccess: () => { setSuccess(true); form.reset(); },
  });

  const ar = language === "ar";
  const watchAttended = form.watch("attendedEvents");

  return (
    <>
      <section className="relative py-24 sm:py-32 overflow-hidden" style={{ background: "#0a2a3a" }}>
        <div className="absolute inset-0 opacity-[0.04]" style={{
          backgroundImage: "radial-gradient(circle at 1px 1px, #D4A847 1px, transparent 0)",
          backgroundSize: "32px 32px",
        }} />
        <div className={`absolute top-0 ${isRTL ? "left-0" : "right-0"} w-[40vw] h-[40vw] rounded-full pointer-events-none`}
          style={{ background: "radial-gradient(circle, rgba(212,168,71,0.12) 0%, transparent 70%)" }} />

        <div className="relative max-w-7xl mx-auto px-6 sm:px-10 lg:px-16">
          <div className={`flex flex-col lg:flex-row gap-16 items-center ${isRTL ? "lg:flex-row-reverse" : ""}`}>
            <div className={`flex-1 ${isRTL ? "text-right" : "text-left"}`}>
              <motion.span initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                transition={{ duration: 0.5 }} className="inline-block text-xs font-bold uppercase tracking-[0.25em] text-[#D4A847] mb-5">
                {ar ? "الانتساب" : "Membership"}
              </motion.span>

              <motion.h2 initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                transition={{ duration: 0.65, delay: 0.06 }}
                className="text-4xl sm:text-5xl lg:text-6xl font-black text-white leading-tight mb-6">
                {ar ? <>{"\u0643\u0646 \u062C\u0632\u0621\u064B\u0627 \u0645\u0646 "}<span style={{ color: "#D4A847" }}>{"نهج"}</span></> : <>{"Become Part of "}<span style={{ color: "#D4A847" }}>{"Nahj"}</span></>}
              </motion.h2>

              <motion.p initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.12 }}
                className="text-white/55 text-lg sm:text-xl leading-relaxed mb-10 max-w-lg">
                {ar
                  ? "العضوية في نهج ليست مجرد لقب — إنها فرصة لتكون جزءًا من حركة تمكين حقيقية تصنع فارقًا في حياة الشباب."
                  : "Membership in Nahj is more than a title — it's an opportunity to be part of a real empowerment movement that makes a difference."}
              </motion.p>

              <motion.button initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                transition={{ duration: 0.55, delay: 0.2 }}
                whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.98 }}
                onClick={() => { setOpen(true); setSuccess(false); }}
                className={`inline-flex items-center gap-3 px-8 py-4 rounded-2xl font-bold text-lg transition-all duration-300 ${isRTL ? "flex-row-reverse" : ""}`}
                style={{ background: "#D4A847", color: "#0a2a3a", boxShadow: "0 0 40px rgba(212,168,71,0.35)" }}
                data-testid="become-member-cta">
                {ar ? "سجّل كعضو الآن" : "Register as a Member"}
                <ArrowIcon className="w-5 h-5" />
              </motion.button>
            </div>

            <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-4 w-full">
              {list.map((benefit, idx) => {
                const Icon = benefit.icon;
                return (
                  <motion.div key={idx} initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-30px" }} transition={{ duration: 0.5, delay: idx * 0.09 }}
                    className={`rounded-2xl p-6 ${isRTL ? "text-right" : "text-left"}`}
                    style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(212,168,71,0.18)" }}>
                    <div className="w-11 h-11 rounded-xl flex items-center justify-center mb-4"
                      style={{ background: "rgba(212,168,71,0.12)", border: "1px solid rgba(212,168,71,0.3)" }}>
                      <Icon className="w-5 h-5" style={{ color: "#D4A847" }} />
                    </div>
                    <h3 className="text-white font-bold text-base mb-1.5">{benefit.title}</h3>
                    <p className="text-white/45 text-sm leading-relaxed">{benefit.description}</p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ── Application Modal ── */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            style={{ background: "rgba(0,0,0,0.7)" }}
            onClick={(e) => { if (e.target === e.currentTarget) setOpen(false); }}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }} transition={{ duration: 0.3 }}
              className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto"
              dir={isRTL ? "rtl" : "ltr"}
            >
              {/* Header */}
              <div className="sticky top-0 bg-white border-b border-gray-100 px-7 py-5 flex items-center justify-between z-10">
                <div>
                  <h2 className="text-xl font-bold text-[#0a2a3a]">{ar ? "طلب عضوية نهج" : "Nahj Member Application"}</h2>
                  <p className="text-sm text-gray-400 mt-0.5">{ar ? "أكمل النموذج التالي للانضمام إلينا" : "Complete the form below to join us"}</p>
                </div>
                <button onClick={() => setOpen(false)} className="text-gray-400 hover:text-gray-600 transition-colors p-1">
                  <X className="w-5 h-5" />
                </button>
              </div>

              {success ? (
                <div className="p-10 text-center">
                  <CheckCircle2 className="w-16 h-16 text-green-500 mx-auto mb-4" />
                  <h3 className="text-2xl font-bold text-[#0a2a3a] mb-2">
                    {ar ? "تم استلام طلبك!" : "Application Received!"}
                  </h3>
                  <p className="text-gray-500 mb-6">
                    {ar ? "شكرًا لاهتمامك بالانضمام إلى نهج. سنتواصل معك قريبًا." : "Thank you for your interest in joining Nahj. We'll be in touch soon."}
                  </p>
                  <button onClick={() => setOpen(false)}
                    className="px-8 py-3 rounded-xl font-bold text-white" style={{ background: "#D4A847" }}>
                    {ar ? "إغلاق" : "Close"}
                  </button>
                </div>
              ) : (
                <form onSubmit={form.handleSubmit(d => submitMutation.mutate(d))} className="p-7 space-y-5">
                  {/* Full Name */}
                  <Field label={ar ? "الاسم الكامل *" : "Full Name *"} error={form.formState.errors.fullName?.message} isRTL={isRTL}>
                    <input {...form.register("fullName")} placeholder={ar ? "أدخل اسمك الكامل" : "Enter your full name"}
                      className={inputCls} data-testid="input-fullname" />
                  </Field>

                  <div className="grid grid-cols-2 gap-4">
                    <Field label={ar ? "البريد الإلكتروني *" : "Email Address *"} error={form.formState.errors.email?.message} isRTL={isRTL}>
                      <input {...form.register("email")} type="email" placeholder="example@email.com"
                        className={inputCls} dir="ltr" data-testid="input-email" />
                    </Field>
                    <Field label={ar ? "رقم الجوال *" : "Phone Number *"} error={form.formState.errors.phone?.message} isRTL={isRTL}>
                      <input {...form.register("phone")} type="tel" placeholder={ar ? "+966..." : "+966..."}
                        className={inputCls} dir="ltr" data-testid="input-phone" />
                    </Field>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <Field label={ar ? "العمر *" : "Age *"} error={form.formState.errors.age?.message} isRTL={isRTL}>
                      <input {...form.register("age")} type="number" min="10" max="30" placeholder={ar ? "مثال: 18" : "e.g. 18"}
                        className={inputCls} dir="ltr" data-testid="input-age" />
                    </Field>
                    <Field label={ar ? "المدينة *" : "City *"} error={form.formState.errors.city?.message} isRTL={isRTL}>
                      <input {...form.register("city")} placeholder={ar ? "مثال: الرياض" : "e.g. Riyadh"}
                        className={inputCls} data-testid="input-city" />
                    </Field>
                  </div>

                  {/* Team */}
                  <Field label={ar ? "الفريق الذي تودّ الانضمام إليه *" : "Which team are you interested in? *"} error={form.formState.errors.team?.message} isRTL={isRTL}>
                    <div className="grid grid-cols-3 gap-2 mt-1">
                      {(["Resala", "Badir", "Nomakkin"] as const).map(team => (
                        <label key={team} className={`flex items-center justify-center gap-2 rounded-xl border-2 py-2.5 px-3 cursor-pointer text-sm font-semibold transition-all duration-200 ${form.watch("team") === team ? "border-[#D4A847] bg-[#D4A847]/10 text-[#0a2a3a]" : "border-gray-200 text-gray-500 hover:border-gray-300"}`}>
                          <input type="radio" {...form.register("team")} value={team} className="sr-only" />
                          {team}
                        </label>
                      ))}
                    </div>
                  </Field>

                  {/* Attended events */}
                  <Field label={ar ? "هل حضرت أي فعاليات أو برامج لنهج من قبل؟ *" : "Have you attended any NAHJ events or programs? *"} error={form.formState.errors.attendedEvents?.message} isRTL={isRTL}>
                    <div className="flex gap-3 mt-1">
                      {(["Yes", "No"] as const).map(val => (
                        <label key={val} className={`flex items-center gap-2 rounded-xl border-2 py-2.5 px-5 cursor-pointer text-sm font-semibold transition-all ${form.watch("attendedEvents") === val ? "border-[#D4A847] bg-[#D4A847]/10 text-[#0a2a3a]" : "border-gray-200 text-gray-500 hover:border-gray-300"}`}>
                          <input type="radio" {...form.register("attendedEvents")} value={val} className="sr-only" />
                          {ar ? (val === "Yes" ? "نعم" : "لا") : val}
                        </label>
                      ))}
                    </div>
                  </Field>

                  {/* Which events — conditional */}
                  {watchAttended === "Yes" && (
                    <Field label={ar ? "إن كانت نعم، أي منها؟" : "If yes, which ones?"} isRTL={isRTL}>
                      <textarea {...form.register("whichEvents")} rows={2}
                        placeholder={ar ? "اذكر الفعاليات التي حضرتها..." : "Mention the events you attended..."}
                        className={inputCls + " resize-none"} />
                    </Field>
                  )}

                  {/* Why join */}
                  <Field label={ar ? "لماذا تريد الانضمام إلى نهج؟" : "Why do you want to join Nahj?"} isRTL={isRTL}>
                    <textarea {...form.register("whyJoin")} rows={3}
                      placeholder={ar ? "شاركنا أهدافك ودوافعك..." : "Share your goals and motivations..."}
                      className={inputCls + " resize-none"} />
                  </Field>

                  {submitMutation.isError && (
                    <p className="text-red-500 text-sm text-center">
                      {ar ? "حدث خطأ. حاول مرة أخرى." : "Something went wrong. Please try again."}
                    </p>
                  )}

                  <button type="submit" disabled={submitMutation.isPending}
                    className="w-full py-4 rounded-xl font-bold text-lg text-[#0a2a3a] transition-all hover:brightness-105 disabled:opacity-60 flex items-center justify-center gap-2"
                    style={{ background: "#D4A847" }} data-testid="button-submit-application">
                    {submitMutation.isPending
                      ? <><Loader2 className="w-5 h-5 animate-spin" /> {ar ? "جارٍ الإرسال..." : "Submitting..."}</>
                      : (ar ? "إرسال الطلب" : "Submit Application")}
                  </button>
                </form>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

const inputCls = "w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#D4A847]/40 focus:border-[#D4A847] transition-all";

function Field({ label, error, children, isRTL }: { label: string; error?: string; children: React.ReactNode; isRTL?: boolean }) {
  return (
    <div className={isRTL ? "text-right" : "text-left"}>
      <label className="block text-sm font-semibold text-[#0a2a3a] mb-1.5">{label}</label>
      {children}
      {error && <p className="text-red-500 text-xs mt-1">{error}</p>}
    </div>
  );
}
