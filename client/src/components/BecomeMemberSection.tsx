import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ArrowRight, X, CheckCircle2, Loader2, Info } from "lucide-react";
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

const teamDescriptions = {
  Resala: {
    ar: "تربط الشباب بقادة ملهمين عبر المحاضرات والإرشاد، مع تقديم رؤى حقيقية حول مسارات مهنية وصناعات متنوعة.",
    en: "Connects youth with inspiring leaders through talks and mentorship, offering real insights into different career paths and industries.",
    color: "#F5C842",
  },
  Badir: {
    ar: "تشرك الشباب في فرص تطوع ذات قيمة في مجالات مجتمعية وبيئية واجتماعية لإحداث أثر حقيقي.",
    en: "Engages youth in meaningful volunteering opportunities across community, environmental, and social initiatives to drive real impact.",
    color: "#22C55E",
  },
  Nomakkin: {
    ar: "تزوّد الشباب بمهارات عملية وخبرة قيادية من خلال برامج التدريب والتعلم العملي.",
    en: "Equips youth with practical skills and leadership experience through internships and hands-on learning programs.",
    color: "#4B8BFF",
  },
} as const;

const benefits = {
  ar: [
    { num: "01", title: "شبكة علاقات حصرية", description: "تواصل مع شباب طموح ومحترفين من مختلف القطاعات" },
    { num: "02", title: "وصول مبكر للبرامج", description: "كن من أوائل المستفيدين من برامج اكتشفت نهجك ورسالة وبادر" },
    { num: "03", title: "تمثيل محلي وعالمي", description: "مثّل نهج في الفعاليات الإقليمية والدولية" },
    { num: "04", title: "شهادات وتكريم", description: "احصل على شهادات عضوية وتكريم من الجمعية والشركاء" },
  ],
  en: [
    { num: "01", title: "Exclusive Network", description: "Connect with ambitious youth and professionals across all sectors" },
    { num: "02", title: "Early Program Access", description: "Be among the first to benefit from Discover Your Path, Resala, and Badir" },
    { num: "03", title: "Local & Global Representation", description: "Represent Nahj at regional and international events" },
    { num: "04", title: "Certifications & Recognition", description: "Receive membership certificates and recognition from Nahj and partners" },
  ],
};

