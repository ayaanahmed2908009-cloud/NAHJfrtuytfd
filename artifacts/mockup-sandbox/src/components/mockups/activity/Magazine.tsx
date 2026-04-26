import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, MapPin, Clock, Users } from 'lucide-react';

const activities = [
  {
    id: 1,
    titleAr: 'ورشة عمل القيادة الاستراتيجية',
    titleEn: 'Strategic Leadership Workshop',
    day: '15',
    monthAr: 'أكتوبر',
    monthEn: 'Oct',
    timeAr: '04:00 م - 08:00 م',
    timeEn: '04:00 PM - 08:00 PM',
    locationAr: 'مقر مؤسسة نهج، الرياض',
    locationEn: 'Nahj HQ, Riyadh',
    spots: 25,
  },
  {
    id: 2,
    titleAr: 'لقاء رواد الأعمال الشباب',
    titleEn: 'Young Entrepreneurs Meetup',
    day: '22',
    monthAr: 'أكتوبر',
    monthEn: 'Oct',
    timeAr: '06:00 م - 09:00 م',
    timeEn: '06:00 PM - 09:00 PM',
    locationAr: 'مساحة العمل المشتركة، جدة',
    locationEn: 'Co-working Space, Jeddah',
    spots: 40,
  },
  {
    id: 3,
    titleAr: 'برنامج الابتكار الاجتماعي',
    titleEn: 'Social Innovation Program',
    day: '05',
    monthAr: 'نوفمبر',
    monthEn: 'Nov',
    timeAr: '05:00 م - 07:00 م',
    timeEn: '05:00 PM - 07:00 PM',
    locationAr: 'عن بعد (Zoom)',
    locationEn: 'Online (Zoom)',
    spots: 100,
  }
];

export function Magazine() {
  const [lang, setLang] = useState<'ar' | 'en'>('ar');
  const isAr = lang === 'ar';
  
  // Custom colors based on constraints
  const bgColor = '#0a2a3a';
  const accentColor = '#4B8BFF';

  return (
    <section 
      dir={isAr ? 'rtl' : 'ltr'} 
      className="min-h-[100vh] w-full flex flex-col py-24 px-6 md:px-12 lg:px-24"
      style={{ backgroundColor: bgColor, color: '#f8fafc' }}
    >
      <style dangerouslySetInnerHTML={{__html: `
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,500;0,600;0,700;1,400&family=Amiri:ital,wght@0,400;0,700;1,400&display=swap');
        .mag-title-en { font-family: 'Playfair Display', serif; }
        .mag-title-ar { font-family: 'Amiri', serif; }
        .accent-hover { transition: all 0.3s ease; }
        .accent-hover:hover { color: ${accentColor}; }
        .btn-underline {
          position: relative;
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          padding-bottom: 0.25rem;
          overflow: hidden;
        }
        .btn-underline::after {
          content: '';
          position: absolute;
          bottom: 0;
          left: 0;
          width: 100%;
          height: 1px;
          background-color: ${accentColor};
          transform: translateX(${isAr ? '101%' : '-101%'});
          transition: transform 0.3s ease;
        }
        .btn-underline:hover::after {
          transform: translateX(0);
        }
      `}} />

      <div className="max-w-6xl mx-auto w-full">
        {/* Language Toggle (Mockup Utility) */}
        <div className="flex justify-end mb-8">
          <button 
            onClick={() => setLang(isAr ? 'en' : 'ar')}
            className="text-xs tracking-widest uppercase opacity-60 hover:opacity-100 transition-opacity"
            style={{ color: accentColor }}
          >
            {isAr ? 'Switch to English' : 'التبديل للعربية'}
          </button>
        </div>

        {/* Section Header */}
        <div className="mb-20">
          <p 
            className="text-sm font-bold uppercase tracking-[0.2em] mb-4"
            style={{ color: accentColor }}
          >
            {isAr ? 'الأنشطة القادمة' : 'Upcoming Events'}
          </p>
          <h2 className={\`text-5xl md:text-6xl font-bold \${isAr ? 'mag-title-ar' : 'mag-title-en'}\`}>
            {isAr ? 'شارك في صنع الأثر' : 'Be Part of the Impact'}
          </h2>
        </div>

        {/* Activities List */}
        {activities.length > 0 ? (
          <div className="flex flex-col gap-12">
            {activities.map((activity) => (
              <div 
                key={activity.id}
                className="group relative flex flex-col md:flex-row gap-8 md:gap-16 items-start md:items-center p-6 md:p-8 hover:bg-white/5 transition-colors duration-500 rounded-lg"
              >
                {/* Accent Bar */}
                <div 
                  className="absolute top-0 bottom-0 w-1.5 rounded-full"
                  style={{ 
                    backgroundColor: accentColor,
                    [isAr ? 'right' : 'left']: 0
                  }}
                />

                {/* Date Treatment */}
                <div className="flex flex-col items-center justify-center shrink-0 w-24">
                  <span className="text-7xl md:text-8xl font-light text-white/20 mag-title-en leading-none tracking-tighter group-hover:text-white/40 transition-colors duration-500">
                    {activity.day}
                  </span>
                  <span className="text-sm font-semibold tracking-widest uppercase mt-2" style={{ color: accentColor }}>
                    {isAr ? activity.monthAr : activity.monthEn}
                  </span>
                </div>

                {/* Content */}
                <div className="flex-1 flex flex-col gap-4">
                  <h3 className={\`text-3xl md:text-4xl \${isAr ? 'mag-title-ar' : 'mag-title-en'}\`}>
                    {isAr ? activity.titleAr : activity.titleEn}
                  </h3>
                  
                  <div className="flex flex-wrap gap-x-8 gap-y-3 text-sm text-slate-300 font-medium tracking-wide uppercase">
                    <div className="flex items-center gap-2">
                      <Clock size={16} style={{ color: accentColor }} />
                      <span>{isAr ? activity.timeAr : activity.timeEn}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin size={16} style={{ color: accentColor }} />
                      <span>{isAr ? activity.locationAr : activity.locationEn}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Users size={16} style={{ color: accentColor }} />
                      <span>{isAr ? \`\${activity.spots} مقعد متاح\` : \`\${activity.spots} spots available\`}</span>
                    </div>
                  </div>
                </div>

                {/* Action */}
                <div className="mt-4 md:mt-0 shrink-0">
                  <button 
                    className="btn-underline text-lg font-semibold"
                    style={{ color: '#ffffff' }}
                  >
                    <span>{isAr ? 'سجل الآن' : 'Register Now'}</span>
                    {isAr ? <ArrowLeft size={20} /> : <ArrowRight size={20} />}
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="py-32 flex flex-col items-center justify-center text-center border border-white/10 rounded-2xl">
            <div className="w-16 h-16 rounded-full flex items-center justify-center mb-6" style={{ backgroundColor: \`\${accentColor}20\` }}>
              <Clock size={32} style={{ color: accentColor }} />
            </div>
            <h3 className={\`text-2xl mb-2 \${isAr ? 'mag-title-ar' : 'mag-title-en'}\`}>
              {isAr ? 'لا توجد أنشطة قادمة' : 'No Upcoming Activities'}
            </h3>
            <p className="text-slate-400 max-w-md">
              {isAr 
                ? 'نعمل على تنظيم أنشطة جديدة قريباً. يرجى العودة لاحقاً للاطلاع على أحدث البرامج والفعاليات.' 
                : 'We are organizing new activities soon. Please check back later for the latest programs and events.'}
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
