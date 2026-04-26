import React from 'react';
import { ArrowRight } from 'lucide-react';

export function Editorial() {
  return (
    <section className="min-h-screen bg-[#0a2a3a] text-white font-sans flex flex-col justify-between overflow-hidden relative selection:bg-[#D4A847] selection:text-[#0a2a3a]">
      {/* Editorial Content */}
      <div className="flex-grow flex flex-col lg:flex-row items-center justify-center p-8 md:p-16 lg:p-24 relative z-10">
        
        {/* Background Huge Number */}
        <div className="text-[15rem] sm:text-[20rem] md:text-[30rem] lg:text-[40rem] leading-none font-serif text-[#D4A847] opacity-[0.03] absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 select-none whitespace-nowrap pointer-events-none tracking-tighter mix-blend-screen">
          ١٢٠٠+
        </div>

        {/* Content */}
        <div className="w-full flex justify-center items-center relative">
          <div className="relative z-10 text-center max-w-3xl flex flex-col items-center">
             <div className="flex items-center gap-4 mb-10 opacity-80">
               <div className="h-[1px] w-12 bg-[#D4A847]"></div>
               <h2 className="text-xs uppercase tracking-[0.4em] text-[#D4A847] font-semibold">Join The Movement</h2>
               <div className="h-[1px] w-12 bg-[#D4A847]"></div>
             </div>
             
             <h1 className="text-6xl md:text-8xl font-serif leading-tight mb-6 tracking-wide" dir="rtl">
               كن جزءًا من نهج
             </h1>
             <h2 className="text-3xl md:text-5xl font-sans font-light text-white/90 mb-8 tracking-wide" dir="ltr">
               Become Part of Nahj
             </h2>
             
             <p className="text-lg md:text-xl text-white/60 font-light leading-relaxed mb-12 max-w-2xl mx-auto">
               Step into a prestigious network of ambitious Saudi youth. Shape the future, access exclusive opportunities, and leave a lasting mark on the global stage.
             </p>
             
             <button className="group relative inline-flex items-center justify-center px-10 py-5 bg-[#D4A847] text-[#0a2a3a] text-sm font-semibold tracking-[0.2em] uppercase transition-all hover:bg-white overflow-hidden rounded-sm">
                <span className="relative z-10 flex items-center gap-4">
                  Apply Now
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </span>
             </button>
          </div>
        </div>
      </div>

      {/* Bottom Benefits - Horizontal Callouts */}
      <div className="border-t border-white/10 relative z-20 bg-[#0a2a3a]/80 backdrop-blur-sm">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 divide-y md:divide-y-0 lg:divide-x divide-white/10">
          
          {[
            { num: '01', title: 'Exclusive Network', desc: 'Connect with elite Saudi youth leaders and key decision makers.' },
            { num: '02', title: 'Early Access', desc: 'Priority enrollment in all Nahj programs, events, and initiatives.' },
            { num: '03', title: 'Global Representation', desc: 'Represent Saudi youth in both local and international forums.' },
            { num: '04', title: 'Recognition', desc: 'Earn certifications and prestigious awards for your community impact.' }
          ].map((benefit, i) => (
            <div key={i} className="p-8 md:p-10 lg:p-12 group hover:bg-white/[0.02] transition-colors duration-500 cursor-default flex flex-col justify-between min-h-[240px]">
              <div className="text-[#D4A847] text-xs font-mono tracking-widest mb-8 pb-8 border-b border-white/10 flex justify-between items-end opacity-70 group-hover:opacity-100 transition-opacity">
                <span>BENEFIT</span>
                <span className="text-3xl font-serif leading-none">{benefit.num}</span>
              </div>
              <div>
                <h3 className="text-xl font-medium mb-4 text-white/90">{benefit.title}</h3>
                <p className="text-white/50 text-sm leading-relaxed font-light">{benefit.desc}</p>
              </div>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
}
