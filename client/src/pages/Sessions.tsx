import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  CalendarDays, Clock, MapPin, Users, X, Loader2, CalendarCheck, Mic, Images, PlayCircle,
  ChevronLeft, ChevronRight,
} from "lucide-react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { useLanguage } from "@/lib/language-context";
import { PROGRAM_STYLES, formatSessionDate, formatSessionTime, pick, youtubeId } from "@/lib/sessions";
import type { PublicSession, SessionMediaItem } from "@shared/schema";

const SPRING = { type: "spring" as const, stiffness: 85, damping: 18, mass: 0.9 };

export default function Sessions() {
  const { isRTL, language } = useLanguage();
  const ar = language === "ar";
  const reduce = useReducedMotion();
  const [registering, setRegistering] = useState<PublicSession | null>(null);

  const { data: sessions = [], isLoading } = useQuery<PublicSession[]>({ queryKey: ["/api/sessions"] });

  useEffect(() => { window.scrollTo(0, 0); }, []);

  const upcoming = sessions.filter((s) => !s.isPast);
  const past = sessions.filter((s) => s.isPast).reverse();

  return (
    <div className="min-h-screen bg-white" dir={isRTL ? "rtl" : "ltr"} data-testid="sessions-page">
      <Header />

      <main>
        {/* Hero */}
        <section className="relative pt-48 pb-16 overflow-hidden bg-[#0a2a3a]">
          <div className="absolute inset-0"
            style={{ background: "radial-gradient(ellipse 80% 60% at 50% 0%, rgba(212,168,71,0.18) 0%, transparent 70%)" }} />
          <div className="relative max-w-5xl mx-auto px-6 text-center">
            <motion.p initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
              transition={reduce ? { duration: 0.01 } : SPRING}
              className="text-sm font-semibold text-[#D4A847] mb-5 uppercase tracking-widest">
              {ar ? "لقاءات وحوارات" : "Talks & Conversations"}
            </motion.p>
            <motion.h1 initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }}
              transition={reduce ? { duration: 0.01 } : { ...SPRING, delay: 0.08 }}
              className="text-5xl md:text-6xl font-bold text-white mb-5 leading-tight">
              {ar ? "جلسات نهج" : "Nahj Sessions"}
            </motion.h1>
            <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
              transition={reduce ? { duration: 0.01 } : { ...SPRING, delay: 0.16 }}
              className="text-lg text-white/65 max-w-2xl mx-auto">
              {ar
                ? "سجّل في جلساتنا القادمة مع قادة ومتخصصين، واستعرض صور ولحظات الجلسات السابقة."
                : "Register for upcoming sessions with leaders and specialists, and browse photos and highlights from past sessions."}
            </motion.p>
          </div>
        </section>

        {/* Upcoming */}
        <section className="py-20 px-6" id="upcoming">
          <div className="max-w-5xl mx-auto">
            <SectionTitle kicker={ar ? "التسجيل" : "Registration"} title={ar ? "الجلسات القادمة" : "Upcoming Sessions"} isRTL={isRTL} />
            {isLoading ? (
              <div className="h-64 rounded-2xl bg-gray-100 animate-pulse" />
            ) : upcoming.length === 0 ? (
              <EmptyState icon={<CalendarDays className="w-12 h-12" />}
                text={ar ? "لا توجد جلسات قادمة حالياً. تابعنا لمعرفة الجلسة القادمة." : "No upcoming sessions right now. Check back soon."} />
            ) : (
              <div className="grid gap-8">
                {upcoming.map((s) => (
                  <UpcomingCard key={s.id} session={s} language={language} isRTL={isRTL} onRegister={() => setRegistering(s)} />
                ))}
              </div>
            )}
          </div>
        </section>

        {/* Past + gallery */}
        <section className="py-20 px-6 bg-gray-50 border-t border-black/5" id="gallery">
          <div className="max-w-6xl mx-auto">
            <SectionTitle kicker={ar ? "معرض الصور" : "Media Gallery"} title={ar ? "من جلساتنا السابقة" : "From Our Past Sessions"} isRTL={isRTL} />
            {isLoading ? (
              <div className="h-64 rounded-2xl bg-gray-100 animate-pulse" />
            ) : past.length === 0 ? (
              <EmptyState icon={<Images className="w-12 h-12" />}
                text={ar ? "ستظهر هنا صور ولحظات الجلسات بعد انعقادها." : "Photos and highlights will appear here after each session."} />
            ) : (
              <div className="space-y-16">
                {past.map((s) => <PastSession key={s.id} session={s} language={language} isRTL={isRTL} />)}
              </div>
            )}
          </div>
        </section>
      </main>

      <AnimatePresence>
        {registering && (
          <RegisterModal session={registering} language={language} isRTL={isRTL} onClose={() => setRegistering(null)} />
        )}
      </AnimatePresence>

      <Footer />
    </div>
  );
}

