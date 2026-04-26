import React from 'react';

export function Centered() {
  return (
    <section className="min-h-[100dvh] w-full flex items-center justify-center bg-[#0a2a3a] text-white p-6 py-20 font-sans" dir="rtl">
      <div className="max-w-7xl mx-auto flex flex-col items-center text-center space-y-20">
        
        {/* Header Section */}
        <div className="space-y-8 max-w-4xl">
          <h2 className="text-5xl md:text-7xl font-bold tracking-tight text-[#D4A847]">
            كن جزءًا من نهج
            <span className="block text-3xl md:text-5xl text-white mt-6 font-light tracking-wide opacity-90">Become Part of Nahj</span>
          </h2>
          <p className="text-xl md:text-2xl text-gray-300 leading-relaxed max-w-3xl mx-auto font-light opacity-80">
            انضم إلى شبكة من القادة الشباب وصنّاع التغيير. معاً نبني مستقبلاً مشرقاً من خلال التمكين، التمثيل، والفرص الحصرية.
            <span className="block mt-4 text-lg text-gray-400">
              Join a network of young leaders and changemakers. Together we build a brighter future through empowerment, representation, and exclusive opportunities.
            </span>
          </p>
          
          <div className="pt-8 flex justify-center">
            <button className="bg-[#D4A847] hover:bg-[#c29635] text-[#0a2a3a] font-bold text-xl py-5 px-12 rounded-full transition-all duration-300 transform hover:scale-105 shadow-xl flex flex-col items-center group">
              <span>سجّل كعضو الآن</span>
              <span className="text-sm opacity-80 mt-1 font-medium tracking-wide">Register as a Member</span>
            </button>
          </div>
        </div>

        {/* Benefits Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 w-full pt-8">
          {[
            {
              titleAr: "شبكة حصرية",
              titleEn: "Exclusive Network",
              icon: (
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" /></svg>
              )
            },
            {
              titleAr: "وصول مبكر للبرامج",
              titleEn: "Early Program Access",
              icon: (
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
              )
            },
            {
              titleAr: "تمثيل محلي وعالمي",
              titleEn: "Local & Global Representation",
              icon: (
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
              )
            },
            {
              titleAr: "شهادات وتقدير",
              titleEn: "Certifications & Recognition",
              icon: (
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" /></svg>
              )
            }
          ].map((benefit, i) => (
            <div key={i} className="bg-[#0b3348] border border-[#13435e] rounded-3xl p-10 flex flex-col items-center text-center transition-all duration-300 hover:border-[#D4A847] hover:bg-[#0e3d55] group shadow-lg hover:shadow-2xl">
              <div className="w-20 h-20 rounded-full bg-[#0a2a3a] text-[#D4A847] flex items-center justify-center mb-8 group-hover:scale-110 transition-transform duration-300 shadow-inner">
                {benefit.icon}
              </div>
              <h3 className="text-2xl font-bold text-white mb-3">{benefit.titleAr}</h3>
              <p className="text-base text-gray-400 font-light tracking-wide">{benefit.titleEn}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
