import React from 'react';
import { ArrowRight, Users, Sparkles, Globe, Award } from 'lucide-react';

const benefits = [
  {
    icon: Users,
    title: "Exclusive Network",
    description: "Connect with Saudi's most ambitious youth and established leaders."
  },
  {
    icon: Sparkles,
    title: "Early Program Access",
    description: "Get priority registration for all Nahj workshops and initiatives."
  },
  {
    icon: Globe,
    title: "Local & Global Representation",
    description: "Represent Nahj in national and international forums."
  },
  {
    icon: Award,
    title: "Certifications & Recognition",
    description: "Earn accredited certificates for your participation and impact."
  }
];

export function BoldSplit() {
  return (
    <section className="min-h-screen w-full bg-[#0a2a3a] text-white flex flex-col lg:flex-row overflow-hidden font-sans">
      {/* Left Side: 60% */}
      <div className="w-full lg:w-[60%] relative flex flex-col justify-center p-8 md:p-16 lg:p-24 overflow-hidden">
        {/* Decorative Background Typography */}
        <div 
          className="absolute inset-0 flex items-center justify-center opacity-[0.03] select-none pointer-events-none"
          aria-hidden="true"
        >
          <span className="text-[30vw] lg:text-[20vw] font-black leading-none whitespace-nowrap text-white">
            نهج
          </span>
        </div>
        
        {/* Content */}
        <div className="relative z-10 max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 mb-6 rounded-full bg-[#D4A847]/10 border border-[#D4A847]/20 text-[#D4A847] text-sm font-medium tracking-wide">
            <span className="w-2 h-2 rounded-full bg-[#D4A847] animate-pulse" />
            MEMBERSHIP 2024
          </div>
          
          <h2 className="text-5xl md:text-7xl font-bold mb-6 leading-tight tracking-tight">
            <span className="block text-white mb-2">كن جزءًا من نهج</span>
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-[#D4A847] to-[#F3D78E]">
              Become Part of Nahj
            </span>
          </h2>
          
          <p className="text-lg md:text-xl text-slate-300 mb-10 leading-relaxed max-w-xl">
            Join a community of forward-thinking Saudi youth. Unlock exclusive opportunities, develop your skills, and make a lasting impact on society.
          </p>
          
          <button className="group relative inline-flex items-center justify-center gap-3 px-8 py-4 bg-[#D4A847] text-[#0a2a3a] font-bold text-lg rounded-full overflow-hidden transition-transform hover:scale-105 active:scale-95">
            <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out" />
            <span className="relative">Apply for Membership</span>
            <ArrowRight className="relative w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>

      {/* Right Side: 40% */}
      <div className="w-full lg:w-[40%] bg-[#082230] relative flex items-center border-t lg:border-t-0 lg:border-l border-white/5 shadow-2xl">
        
        {/* Ambient Glow */}
        <div className="absolute top-1/4 -left-1/2 w-[200%] h-[50%] bg-[#D4A847]/5 blur-[120px] rounded-full pointer-events-none" />

        <div className="w-full max-w-md mx-auto p-8 lg:p-12 relative z-10">
          <div className="flex flex-col gap-6">
            {benefits.map((benefit, index) => (
              <div 
                key={index}
                className="group relative p-[1px] rounded-2xl overflow-hidden bg-gradient-to-b from-white/10 to-transparent hover:from-[#D4A847]/50 hover:to-transparent transition-colors duration-500"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-[#D4A847]/0 via-[#D4A847]/20 to-[#D4A847]/0 opacity-0 group-hover:opacity-100 group-hover:translate-x-full duration-1000 transition-all ease-in-out" />
                
                <div className="relative h-full bg-[#0a2a3a]/80 backdrop-blur-xl p-6 rounded-[15px] flex items-start gap-4 border border-white/5 group-hover:border-[#D4A847]/20 transition-colors">
                  <div className="flex-shrink-0 w-12 h-12 rounded-full bg-[#D4A847]/10 flex items-center justify-center text-[#D4A847] group-hover:scale-110 group-hover:bg-[#D4A847] group-hover:text-[#0a2a3a] transition-all duration-300">
                    <benefit.icon className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white mb-1 group-hover:text-[#D4A847] transition-colors">
                      {benefit.title}
                    </h3>
                    <p className="text-sm text-slate-400 leading-relaxed">
                      {benefit.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
