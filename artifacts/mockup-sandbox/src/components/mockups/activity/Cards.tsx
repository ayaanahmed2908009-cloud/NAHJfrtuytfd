import React from "react";
import { MapPin, Clock, Users, ArrowRight } from "lucide-react";

interface Activity {
  id: string;
  titleEn: string;
  titleAr: string;
  descriptionEn: string;
  descriptionAr: string;
  date: {
    day: string;
    monthEn: string;
    monthAr: string;
  };
  time: string;
  locationEn: string;
  locationAr: string;
  spots: number;
}

const ACTIVITIES: Activity[] = [
  {
    id: "1",
    titleEn: "Youth Leadership Bootcamp",
    titleAr: "معسكر القيادة الشبابية",
    descriptionEn: "An intensive 3-day bootcamp designed to build essential leadership and communication skills for emerging young leaders.",
    descriptionAr: "معسكر مكثف لمدة 3 أيام مصمم لبناء مهارات القيادة والتواصل الأساسية للقادة الشباب الناشئين.",
    date: {
      day: "15",
      monthEn: "Oct",
      monthAr: "أكتوبر",
    },
    time: "4:00 PM - 8:00 PM",
    locationEn: "Riyadh Front",
    locationAr: "واجهة الرياض",
    spots: 45,
  },
  {
    id: "2",
    titleEn: "Tech Innovation Hackathon",
    titleAr: "هاكاثون الابتكار التقني",
    descriptionEn: "Join 100+ developers and designers to solve real-world challenges using emerging technologies and AI.",
    descriptionAr: "انضم إلى أكثر من 100 مطور ومصمم لحل تحديات العالم الحقيقي باستخدام التقنيات الناشئة والذكاء الاصطناعي.",
    date: {
      day: "28",
      monthEn: "Oct",
      monthAr: "أكتوبر",
    },
    time: "9:00 AM - 9:00 PM",
    locationEn: "KAFD Conference Center",
    locationAr: "مركز مؤتمرات كافد",
    spots: 120,
  },
  {
    id: "3",
    titleEn: "Career Pathways Workshop",
    titleAr: "ورشة عمل المسارات المهنية",
    descriptionEn: "Interactive sessions with industry experts to help you navigate your career choices and build a strong professional network.",
    descriptionAr: "جلسات تفاعلية مع خبراء الصناعة لمساعدتك في توجيه خياراتك المهنية وبناء شبكة مهنية قوية.",
    date: {
      day: "05",
      monthEn: "Nov",
      monthAr: "نوفمبر",
    },
    time: "5:00 PM - 7:30 PM",
    locationEn: "Nahj Headquarters",
    locationAr: "مقر نهج",
    spots: 30,
  }
];

