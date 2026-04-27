import { useEffect, useState } from "react";
import { useParams, useLocation } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { useQuery, useMutation } from "@tanstack/react-query";
import { useLanguage } from "@/lib/language-context";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import {
  ArrowLeft, ArrowRight, Users, Briefcase, Heart, CheckCircle2,
  CalendarDays, MapPin, Star, ListChecks, X, Loader2, CalendarCheck, Clock,
} from "lucide-react";
import type { Activity } from "@shared/schema";

import programBg1 from "@assets/e4233973-f268-4750-a414-c16228f1d7d8_1768495991921.jpg";
import programBg2 from "@assets/IMG_0241_1768312222850.jpg";
import programBg3 from "@assets/IMG_5405_1768496202738.JPG";

const EASE = [0.32, 0.72, 0, 1] as const;

const programMeta: Record<string, {
  color: string; colorMid: string; colorDim: string; colorBorder: string;
  gradient: string; heroGradient: string; bg: string; image: string;
  icon: React.ComponentType<{ className?: string }>;
  stats: { value: string; label: { ar: string; en: string } }[];
  seats: { ar: string; en: string }; nextDate: { ar: string; en: string }; location: { ar: string; en: string };
}> = {
  nahjak: {
    color: "#4B8BFF", colorMid: "rgba(75,139,255,0.35)", colorDim: "rgba(75,139,255,0.12)", colorBorder: "rgba(75,139,255,0.3)",
    gradient: "linear-gradient(135deg, rgba(75,139,255,0.22) 0%, rgba(75,139,255,0.04) 100%)",
    heroGradient: "linear-gradient(to top, #040f3c 0%, rgba(4,15,60,0.7) 40%, rgba(20,50,140,0.5) 100%)",
    bg: "#03091e", image: programBg1, icon: Briefcase,
    stats: [
      { value: "500+", label: { ar: "فرصة تدريبية", en: "Training Opportunities" } },
      { value: "100+", label: { ar: "شركة شريكة", en: "Partner Companies" } },
      { value: "85%", label: { ar: "نسبة الرضا", en: "Satisfaction Rate" } },
      { value: "2+", label: { ar: "سنوات خبرة", en: "Years Running" } },
    ],
    seats: { ar: "احجز مقعدك في اكتشفت نهجك", en: "Book Your Seat in Discover Your Path" },
    nextDate: { ar: "الدفعة القادمة: صيف ٢٠٢٥", en: "Next Cohort: Summer 2025" },
    location: { ar: "الرياض · جدة · المنطقة الشرقية", en: "Riyadh · Jeddah · Eastern Province" },
  },
  resala: {
    color: "#F5C842", colorMid: "rgba(245,200,66,0.35)", colorDim: "rgba(245,200,66,0.12)", colorBorder: "rgba(245,200,66,0.3)",
    gradient: "linear-gradient(135deg, rgba(245,200,66,0.22) 0%, rgba(245,200,66,0.04) 100%)",
    heroGradient: "linear-gradient(to top, #3c2800 0%, rgba(60,40,0,0.7) 40%, rgba(140,100,0,0.5) 100%)",
    bg: "#261800", image: programBg2, icon: Users,
    stats: [
      { value: "200+", label: { ar: "جلسة تعريفية", en: "Info Sessions" } },
      { value: "150+", label: { ar: "متحدث ملهم", en: "Inspiring Speakers" } },
      { value: "10K+", label: { ar: "مستفيد", en: "Beneficiaries" } },
      { value: "12+", label: { ar: "مجالاً مهنياً", en: "Career Fields" } },
    ],
    seats: { ar: "سجّل في الجلسة القادمة", en: "Register for Next Session" },
    nextDate: { ar: "الجلسة القادمة: يناير ٢٠٢٥", en: "Next Session: January 2025" },
    location: { ar: "الرياض · الكويت · أبو ظبي", en: "Riyadh · Kuwait · Abu Dhabi" },
  },
  badir: {
    color: "#22C55E", colorMid: "rgba(34,197,94,0.35)", colorDim: "rgba(34,197,94,0.12)", colorBorder: "rgba(34,197,94,0.3)",
    gradient: "linear-gradient(135deg, rgba(34,197,94,0.22) 0%, rgba(34,197,94,0.04) 100%)",
    heroGradient: "linear-gradient(to top, #051e0e 0%, rgba(5,30,14,0.7) 40%, rgba(10,80,35,0.5) 100%)",
    bg: "#03120a", image: programBg3, icon: Heart,
    stats: [
      { value: "3K+", label: { ar: "متطوع نشط", en: "Active Volunteers" } },
      { value: "15K+", label: { ar: "ساعة تطوعية", en: "Volunteer Hours" } },
      { value: "20+", label: { ar: "مبادرة مجتمعية", en: "Community Initiatives" } },
      { value: "6", label: { ar: "مدن", en: "Cities" } },
    ],
    seats: { ar: "انضم كمتطوع", en: "Join as a Volunteer" },
    nextDate: { ar: "التسجيل مفتوح الآن", en: "Registration Open Now" },
    location: { ar: "جميع المناطق", en: "All Regions" },
  },
};