export function BecomeMemberSection() {
  const { isRTL, language } = useLanguage();
  const ArrowIcon = isRTL ? ArrowLeft : ArrowRight;
  const list = benefits[language === "ar" ? "ar" : "en"];
  const [open, setOpen] = useState(false);
  const [success, setSuccess] = useState(false);
  const [hoveredTeam, setHoveredTeam] = useState<keyof typeof teamDescriptions | null>(null);
  const ar = language === "ar";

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

  const watchAttended = form.watch("attendedEvents");

  return (
    <>
      {/* ── Editorial Section ── */}
      <section
        className="relative flex flex-col overflow-hidden selection:bg-[#D4A847] selection:text-[#0a2a3a]"
        style={{ background: "#0a2a3a", minHeight: "100vh" }}
      >
        {/* Decorative giant Arabic number */}
        <div
          aria-hidden="true"
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[#D4A847] font-serif leading-none select-none pointer-events-none whitespace-nowrap mix-blend-screen"
          style={{ fontSize: "clamp(10rem, 45vw, 45rem)", opacity: 0.03 }}
        >
          ١٢٠٠+
        </div>

        {/* Main content */}
        <div className="flex-1 flex items-center justify-center px-8 py-24 sm:py-32 relative z-10">
          <div className="text-center max-w-3xl flex flex-col items-center">
            {/* Eyebrow rule */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="flex items-center gap-4 mb-10"
              style={{ opacity: 0.85 }}
            >
              <div className="h-px w-10 bg-[#D4A847]" />
              <span className="text-xs uppercase tracking-[0.4em] text-[#D4A847] font-semibold">
                {ar ? "الانتساب" : "Join The Movement"}
              </span>
              <div className="h-px w-10 bg-[#D4A847]" />
            </motion.div>

            {/* Arabic headline */}
            <motion.h1
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.65, delay: 0.06 }}
              className="text-white leading-tight mb-5 font-serif"
              style={{ fontSize: "clamp(2.8rem, 8vw, 5.5rem)" }}
              dir="rtl"
            >
              كن جزءًا من نهج
            </motion.h1>

            {/* English sub-headline */}
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.12 }}
              className="font-light text-white/80 mb-8 tracking-wide"
              style={{ fontSize: "clamp(1.4rem, 4vw, 2.8rem)" }}
              dir="ltr"
            >
              Become Part of Nahj
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.18 }}
              className="text-lg text-white/55 font-light leading-relaxed mb-12 max-w-xl mx-auto"
              dir={ar ? "rtl" : "ltr"}
            >
              {ar
                ? "العضوية في نهج ليست مجرد لقب — إنها فرصة لتكون جزءًا من حركة تمكين حقيقية تصنع فارقًا في حياة الشباب."
                : "Step into a prestigious network of ambitious Saudi youth. Shape the future, access exclusive opportunities, and leave a lasting mark."}
            </motion.p>

            <motion.button
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: 0.26 }}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => { setOpen(true); setSuccess(false); }}
              className={`group inline-flex items-center gap-4 px-10 py-5 bg-[#D4A847] text-[#0a2a3a] text-sm font-bold tracking-[0.2em] uppercase transition-all hover:bg-white rounded-sm${isRTL ? " flex-row-reverse" : ""}`}
              data-testid="become-member-cta"
            >
              {ar ? "سجّل كعضو الآن" : "Apply Now"}
              <ArrowIcon className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
            </motion.button>
          </div>
        </div>

        {/* Bottom benefits bar */}
        <div className="relative z-20 border-t border-white/10" style={{ background: "rgba(10,42,58,0.85)", backdropFilter: "blur(8px)" }}>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 lg:divide-x divide-white/10">
            {list.map((benefit, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-20px" }}
                transition={{ duration: 0.45, delay: i * 0.08 }}
                className="p-8 lg:p-10 group hover:bg-white/[0.025] transition-colors duration-500 flex flex-col justify-between min-h-[200px]"
                dir={ar ? "rtl" : "ltr"}
              >
                <div className="flex items-end justify-between pb-6 mb-4 border-b border-white/10 text-[#D4A847] text-xs font-mono tracking-widest opacity-70 group-hover:opacity-100 transition-opacity">
                  <span>BENEFIT</span>
                  <span className="text-3xl font-serif leading-none">{benefit.num}</span>
                </div>
                <div>
                  <h3 className="text-white/90 font-medium text-base mb-2">{benefit.title}</h3>
                  <p className="text-white/45 text-sm leading-relaxed font-light">{benefit.description}</p>
                </div>
              </motion.div>
            ))}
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
                      <input {...form.register("phone")} type="tel" placeholder="+966..."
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

                  <Field label={ar ? "الفريق الذي تودّ الانضمام إليه *" : "Which team are you interested in? *"} error={form.formState.errors.team?.message} isRTL={isRTL}>
                    <div className="mt-1 space-y-2">
                      <div className="grid grid-cols-3 gap-2">
                        {(["Resala", "Badir", "Nomakkin"] as const).map(team => {
                          const desc = teamDescriptions[team];
                          const selected = form.watch("team") === team;
                          return (
                            <label
                              key={team}
                              onMouseEnter={() => setHoveredTeam(team)}
                              onMouseLeave={() => setHoveredTeam(null)}
                              className={`relative flex items-center justify-center gap-1.5 rounded-xl border-2 py-2.5 px-3 cursor-pointer text-sm font-semibold transition-all duration-200 ${selected ? "border-[#D4A847] bg-[#D4A847]/10 text-[#0a2a3a]" : "border-gray-200 text-gray-500 hover:border-gray-300 hover:bg-gray-50"}`}
                              data-testid={`team-option-${team.toLowerCase()}`}
                            >
                              <input type="radio" {...form.register("team")} value={team} className="sr-only" />
                              {team}
                              <Info className="w-3.5 h-3.5 opacity-40 shrink-0" />
                            </label>
                          );
                        })}
                      </div>

                      {/* Description panel — shown on hover (desktop) or when selected (mobile) */}
                      <AnimatePresence mode="wait">
                        {(() => {
                          const activeTeam = hoveredTeam ?? form.watch("team") ?? null;
                          if (!activeTeam) return null;
                          const desc = teamDescriptions[activeTeam];
                          return (
                            <motion.div
                              key={activeTeam}
                              initial={{ opacity: 0, y: -4, height: 0 }}
                              animate={{ opacity: 1, y: 0, height: "auto" }}
                              exit={{ opacity: 0, y: -4, height: 0 }}
                              transition={{ duration: 0.2 }}
                              className="overflow-hidden"
                            >
                              <div
                                className="rounded-xl px-4 py-3 flex items-start gap-2.5"
                                style={{ background: `${desc.color}12`, border: `1px solid ${desc.color}30` }}
                                dir={ar ? "rtl" : "ltr"}
                              >
                                <Info className="w-4 h-4 mt-0.5 shrink-0" style={{ color: desc.color }} />
                                <p className="text-sm leading-relaxed" style={{ color: "#0a2a3a", opacity: 0.75 }}>
                                  {ar ? desc.ar : desc.en}
                                </p>
                              </div>
                            </motion.div>
                          );
                        })()}
                      </AnimatePresence>
                    </div>
                  </Field>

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

                  {watchAttended === "Yes" && (
                    <Field label={ar ? "إن كانت نعم، أي منها؟" : "If yes, which ones?"} isRTL={isRTL}>
                      <textarea {...form.register("whichEvents")} rows={2}
                        placeholder={ar ? "اذكر الفعاليات التي حضرتها..." : "Mention the events you attended..."}
                        className={inputCls + " resize-none"} />
                    </Field>
                  )}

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
