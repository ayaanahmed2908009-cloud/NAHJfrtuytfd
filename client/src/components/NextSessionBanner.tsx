import { useQuery } from "@tanstack/react-query";
import { useLocation } from "wouter";
import { CalendarDays, Clock, MapPin, Mic, ArrowLeft, ArrowRight } from "lucide-react";
import { useLanguage } from "@/lib/language-context";
import { PROGRAM_STYLES, formatSessionDate, formatSessionTime, pick } from "@/lib/sessions";
import type { PublicSession } from "@shared/schema";

// Promotes the next upcoming session on the home page. Renders nothing when
// there is no upcoming session.
export function NextSessionBanner() {
  const { language, isRTL } = useLanguage();
  const ar = language === "ar";
  const [, navigate] = useLocation();
  const { data: sessions = [] } = useQuery<PublicSession[]>({ queryKey: ["/api/sessions"] });

  const next = sessions.find((s) => !s.isPast);
  if (!next) return null;

  const program = PROGRAM_STYLES[next.programId];
  const speaker = pick(language, next.speakerNameAr, next.speakerNameEn);
  const speakerTitle = pick(language, next.speakerTitleAr, next.speakerTitleEn);
  const location = pick(language, next.locationAr, next.locationEn);
  const Arrow = isRTL ? ArrowLeft : ArrowRight;

  return (
    <section className="bg-[#0a2a3a] px-6 py-14 border-t border-white/10" data-testid="next-session-banner" dir={isRTL ? "rtl" : "ltr"}>
      <div className="max-w-6xl mx-auto grid md:grid-cols-[1fr_auto] gap-8 items-center">
        <div className={isRTL ? "text-right" : "text-left"}>
          <p className="text-xs font-bold tracking-widest uppercase text-[#D4A847] mb-3">
            {ar ? "الجلسة القادمة" : "Next Session"}
            {program && <span className="text-white/40"> · {ar ? program.ar : program.en}</span>}
          </p>
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-3 leading-snug">{pick(language, next.titleAr, next.titleEn)}</h2>
          {speaker && (
            <p className="text-white/75 flex items-start gap-2 mb-4">
              <Mic className="w-4 h-4 text-[#D4A847] mt-1 shrink-0" />
              <span><strong className="text-white">{speaker}</strong>{speakerTitle && <> — {speakerTitle}</>}</span>
            </p>
          )}
          <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-white/60">
            <span className="flex items-center gap-2"><CalendarDays className="w-4 h-4 text-[#D4A847]" />{formatSessionDate(next, language)}</span>
            <span className="flex items-center gap-2"><Clock className="w-4 h-4 text-[#D4A847]" />{formatSessionTime(next, language)}</span>
            {location && <span className="flex items-center gap-2"><MapPin className="w-4 h-4 text-[#D4A847]" />{location}</span>}
          </div>
        </div>
        <button onClick={() => navigate("/sessions")}
          className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl font-bold bg-[#D4A847] text-[#0a2a3a] hover:brightness-105 transition whitespace-nowrap"
          data-testid="button-next-session-register">
          {ar ? "سجّل الآن" : "Register Now"}
          <Arrow className="w-4 h-4" />
        </button>
      </div>
    </section>
  );
}