function RegistrationModal({
  activity, meta, isRTL, language, onClose,
}: {
  activity: Activity; meta: typeof programMeta[string]; isRTL: boolean; language: string; onClose: () => void;
}) {
  const ar = language === "ar";
  const [form, setForm] = useState({ name: "", email: "", phone: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [success, setSuccess] = useState(false);

  const registerMutation = useMutation({
    mutationFn: async () => {
      const res = await fetch(`/api/activities/${activity.id}/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error("Failed");
      return res.json();
    },
    onSuccess: () => setSuccess(true),
  });

  const validate = () => {
    const e: Record<string, string> = {};
    if (!form.name.trim()) e.name = ar ? "الاسم مطلوب" : "Name is required";
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = ar ? "بريد إلكتروني صحيح مطلوب" : "Valid email required";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) registerMutation.mutate();
  };

  const title = ar ? activity.titleAr : activity.titleEn;
  const description = ar ? activity.descriptionAr : activity.descriptionEn;
  const location = ar ? activity.locationAr : activity.locationEn;

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ background: "rgba(0,0,0,0.8)" }}
      onClick={e => { if (e.target === e.currentTarget) onClose(); }}>
      <motion.div initial={{ opacity: 0, scale: 0.95, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }} transition={{ duration: 0.3 }}
        className="w-full max-w-md rounded-2xl overflow-hidden shadow-2xl"
        style={{ background: "#0a1628", border: `1px solid ${meta.colorBorder}` }}
        dir={isRTL ? "rtl" : "ltr"}>

        {/* Header */}
        <div className="px-7 py-5 flex items-start justify-between gap-4" style={{ borderBottom: `1px solid ${meta.colorBorder}` }}>
          <div>
            <p className="text-xs font-bold uppercase tracking-widest mb-1" style={{ color: meta.color }}>
              {ar ? "التسجيل في الفعالية" : "Event Registration"}
            </p>
            <h3 className="text-white font-bold text-lg leading-tight">{title}</h3>
            <div className="flex flex-wrap gap-3 mt-2">
              <span className="text-white/45 text-xs flex items-center gap-1">
                <CalendarDays className="w-3 h-3" style={{ color: meta.color }} />
                {new Date(activity.eventDate).toLocaleDateString(ar ? "ar-SA" : "en-GB", { day: "numeric", month: "long", year: "numeric", hour: "2-digit", minute: "2-digit" })}
              </span>
              {location && (
                <span className="text-white/45 text-xs flex items-center gap-1">
                  <MapPin className="w-3 h-3" style={{ color: meta.color }} />{location}
                </span>
              )}
            </div>
          </div>
          <button onClick={onClose} className="text-white/40 hover:text-white/80 transition-colors shrink-0 mt-1">
            <X className="w-5 h-5" />
          </button>
        </div>

        {success ? (
          <div className="px-7 py-10 text-center">
            <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4" style={{ background: meta.colorDim }}>
              <CalendarCheck className="w-8 h-8" style={{ color: meta.color }} />
            </div>
            <h4 className="text-white font-bold text-xl mb-2">{ar ? "تم التسجيل بنجاح!" : "Registration Successful!"}</h4>
            <p className="text-white/50 text-sm mb-6">
              {ar ? "سنتواصل معك قبل الفعالية." : "We'll be in touch before the event."}
            </p>
            <button onClick={onClose}
              className="px-8 py-3 rounded-xl font-bold text-sm"
              style={{ background: meta.color, color: "#000" }}>
              {ar ? "إغلاق" : "Close"}
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="px-7 py-6 space-y-4">
            {description && (
              <p className="text-white/45 text-sm leading-relaxed pb-1">{description}</p>
            )}
            <ModalField label={ar ? "الاسم الكامل *" : "Full Name *"} error={errors.name}>
              <input value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                placeholder={ar ? "أدخل اسمك" : "Enter your name"}
                className="w-full rounded-xl px-4 py-2.5 text-sm text-white placeholder:text-white/30 focus:outline-none focus:ring-2 transition-all"
                style={{ background: "rgba(255,255,255,0.06)", border: `1px solid ${meta.colorBorder}` }}
                data-testid="input-reg-name" />
            </ModalField>
            <ModalField label={ar ? "البريد الإلكتروني *" : "Email Address *"} error={errors.email}>
              <input type="email" value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                placeholder="example@email.com" dir="ltr"
                className="w-full rounded-xl px-4 py-2.5 text-sm text-white placeholder:text-white/30 focus:outline-none focus:ring-2 transition-all"
                style={{ background: "rgba(255,255,255,0.06)", border: `1px solid ${meta.colorBorder}` }}
                data-testid="input-reg-email" />
            </ModalField>
            <ModalField label={ar ? "رقم الجوال" : "Phone Number"}>
              <input type="tel" value={form.phone} onChange={e => setForm(f => ({ ...f, phone: e.target.value }))}
                placeholder="+966..." dir="ltr"
                className="w-full rounded-xl px-4 py-2.5 text-sm text-white placeholder:text-white/30 focus:outline-none focus:ring-2 transition-all"
                style={{ background: "rgba(255,255,255,0.06)", border: `1px solid ${meta.colorBorder}` }}
                data-testid="input-reg-phone" />
            </ModalField>

            {registerMutation.isError && (
              <p className="text-red-400 text-sm">{ar ? "حدث خطأ. حاول مرة أخرى." : "Something went wrong. Try again."}</p>
            )}

            <button type="submit" disabled={registerMutation.isPending}
              className="w-full py-3.5 rounded-xl font-bold text-sm flex items-center justify-center gap-2 transition-all hover:brightness-105 disabled:opacity-60"
              style={{ background: meta.color, color: "#000" }}
              data-testid="button-confirm-register">
              {registerMutation.isPending
                ? <><Loader2 className="w-4 h-4 animate-spin" /> {ar ? "جارٍ التسجيل..." : "Registering..."}</>
                : (ar ? "تأكيد التسجيل" : "Confirm Registration")}
            </button>
          </form>
        )}
      </motion.div>
    </motion.div>
  );
}

function ModalField({ label, error, children }: { label: string; error?: string; children: React.ReactNode }) {
  return (
    <div>
      <label className="block text-xs font-semibold text-white/60 mb-1.5">{label}</label>
      {children}
      {error && <p className="text-red-400 text-xs mt-1">{error}</p>}
    </div>
  );
}

export default function ProgramPage() {
  const { id } = useParams<{ id: string }>();
  const [, navigate] = useLocation();
  const { content, isRTL, language } = useLanguage();
  const [registeringActivity, setRegisteringActivity] = useState<Activity | null>(null);

  const allPrograms: any[] = [];
  content.tracks.items.forEach((track: any) => {
    (track.programs || []).forEach((p: any) => allPrograms.push(p));
  });

  const program = allPrograms.find((p: any) => p.id === id);
  const meta = programMeta[id || ""] || programMeta.nahjak;
  const BackIcon = isRTL ? ArrowRight : ArrowLeft;
  const Icon = meta.icon;
  const lang = language === "ar" ? "ar" : "en";
  const ar = language === "ar";

  const { data: dbActivities = [] } = useQuery<Activity[]>({
    queryKey: ["/api/activities", id],
    queryFn: () => fetch(`/api/activities?programId=${id}`).then(r => r.json()),
    enabled: !!id,
  });

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [id]);

  if (!program) {
    navigate("/");
    return null;
  }

  return (
    <div style={{ background: meta.bg }} className="min-h-screen text-white">
      <Header />

      {/* ── HERO ── */}
      <section className="relative min-h-screen flex flex-col justify-end overflow-hidden">
        <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url(${meta.image})` }} />
        <div className="absolute inset-0" style={{ background: meta.heroGradient }} />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/30" />

        <div className="absolute top-24 right-6 sm:right-10 lg:right-16 z-20">
          <button onClick={() => navigate("/")}
            className={`flex items-center gap-2 text-white/70 hover:text-white transition-all duration-200 text-sm font-semibold px-4 py-2 rounded-full backdrop-blur-sm ${isRTL ? "flex-row-reverse" : ""}`}
            style={{ background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.15)" }}>
            <BackIcon className="w-4 h-4" />
            {ar ? "العودة للرئيسية" : "Back to Home"}
          </button>
        </div>

        <div className={`relative z-10 px-6 sm:px-10 lg:px-20 pb-20 sm:pb-28 lg:pb-36 ${isRTL ? "text-right" : "text-left"}`}>
          <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, ease: EASE }}>
            <span className="inline-block text-xs uppercase tracking-[0.3em] font-semibold px-4 py-2 rounded-full mb-6"
              style={{ color: meta.color, background: meta.colorDim, border: `1px solid ${meta.colorBorder}` }}>
              {program.tagline}
            </span>
            <div className="w-16 h-16 rounded-2xl flex items-center justify-center mb-8"
              style={{ background: meta.colorMid, border: `1px solid ${meta.colorBorder}` }}>
              <Icon className="w-8 h-8" style={{ color: meta.color }} />
            </div>
            <h1 className="text-6xl sm:text-8xl lg:text-[10rem] font-black tracking-tight leading-none mb-6"
              style={{ color: "white", textShadow: `0 0 80px ${meta.colorMid}` }}>
              {program.name}
            </h1>
            <p className="text-white/70 text-xl sm:text-2xl max-w-2xl leading-relaxed">{program.description}</p>
            <div className={`flex flex-wrap gap-5 mt-8 ${isRTL ? "flex-row-reverse" : ""}`}>
              <div className={`flex items-center gap-2 text-white/50 text-sm ${isRTL ? "flex-row-reverse" : ""}`}>
                <CalendarDays className="w-4 h-4" style={{ color: meta.color }} />{meta.nextDate[lang]}
              </div>
              <div className={`flex items-center gap-2 text-white/50 text-sm ${isRTL ? "flex-row-reverse" : ""}`}>
                <MapPin className="w-4 h-4" style={{ color: meta.color }} />{meta.location[lang]}
              </div>
            </div>
          </motion.div>
        </div>

        <motion.div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.2, duration: 0.6 }}>
          <span className="text-white/30 text-xs uppercase tracking-widest">{ar ? "اكتشف المزيد" : "Explore"}</span>
          <motion.div className="w-px h-10 origin-top"
            style={{ background: `linear-gradient(to bottom, ${meta.color}, transparent)` }}
            animate={{ scaleY: [0, 1, 0] }} transition={{ repeat: Infinity, duration: 1.6, ease: "easeInOut" }} />
        </motion.div>
      </section>

      {/* ── STATS ── */}
      <section className="relative py-20 sm:py-24" style={{ background: meta.bg }}>
        <div className="absolute inset-0 opacity-[0.03]"
          style={{ backgroundImage: "radial-gradient(circle at 1px 1px, white 1px, transparent 0)", backgroundSize: "28px 28px" }} />
        <div className="relative max-w-6xl mx-auto px-6 sm:px-10 lg:px-20">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            transition={{ duration: 0.7, ease: EASE }} className={`mb-14 ${isRTL ? "text-right" : "text-left"}`}>
            <span className="text-xs uppercase tracking-[0.3em] font-semibold block mb-3" style={{ color: meta.color }}>
              {ar ? "بالأرقام" : "By the Numbers"}
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-light text-white">{ar ? "أثرنا حتى الآن" : "Our Impact So Far"}</h2>
          </motion.div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {meta.stats.map((stat, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.1, ease: EASE }}
                className="rounded-2xl p-6 sm:p-8 flex flex-col"
                style={{ background: `linear-gradient(145deg, ${meta.colorDim} 0%, transparent 100%)`, border: `1px solid ${meta.colorBorder}` }}>
                <span className="text-4xl sm:text-5xl lg:text-6xl font-black leading-none mb-3" style={{ color: meta.color }}>{stat.value}</span>
                <span className="text-white/55 text-sm sm:text-base font-medium">{stat.label[lang]}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── ABOUT ── */}
      <section className="py-20 sm:py-28" style={{ background: `${meta.bg}ee` }}>
        <div className="max-w-6xl mx-auto px-6 sm:px-10 lg:px-20">
          <div className={`grid lg:grid-cols-2 gap-16 items-center ${isRTL ? "lg:flex lg:flex-row-reverse" : ""}`}>
            <motion.div initial={{ opacity: 0, x: isRTL ? 40 : -40 }} whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }} transition={{ duration: 0.7, ease: EASE }}
              className={isRTL ? "text-right" : "text-left"}>
              <span className="text-xs uppercase tracking-[0.3em] font-semibold block mb-4" style={{ color: meta.color }}>
                {ar ? "عن البرنامج" : "About the Program"}
              </span>
              <h2 className="text-3xl sm:text-4xl font-light text-white mb-6 leading-snug">
                {ar ? `ما هو ${program.name}؟` : `What is ${program.name}?`}
              </h2>
              <p className="text-white/60 text-lg sm:text-xl leading-relaxed mb-8">{program.details}</p>
              <div className="space-y-4">
                {program.achievements?.map((item: string, idx: number) => (
                  <motion.div key={idx} initial={{ opacity: 0, x: isRTL ? 16 : -16 }} whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }} transition={{ duration: 0.4, delay: idx * 0.1, ease: EASE }}
                    className={`flex items-center gap-3 ${isRTL ? "flex-row-reverse" : ""}`}>
                    <CheckCircle2 className="w-5 h-5 shrink-0" style={{ color: meta.color }} />
                    <span className="text-white/75 text-base sm:text-lg">{item}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
            <motion.div initial={{ opacity: 0, x: isRTL ? -40 : 40 }} whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }} transition={{ duration: 0.7, delay: 0.1, ease: EASE }} className="relative">
              <div className="absolute -inset-4 rounded-3xl opacity-20 blur-3xl" style={{ background: meta.color }} />
              <div className="relative rounded-2xl overflow-hidden aspect-[4/3]" style={{ border: `1px solid ${meta.colorBorder}` }}>
                <img src={meta.image} alt={program.name} className="w-full h-full object-cover" loading="lazy" decoding="async" />
                <div className="absolute inset-0" style={{ background: `linear-gradient(to top, ${meta.bg}cc 0%, transparent 50%)` }} />
                <div className="absolute bottom-5 left-5 right-5 rounded-xl px-5 py-4 backdrop-blur-md"
                  style={{ background: "rgba(0,0,0,0.5)", border: `1px solid ${meta.colorBorder}` }}>
                  <div className={`flex items-center gap-3 ${isRTL ? "flex-row-reverse" : ""}`}>
                    <Star className="w-4 h-4" style={{ color: meta.color }} />
                    <span className="text-white/80 text-sm font-medium">{meta.stats[0].value} {meta.stats[0].label[lang]}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── STATIC ACTIVITIES ── */}
      {program.activities && program.activities.length > 0 && (
        <section className="py-20 sm:py-28" style={{ background: meta.bg }}>
          <div className="max-w-6xl mx-auto px-6 sm:px-10 lg:px-20">
            <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ duration: 0.7, ease: EASE }} className={`mb-14 ${isRTL ? "text-right" : "text-left"}`}>
              <span className="text-xs uppercase tracking-[0.3em] font-semibold block mb-3" style={{ color: meta.color }}>
                {ar ? "الأنشطة" : "Activities"}
              </span>
              <div className={`flex items-center gap-3 mb-2 ${isRTL ? "flex-row-reverse" : ""}`}>
                <ListChecks className="w-7 h-7 shrink-0" style={{ color: meta.color }} />
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-light text-white">{ar ? "ماذا ستفعل؟" : "What Will You Do?"}</h2>
              </div>
              <p className="text-white/45 text-lg mt-3">
                {ar ? "مجموعة من الأنشطة والفعاليات التي تنتظرك في البرنامج" : "A range of hands-on activities and events waiting for you"}
              </p>
            </motion.div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {program.activities.map((activity: { title: string; description: string }, idx: number) => (
                <motion.div key={idx} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-30px" }} transition={{ duration: 0.5, delay: idx * 0.08, ease: EASE }}
                  className={`relative rounded-2xl p-6 sm:p-7 ${isRTL ? "text-right" : "text-left"}`}
                  style={{ background: `linear-gradient(145deg, ${meta.colorDim} 0%, transparent 100%)`, border: `1px solid ${meta.colorBorder}` }}>
                  <span className="absolute top-4 right-4 text-xs font-black tracking-widest opacity-40" style={{ color: meta.color }}>
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-4"
                    style={{ background: meta.colorMid, border: `1px solid ${meta.colorBorder}` }}>
                    <CheckCircle2 className="w-5 h-5" style={{ color: meta.color }} />
                  </div>
                  <h3 className="text-white font-bold text-lg mb-2">{activity.title}</h3>
                  <p className="text-white/50 text-sm leading-relaxed">{activity.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── AVAILABLE ACTIVITIES (Timeline) ── */}
      <section className="py-24 sm:py-32 relative overflow-hidden" style={{ background: `${meta.bg}f0` }}>
        {/* Background glow */}
        <div className="absolute top-0 w-[28rem] h-[28rem] rounded-full opacity-20 blur-3xl pointer-events-none"
          style={{ backgroundColor: meta.color, ...(isRTL ? { right: 0, transform: "translate(30%, -30%)" } : { left: 0, transform: "translate(-30%, -30%)" }) }} />

        <div className="relative z-10 max-w-5xl mx-auto px-6 sm:px-10 lg:px-20">
          {/* Header */}
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            transition={{ duration: 0.7, ease: EASE }}
            className={`mb-20 ${isRTL ? "text-right" : "text-left"}`}>
            <span className="text-sm font-semibold tracking-wider uppercase px-3 py-1 rounded-full inline-block mb-5"
              style={{ color: meta.color, background: meta.colorDim, border: `1px solid ${meta.colorBorder}` }}>
              {ar ? "الفعاليات المتاحة" : "Available Activities"}
            </span>
            <h2 className="text-4xl sm:text-5xl font-bold text-white mb-5 leading-tight">
              {ar ? "جدول الفعاليات" : "Activity Schedule"}
            </h2>
            <p className="text-white/50 text-lg max-w-2xl">
              {ar
                ? "اكتشف أحدث البرامج والأنشطة المصممة لتمكين الشباب وتطوير مهاراتهم."
                : "Discover the latest programs and activities designed to empower youth and develop their skills."}
            </p>
          </motion.div>

          {/* Empty state */}
          {dbActivities.length === 0 ? (
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ duration: 0.6, ease: EASE }}
              className="flex flex-col items-center justify-center py-24 px-4 text-center border border-dashed rounded-3xl"
              style={{ borderColor: meta.colorBorder, background: meta.colorDim }}>
              <div className="w-20 h-20 rounded-full flex items-center justify-center mb-6"
                style={{ background: meta.colorMid }}>
                <CalendarDays className="w-8 h-8" style={{ color: meta.color }} />
              </div>
              <h3 className="text-2xl font-bold text-white mb-3">
                {ar ? "لا توجد أنشطة حالياً" : "No activities yet"}
              </h3>
              <p className="text-white/40 max-w-md">
                {ar
                  ? "سنقوم بإضافة أنشطة وفعاليات جديدة قريباً. يرجى التحقق مرة أخرى لاحقاً."
                  : "New activities will be added soon. Please check back later."}
              </p>
            </motion.div>
          ) : (
            <div className="relative">
              {/* Vertical timeline line */}
              <div className="absolute top-4 bottom-10 w-0.5 opacity-25 pointer-events-none"
                style={{ backgroundColor: meta.color, ...(isRTL ? { right: "38px" } : { left: "38px" }) }} />

              <div className="space-y-10">
                {dbActivities.map((act, idx) => {
                  const actTitle = ar ? act.titleAr : act.titleEn;
                  const actTitleOther = ar ? act.titleEn : act.titleAr;
                  const actLocation = ar ? act.locationAr : act.locationEn;
                  const eventDate = new Date(act.eventDate);
                  const isPast = eventDate < new Date();
                  const day = eventDate.toLocaleDateString(ar ? "ar-SA" : "en-GB", { day: "numeric" });
                  const month = eventDate.toLocaleDateString(ar ? "ar-SA" : "en-GB", { month: "short" });
                  const time = eventDate.toLocaleTimeString(ar ? "ar-SA" : "en-GB", { hour: "2-digit", minute: "2-digit" });

                  return (
                    <motion.div key={act.id}
                      initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }} transition={{ duration: 0.5, delay: idx * 0.08, ease: EASE }}
                      className={`relative flex items-start group ${isRTL ? "flex-row-reverse" : ""}`}
                      data-testid={`activity-card-${act.id}`}>

                      {/* Date node */}
                      <div className={`shrink-0 w-20 sm:w-24 flex ${isRTL ? "justify-end" : "justify-start"} z-10`}>
                        <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full flex flex-col items-center justify-center border-2 transition-transform duration-300 group-hover:scale-110"
                          style={{ background: meta.bg, borderColor: meta.color, boxShadow: `0 0 24px ${meta.colorDim}` }}>
                          <span className="text-xl sm:text-2xl font-bold text-white leading-none">{day}</span>
                          <span className="text-xs sm:text-sm mt-0.5 font-medium" style={{ color: meta.color }}>{month}</span>
                        </div>
                      </div>

                      {/* Activity card */}
                      <div className={`flex-1 ${isRTL ? "mr-6 sm:mr-10" : "ml-6 sm:ml-10"}`}>
                        <div className="rounded-2xl p-6 sm:p-8 transition-all duration-300 hover:bg-white/10"
                          style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)" }}>
                          <div className={`flex flex-col sm:flex-row sm:items-start justify-between gap-6 ${isRTL ? "sm:flex-row-reverse" : ""}`}>

                            {/* Content */}
                            <div className={`flex-1 ${isRTL ? "text-right" : "text-left"}`}>
                              <h3 className="text-xl sm:text-2xl font-bold text-white mb-1">{actTitle}</h3>
                              {actTitleOther && (
                                <p className="text-white/35 text-sm mb-5 font-medium tracking-wide">{actTitleOther}</p>
                              )}
                              <div className={`flex flex-wrap gap-4 sm:gap-6 text-sm text-white/50 ${isRTL ? "flex-row-reverse" : ""}`}>
                                <span className={`flex items-center gap-2 ${isRTL ? "flex-row-reverse" : ""}`}>
                                  <Clock className="w-4 h-4 shrink-0" style={{ color: meta.color }} />{time}
                                </span>
                                {actLocation && (
                                  <span className={`flex items-center gap-2 ${isRTL ? "flex-row-reverse" : ""}`}>
                                    <MapPin className="w-4 h-4 shrink-0" style={{ color: meta.color }} />{actLocation}
                                  </span>
                                )}
                                {act.spotsTotal && (
                                  <span className={`flex items-center gap-2 ${isRTL ? "flex-row-reverse" : ""}`}>
                                    <Users className="w-4 h-4 shrink-0" style={{ color: meta.color }} />
                                    {ar ? `${act.spotsTotal} مقعد` : `${act.spotsTotal} spots`}
                                  </span>
                                )}
                              </div>
                            </div>

                            {/* CTA */}
                            <div className={`flex flex-col gap-3 min-w-[140px] ${isRTL ? "items-start" : "items-end"}`}>
                              <span className="text-xs font-semibold px-3 py-1.5 rounded-lg whitespace-nowrap"
                                style={isPast
                                  ? { background: "rgba(255,255,255,0.06)", color: "rgba(255,255,255,0.3)" }
                                  : { background: meta.colorDim, color: meta.color, border: `1px solid ${meta.colorBorder}` }}>
                                {isPast ? (ar ? "انتهت" : "Ended") : (ar ? "متاح للتسجيل" : "Open")}
                              </span>
                              <button
                                onClick={() => !isPast && setRegisteringActivity(act)}
                                disabled={isPast}
                                className="px-6 py-2.5 rounded-xl font-bold text-sm transition-all hover:brightness-110 hover:scale-105 disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:scale-100"
                                style={{ background: isPast ? "rgba(255,255,255,0.08)" : meta.color, color: isPast ? "white" : "#000" }}
                                data-testid={`button-register-${act.id}`}>
                                {isPast ? (ar ? "أُغلق" : "Closed") : (ar ? "سجّل الآن" : "Register")}
                              </button>
                            </div>

                          </div>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </section>

      <Footer />

      {/* Registration Modal */}
      <AnimatePresence>
        {registeringActivity && (
          <RegistrationModal
            activity={registeringActivity}
            meta={meta}
            isRTL={isRTL}
            language={language}
            onClose={() => setRegisteringActivity(null)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