export function Cards() {
  const isRtl = true; // Set to true to preview Arabic layout

  return (
    <div 
      className="min-h-screen w-full flex flex-col font-sans"
      style={{ backgroundColor: "#0a2a3a" }}
      dir={isRtl ? "rtl" : "ltr"}
    >
      <div className="max-w-6xl mx-auto w-full px-6 py-20 flex flex-col gap-12">
        
        {/* Section Header */}
        <div className="flex flex-col gap-3">
          <span 
            className="text-sm font-bold tracking-widest uppercase"
            style={{ color: "#4B8BFF" }}
          >
            {isRtl ? "البرامج القادمة" : "Upcoming Programs"}
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-white tracking-tight">
            {isRtl ? "الأنشطة المتاحة" : "Available Activities"}
          </h2>
          <p className="text-white/60 text-lg max-w-2xl mt-2 leading-relaxed">
            {isRtl 
              ? "اكتشف الفعاليات وورش العمل والمعسكرات القادمة المصممة لتمكين وتطوير مهاراتك. سجل الآن لتأمين مقعدك." 
              : "Discover upcoming events, workshops, and bootcamps designed to empower and develop your skills. Register now to secure your spot."}
          </p>
        </div>

        {/* Activities List */}
        <div className="flex flex-col gap-6 mt-8">
          {ACTIVITIES.length > 0 ? (
            ACTIVITIES.map((activity) => (
              <div 
                key={activity.id}
                className="group relative overflow-hidden rounded-3xl border border-white/10 transition-all duration-300 hover:border-white/20 hover:shadow-2xl"
                style={{ 
                  background: "linear-gradient(145deg, rgba(255,255,255,0.03) 0%, rgba(255,255,255,0.01) 100%)",
                  backdropFilter: "blur(20px)"
                }}
              >
                {/* Subtle hover glow effect */}
                <div 
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                  style={{
                    background: "radial-gradient(800px circle at var(--mouse-x, 50%) var(--mouse-y, 50%), rgba(75, 139, 255, 0.06), transparent 40%)"
                  }}
                />

                <div className="flex flex-col md:flex-row items-stretch p-6 md:p-8 gap-8">
                  
                  {/* Date Block (Left) */}
                  <div className="flex-shrink-0 flex md:flex-col items-center justify-center gap-2 md:gap-0 md:w-32 py-4 md:py-0 rounded-2xl md:rounded-none bg-white/5 md:bg-transparent md:border-r md:border-white/10" style={isRtl ? { borderLeftWidth: '1px', borderRightWidth: '0' } : {}}>
                    <div 
                      className="text-5xl md:text-7xl font-bold tracking-tighter"
                      style={{ color: "#4B8BFF" }}
                    >
                      {activity.date.day}
                    </div>
                    <div className="text-white/60 text-lg md:text-xl font-medium uppercase tracking-wider md:mt-1">
                      {isRtl ? activity.date.monthAr : activity.date.monthEn}
                    </div>
                  </div>

                  {/* Content (Center-Right) */}
                  <div className="flex-grow flex flex-col justify-center gap-4">
                    <div>
                      <h3 className="text-2xl md:text-3xl font-bold text-white mb-3">
                        {isRtl ? activity.titleAr : activity.titleEn}
                      </h3>
                      <p className="text-white/70 text-base md:text-lg leading-relaxed line-clamp-2">
                        {isRtl ? activity.descriptionAr : activity.descriptionEn}
                      </p>
                    </div>

                    {/* Meta Tags */}
                    <div className="flex flex-wrap items-center gap-3 mt-2">
                      <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-white/80 text-sm font-medium">
                        <Clock className="w-4 h-4 text-[#4B8BFF]" />
                        <span>{activity.time}</span>
                      </div>
                      <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-white/80 text-sm font-medium">
                        <MapPin className="w-4 h-4 text-[#4B8BFF]" />
                        <span>{isRtl ? activity.locationAr : activity.locationEn}</span>
                      </div>
                      <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-white/80 text-sm font-medium">
                        <Users className="w-4 h-4 text-[#4B8BFF]" />
                        <span>
                          {activity.spots} {isRtl ? "مقعد" : "Spots"}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* CTA (Far Right) */}
                  <div className="flex-shrink-0 flex items-center justify-start md:justify-center pt-4 md:pt-0 mt-4 md:mt-0 md:pl-8" style={isRtl ? { paddingRight: '2rem', paddingLeft: 0 } : {}}>
                    <button 
                      className="group/btn flex items-center justify-center gap-2 w-full md:w-auto px-8 py-4 rounded-xl font-bold text-white text-lg transition-all hover:-translate-y-1"
                      style={{ 
                        backgroundColor: "#4B8BFF",
                        boxShadow: "0 10px 30px -10px rgba(75, 139, 255, 0.4)"
                      }}
                    >
                      <span>{isRtl ? "سجل الآن" : "Register"}</span>
                      <ArrowRight className={`w-5 h-5 transition-transform group-hover/btn:translate-x-1 ${isRtl ? "rotate-180 group-hover/btn:-translate-x-1" : ""}`} />
                    </button>
                  </div>

                </div>
              </div>
            ))
          ) : (
            /* Empty State */
            <div className="flex flex-col items-center justify-center py-24 px-6 text-center rounded-3xl border border-white/10 border-dashed bg-white/5">
              <div 
                className="w-16 h-16 rounded-full flex items-center justify-center mb-6"
                style={{ backgroundColor: "rgba(75, 139, 255, 0.1)" }}
              >
                <Clock className="w-8 h-8" style={{ color: "#4B8BFF" }} />
              </div>
              <h3 className="text-2xl font-bold text-white mb-2">
                {isRtl ? "لا توجد أنشطة قادمة" : "No Upcoming Activities"}
              </h3>
              <p className="text-white/60 text-lg max-w-md">
                {isRtl 
                  ? "نقوم حالياً بالتحضير لمجموعة جديدة من الأنشطة. يرجى التحقق مرة أخرى قريباً." 
                  : "We are currently preparing a new batch of activities. Please check back soon."}
              </p>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