function SectionTitle({ kicker, title, isRTL }: { kicker: string; title: string; isRTL: boolean }) {
  return (
    <div className={`mb-10 ${isRTL ? "text-right" : "text-left"}`}>
      <p className="text-xs font-bold tracking-widest uppercase text-[#D4A847] mb-2">{kicker}</p>
      <h2 className="text-3xl md:text-4xl font-bold text-[#0a2a3a]">{title}</h2>
    </div>
  );
}

function EmptyState({ icon, text }: { icon: React.ReactNode; text: string }) {
  return (
    <div className="text-center py-16 text-black/40 border border-dashed border-black/10 rounded-2xl">
      <div className="mx-auto mb-4 w-fit opacity-30">{icon}</div>
      <p className="text-lg">{text}</p>
    </div>
  );
}

function ProgramBadge({ programId, language }: { programId: string; language: string }) {
  const p = PROGRAM_STYLES[programId];
  if (!p) return null;
  return (
    <span className="inline-block text-xs font-bold px-3 py-1 rounded-full text-black" style={{ background: p.color }}>
      {language === "ar" ? `برنامج ${p.ar}` : `${p.en} Program`}
    </span>
  );
}

function UpcomingCard({ session: s, language, isRTL, onRegister }: {
  session: PublicSession; language: string; isRTL: boolean; onRegister: () => void;
}) {
  const ar = language === "ar";
  const full = s.spotsLeft !== null && s.spotsLeft <= 0;
  const open = s.registrationOpen && !full;
  const speaker = pick(language, s.speakerNameAr, s.speakerNameEn);
  const speakerTitle = pick(language, s.speakerTitleAr, s.speakerTitleEn);
  const description = pick(language, s.descriptionAr, s.descriptionEn);
  const location = pick(language, s.locationAr, s.locationEn);

  return (
    <article className="rounded-3xl overflow-hidden border border-black/10 shadow-sm bg-white" data-testid={`session-card-${s.id}`}>
      <div className="grid md:grid-cols-[1fr_300px]">
        <div className={`p-8 md:p-10 ${isRTL ? "text-right" : "text-left"}`}>
          <ProgramBadge programId={s.programId} language={language} />
          <h3 className="text-2xl md:text-3xl font-bold text-[#0a2a3a] mt-4 mb-4 leading-snug">
            {pick(language, s.titleAr, s.titleEn)}
          </h3>
          {speaker && (
            <div className="flex items-start gap-3 mb-5">
              <div className="w-10 h-10 rounded-full bg-[#D4A847]/15 flex items-center justify-center shrink-0">
                <Mic className="w-5 h-5 text-[#D4A847]" />
              </div>
              <div>
                <p className="text-xs text-black/40 font-semibold">{ar ? "ضيف الجلسة" : "Guest Speaker"}</p>
                <p className="font-bold text-black text-lg">{speaker}</p>
                {speakerTitle && <p className="text-black/55 text-sm">{speakerTitle}</p>}
              </div>
            </div>
          )}
          {description && <p className="text-black/60 leading-relaxed">{description}</p>}
        </div>

        <div className="bg-[#0a2a3a] text-white p-8 flex flex-col justify-between gap-6">
          <ul className="space-y-4 text-sm">
            <Detail icon={<CalendarDays className="w-4 h-4" />} text={formatSessionDate(s, language)} />
            <Detail icon={<Clock className="w-4 h-4" />} text={formatSessionTime(s, language)} />
            {location && <Detail icon={<MapPin className="w-4 h-4" />} text={location} />}
            {s.spotsLeft !== null && (
              <Detail icon={<Users className="w-4 h-4" />}
                text={full ? (ar ? "اكتمل العدد" : "Fully booked") : (ar ? `${s.spotsLeft} مقعد متبقٍ` : `${s.spotsLeft} spots left`)} />
            )}
          </ul>
          <button onClick={onRegister} disabled={!open}
            className="w-full py-3.5 rounded-xl font-bold bg-[#D4A847] text-[#0a2a3a] hover:brightness-105 transition disabled:bg-white/15 disabled:text-white/50 disabled:cursor-not-allowed"
            data-testid={`button-register-session-${s.id}`}>
            {open ? (ar ? "سجّل الآن" : "Register Now") : full ? (ar ? "اكتمل العدد" : "Fully Booked") : (ar ? "التسجيل مغلق" : "Registration Closed")}
          </button>
        </div>
      </div>
    </article>
  );
}

