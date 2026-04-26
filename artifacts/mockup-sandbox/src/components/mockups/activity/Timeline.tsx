import React from 'react';
import { Button } from '@/components/ui/button';
import { Calendar, MapPin, Clock, Users } from 'lucide-react';

const activities = [
  {
    id: 1,
    titleAr: 'ورشة عمل: بناء المهارات القيادية',
    titleEn: 'Workshop: Building Leadership Skills',
    dateAr: '15 أكتوبر',
    dateEn: '15 Oct',
    time: '04:00 PM - 06:00 PM',
    locationAr: 'الرياض، مركز الملك سلمان للشباب',
    locationEn: 'Riyadh, King Salman Youth Center',
    spots: 25,
    spotsTotal: 50,
  },
  {
    id: 2,
    titleAr: 'لقاء حواري: مستقبل ريادة الأعمال',
    titleEn: 'Panel: Future of Entrepreneurship',
    dateAr: '22 أكتوبر',
    dateEn: '22 Oct',
    time: '07:00 PM - 09:00 PM',
    locationAr: 'جدة، واجهة جدة البحرية',
    locationEn: 'Jeddah, Jeddah Waterfront',
    spots: 10,
    spotsTotal: 100,
  },
  {
    id: 3,
    titleAr: 'دورة تدريبية: التفكير التصميمي',
    titleEn: 'Training: Design Thinking',
    dateAr: '05 نوفمبر',
    dateEn: '05 Nov',
    time: '05:00 PM - 08:00 PM',
    locationAr: 'عن بُعد (Online)',
    locationEn: 'Online',
    spots: 0,
    spotsTotal: 30,
  },
];

export function Timeline() {
  const accentColor = '#4B8BFF';

  return (
    <section 
      dir="rtl" 
      className="min-h-screen py-24 px-6 md:px-12 font-sans relative overflow-hidden"
      style={{ backgroundColor: '#0a2a3a' }}
    >
      {/* Background Glow */}
      <div 
        className="absolute top-0 right-0 w-96 h-96 rounded-full opacity-20 blur-3xl pointer-events-none"
        style={{ backgroundColor: accentColor, transform: 'translate(30%, -30%)' }}
      />

      <div className="max-w-5xl mx-auto relative z-10">
        
        {/* Header */}
        <div className="mb-20 text-right">
          <p 
            className="text-sm font-semibold tracking-wider uppercase mb-3 inline-block px-3 py-1 rounded-full bg-opacity-10 border border-opacity-20"
            style={{ color: accentColor, backgroundColor: `${accentColor}15`, borderColor: accentColor }}
          >
            الأنشطة المتاحة
          </p>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 leading-tight">
            جدول الفعاليات
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl">
            اكتشف أحدث البرامج والأنشطة المصممة لتمكين الشباب وتطوير مهاراتهم. بادر بالتسجيل الآن لضمان مقعدك.
          </p>
        </div>

        {/* Timeline */}
        {activities.length > 0 ? (
          <div className="relative">
            {/* Main Vertical Line */}
            <div 
              className="absolute top-4 bottom-10 w-0.5 right-[40px] md:right-[60px] opacity-30"
              style={{ backgroundColor: accentColor }}
            />

            <div className="space-y-12">
              {activities.map((activity, index) => {
                const [day, month] = activity.dateAr.split(' ');
                const isFull = activity.spots === 0;

                return (
                  <div key={activity.id} className="relative flex items-start group">
                    
                    {/* Timeline Node (Date Badge) */}
                    <div className="flex-shrink-0 w-[80px] md:w-[120px] flex justify-center z-10">
                      <div 
                        className="w-16 h-16 md:w-20 md:h-20 rounded-full flex flex-col items-center justify-center border-2 shadow-lg transition-transform duration-300 group-hover:scale-110"
                        style={{ 
                          backgroundColor: '#0a2a3a', 
                          borderColor: accentColor,
                          boxShadow: `0 0 20px ${accentColor}20` 
                        }}
                      >
                        <span className="text-xl md:text-2xl font-bold text-white leading-none">{day}</span>
                        <span className="text-xs md:text-sm mt-1" style={{ color: accentColor }}>{month}</span>
                      </div>
                    </div>

                    {/* Connector Line (Horizontal) */}
                    <div 
                      className="hidden md:block absolute top-10 right-[100px] w-8 h-px opacity-30 transition-opacity group-hover:opacity-100"
                      style={{ backgroundColor: accentColor }}
                    />

                    {/* Activity Card */}
                    <div className="flex-1 mr-6 md:mr-10">
                      <div className="bg-white/5 border border-white/10 rounded-2xl p-6 md:p-8 backdrop-blur-sm transition-all duration-300 hover:bg-white/10 hover:border-white/20">
                        
                        <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
                          
                          {/* Content */}
                          <div className="flex-1">
                            <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-[#4B8BFF] transition-colors">
                              {activity.titleAr}
                            </h3>
                            <p className="text-gray-400 text-sm mb-6 font-medium tracking-wide">
                              {activity.titleEn}
                            </p>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-300">
                              <div className="flex items-center gap-3">
                                <Clock size={18} style={{ color: accentColor }} />
                                <span>{activity.time}</span>
                              </div>
                              <div className="flex items-center gap-3">
                                <MapPin size={18} style={{ color: accentColor }} />
                                <span>{activity.locationAr}</span>
                              </div>
                              <div className="flex items-center gap-3">
                                <Users size={18} style={{ color: accentColor }} />
                                <span>المقاعد: {activity.spots} / {activity.spotsTotal}</span>
                              </div>
                            </div>
                          </div>

                          {/* Action */}
                          <div className="flex flex-col items-start md:items-end justify-between min-w-[140px]">
                            {isFull ? (
                              <div className="px-4 py-2 rounded-lg bg-red-500/10 text-red-400 border border-red-500/20 text-sm font-semibold whitespace-nowrap">
                                ممتلئ
                              </div>
                            ) : (
                              <div className="px-4 py-2 rounded-lg bg-green-500/10 text-green-400 border border-green-500/20 text-sm font-semibold whitespace-nowrap">
                                متاح للتسجيل
                              </div>
                            )}

                            <Button 
                              className="mt-6 w-full md:w-auto text-white shadow-lg shadow-blue-500/25 transition-all hover:shadow-blue-500/40"
                              style={{ 
                                backgroundColor: isFull ? 'rgba(255,255,255,0.1)' : accentColor,
                                opacity: isFull ? 0.5 : 1,
                                cursor: isFull ? 'not-allowed' : 'pointer'
                              }}
                              disabled={isFull}
                            >
                              {isFull ? 'مغلق' : 'سجل الآن'}
                            </Button>
                          </div>

                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ) : (
          /* Empty State */
          <div className="flex flex-col items-center justify-center py-24 px-4 text-center border border-dashed border-white/20 rounded-3xl bg-white/5">
            <div 
              className="w-20 h-20 rounded-full flex items-center justify-center mb-6 opacity-50"
              style={{ backgroundColor: `${accentColor}20` }}
            >
              <Calendar size={32} style={{ color: accentColor }} />
            </div>
            <h3 className="text-2xl font-bold text-white mb-3">لا توجد أنشطة حالياً</h3>
            <p className="text-gray-400 max-w-md mx-auto">
              سنقوم بإضافة أنشطة وفعاليات جديدة قريباً. يرجى التحقق مرة أخرى لاحقاً.
            </p>
          </div>
        )}

      </div>
    </section>
  );
}