function Detail({ icon, text }: { icon: React.ReactNode; text: string }) {
  return (
    <li className="flex items-center gap-3">
      <span className="text-[#D4A847] shrink-0">{icon}</span>
      <span className="text-white/85">{text}</span>
    </li>
  );
}

function RegisterModal({ session: s, language, isRTL, onClose }: {
  session: PublicSession; language: string; isRTL: boolean; onClose: () => void;
}) {
  const ar = language === "ar";
  const queryClient = useQueryClient();
  const [form, setForm] = useState({ fullName: "", email: "", phone: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [serverError, setServerError] = useState<string | null>(null);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  const mutation = useMutation({
    mutationFn: async () => {
      const res = await fetch(`/api/sessions/${s.id}/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const body = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(body.error || "error");
      return body;
    },
    onSuccess: () => {
      setDone(true);
      queryClient.invalidateQueries({ queryKey: ["/api/sessions"] });
    },
    onError: (err: Error) => {
      const messages: Record<string, [string, string]> = {
        duplicate: ["هذا البريد مسجّل مسبقاً في هذه الجلسة.", "This email is already registered for this session."],
        full: ["عذراً، اكتمل العدد.", "Sorry, this session is fully booked."],
        closed: ["التسجيل مغلق لهذه الجلسة.", "Registration for this session is closed."],
        invalid: ["تحقق من البيانات المدخلة.", "Please check your details."],
      };
      const m = messages[err.message] ?? ["حدث خطأ، حاول مرة أخرى.", "Something went wrong. Please try again."];
      setServerError(ar ? m[0] : m[1]);
    },
  });

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs: Record<string, string> = {};
    if (form.fullName.trim().length < 2) errs.fullName = ar ? "الاسم مطلوب" : "Name is required";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) errs.email = ar ? "بريد إلكتروني صحيح مطلوب" : "Valid email required";
    if (form.phone.replace(/\D/g, "").length < 7) errs.phone = ar ? "رقم جوال صحيح مطلوب" : "Valid phone number required";
    setErrors(errs);
    setServerError(null);
    if (Object.keys(errs).length === 0) mutation.mutate();
  };

  const field = "w-full rounded-xl px-4 py-3 text-sm text-black bg-gray-50 border border-black/10 focus:outline-none focus:ring-2 focus:ring-[#D4A847]/40 focus:border-[#D4A847]";

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/70"
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <motion.div initial={{ opacity: 0, y: 20, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 20, scale: 0.97 }} transition={{ duration: 0.25 }}
        role="dialog" aria-modal="true"
        className="w-full max-w-md bg-white rounded-2xl shadow-2xl overflow-hidden max-h-[90vh] overflow-y-auto"
        dir={isRTL ? "rtl" : "ltr"}>
        <div className="bg-[#0a2a3a] text-white px-7 py-5 flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-[#D4A847] mb-1">
              {ar ? "التسجيل في الجلسة" : "Session Registration"}
            </p>
            <h3 className="font-bold text-lg leading-snug">{pick(language, s.titleAr, s.titleEn)}</h3>
            <p className="text-white/55 text-xs mt-2">
              {formatSessionDate(s, language)} · {formatSessionTime(s, language)}
            </p>
          </div>
          <button onClick={onClose} className="text-white/50 hover:text-white shrink-0" aria-label={ar ? "إغلاق" : "Close"}>
            <X className="w-5 h-5" />
          </button>
        </div>

        {done ? (
          <div className="px-7 py-10 text-center">
            <div className="w-16 h-16 rounded-full bg-[#D4A847]/15 flex items-center justify-center mx-auto mb-4">
              <CalendarCheck className="w-8 h-8 text-[#D4A847]" />
            </div>
            <h4 className="font-bold text-xl text-[#0a2a3a] mb-2">{ar ? "تم تسجيلك بنجاح!" : "You're registered!"}</h4>
            <p className="text-black/55 text-sm mb-6">
              {ar ? "نراك في الجلسة. سنتواصل معك بالتفاصيل قبل موعدها." : "See you there. We'll contact you with details before the session."}
            </p>
            <button onClick={onClose} className="px-8 py-3 rounded-xl font-bold text-sm bg-[#D4A847] text-[#0a2a3a]">
              {ar ? "إغلاق" : "Close"}
            </button>
          </div>
        ) : (
          <form onSubmit={submit} className="px-7 py-6 space-y-4" noValidate>
            <Field label={ar ? "الاسم الكامل *" : "Full Name *"} error={errors.fullName}>
              <input className={field} value={form.fullName} autoComplete="name"
                onChange={(e) => setForm((f) => ({ ...f, fullName: e.target.value }))}
                data-testid="input-session-name" />
            </Field>
            <Field label={ar ? "البريد الإلكتروني *" : "Email *"} error={errors.email}>
              <input className={field} type="email" dir="ltr" value={form.email} autoComplete="email"
                placeholder="example@email.com"
                onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                data-testid="input-session-email" />
            </Field>
            <Field label={ar ? "رقم الجوال *" : "Phone *"} error={errors.phone}>
              <input className={field} type="tel" dir="ltr" value={form.phone} autoComplete="tel"
                placeholder="05XXXXXXXX"
                onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))}
                data-testid="input-session-phone" />
            </Field>
            {serverError && <p className="text-red-600 text-sm">{serverError}</p>}
            <button type="submit" disabled={mutation.isPending}
              className="w-full py-3.5 rounded-xl font-bold text-sm bg-[#D4A847] text-[#0a2a3a] flex items-center justify-center gap-2 disabled:opacity-60"
              data-testid="button-confirm-session-register">
              {mutation.isPending ? <><Loader2 className="w-4 h-4 animate-spin" />{ar ? "جارٍ التسجيل..." : "Registering..."}</> : (ar ? "تأكيد التسجيل" : "Confirm Registration")}
            </button>
          </form>
        )}
      </motion.div>
    </motion.div>
  );
}

function Field({ label, error, children }: { label: string; error?: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="block text-xs font-semibold text-black/60 mb-1.5">{label}</span>
      {children}
      {error && <span className="block text-red-600 text-xs mt-1">{error}</span>}
    </label>
  );
}

function PastSession({ session: s, language, isRTL }: { session: PublicSession; language: string; isRTL: boolean }) {
  const ar = language === "ar";
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const { data: media = [], isLoading } = useQuery<SessionMediaItem[]>({
    queryKey: [`/api/sessions/${s.id}/media`],
    enabled: s.mediaCount > 0,
  });
  const speaker = pick(language, s.speakerNameAr, s.speakerNameEn);

  return (
    <div data-testid={`past-session-${s.id}`}>
      <div className={`mb-6 ${isRTL ? "text-right" : "text-left"}`}>
        <ProgramBadge programId={s.programId} language={language} />
        <h3 className="text-2xl font-bold text-[#0a2a3a] mt-3">{pick(language, s.titleAr, s.titleEn)}</h3>
        <p className="text-black/50 text-sm mt-1">
          {speaker && <>{speaker} · </>}{formatSessionDate(s, language)}
        </p>
      </div>

      {s.mediaCount === 0 ? (
        <p className="text-black/40 text-sm border border-dashed border-black/10 rounded-xl py-8 text-center">
          {ar ? "الصور قادمة قريباً." : "Photos coming soon."}
        </p>
      ) : isLoading ? (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {Array.from({ length: Math.min(s.mediaCount, 8) }).map((_, i) => (
            <div key={i} className="aspect-[4/3] rounded-xl bg-gray-200 animate-pulse" />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {media.map((m, i) => (
            <button key={m.id}
              onClick={() => (m.kind === "video" && !youtubeId(m.url) ? window.open(m.url, "_blank", "noopener") : setOpenIndex(i))}
              className={`group relative overflow-hidden rounded-xl bg-gray-200 ${i === 0 ? "col-span-2 row-span-2" : ""}`}
              data-testid={`media-${m.id}`}>
              <MediaThumb item={m} language={language} />
            </button>
          ))}
        </div>
      )}

      <AnimatePresence>
        {openIndex !== null && media[openIndex] && (
          <Lightbox items={media} index={openIndex} setIndex={setOpenIndex} language={language} isRTL={isRTL} />
        )}
      </AnimatePresence>
    </div>
  );
}

function MediaThumb({ item, language }: { item: SessionMediaItem; language: string }) {
  const caption = pick(language, item.captionAr, item.captionEn);
  const yt = item.kind === "video" ? youtubeId(item.url) : null;
  return (
    <div className="w-full h-full aspect-[4/3]">
      {item.kind === "video" ? (
        yt ? (
          <img src={`https://i.ytimg.com/vi/${yt}/hqdefault.jpg`} alt={caption || ""} loading="lazy"
            className="w-full h-full object-cover" />
        ) : (
          <div className="w-full h-full bg-[#0a2a3a]" />
        )
      ) : (
        <img src={item.url} alt={caption || ""} loading="lazy" decoding="async"
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
      )}
      {item.kind === "video" && (
        <PlayCircle className="absolute inset-0 m-auto w-14 h-14 text-white drop-shadow-lg" />
      )}
    </div>
  );
}

function Lightbox({ items, index, setIndex, language, isRTL }: {
  items: SessionMediaItem[]; index: number; setIndex: (i: number | null) => void; language: string; isRTL: boolean;
}) {
  const item = items[index];
  const caption = pick(language, item.captionAr, item.captionEn);
  const prev = () => setIndex((index - 1 + items.length) % items.length);
  const next = () => setIndex((index + 1) % items.length);
  const yt = item.kind === "video" ? youtubeId(item.url) : null;

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIndex(null);
      if (e.key === "ArrowLeft") (isRTL ? next : prev)();
      if (e.key === "ArrowRight") (isRTL ? prev : next)();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      className="fixed inset-0 z-[60] bg-black/90 flex items-center justify-center p-4"
      onClick={(e) => { if (e.target === e.currentTarget) setIndex(null); }} dir="ltr">
      <button onClick={() => setIndex(null)} className="absolute top-5 right-5 text-white/70 hover:text-white" aria-label="Close">
        <X className="w-8 h-8" />
      </button>
      {items.length > 1 && (
        <>
          <button onClick={prev} className="absolute left-3 md:left-6 text-white/70 hover:text-white p-2" aria-label="Previous">
            <ChevronLeft className="w-10 h-10" />
          </button>
          <button onClick={next} className="absolute right-3 md:right-6 text-white/70 hover:text-white p-2" aria-label="Next">
            <ChevronRight className="w-10 h-10" />
          </button>
        </>
      )}
      <figure className="max-w-5xl w-full flex flex-col items-center">
        {item.kind === "video" ? (
          yt ? (
            <iframe className="w-full aspect-video rounded-lg" src={`https://www.youtube-nocookie.com/embed/${yt}`}
              title={caption || "Video"} allow="autoplay; encrypted-media; picture-in-picture" allowFullScreen />
          ) : (
            <video className="max-h-[80vh] rounded-lg" src={item.url} controls />
          )
        ) : (
          <img src={item.url} alt={caption || ""} className="max-h-[80vh] max-w-full object-contain rounded-lg" />
        )}
        {caption && (
          <figcaption className="text-white/80 text-sm mt-4 text-center" dir={language === "ar" ? "rtl" : "ltr"}>{caption}</figcaption>
        )}
        <p className="text-white/40 text-xs mt-2">{index + 1} / {items.length}</p>
      </figure>
    </motion.div>
  );
}
