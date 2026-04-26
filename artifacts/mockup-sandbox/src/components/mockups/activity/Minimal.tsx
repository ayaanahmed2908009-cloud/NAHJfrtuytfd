import React from "react";
import { ArrowRight } from "lucide-react";

export function Minimal() {
  const activities = [
    {
      id: 1,
      date: "OCT 12",
      title: "Strategic Thinking Workshop",
      location: "Riyadh, HQ",
      spots: "5 SPOTS LEFT",
    },
    {
      id: 2,
      date: "OCT 28",
      title: "Public Speaking Masterclass",
      location: "Jeddah",
      spots: "WAITLIST",
    },
    {
      id: 3,
      date: "NOV 05",
      title: "Community Leadership Panel",
      location: "Online",
      spots: "OPEN",
    },
    {
      id: 4,
      date: "NOV 18",
      title: "Youth Policy Hackathon",
      location: "Dammam",
      spots: "12 SPOTS LEFT",
    },
  ];

  return (
    <section className="min-h-screen w-full bg-[#0a2a3a] text-slate-200 py-24 px-6 md:px-12 flex flex-col font-sans selection:bg-[#4B8BFF] selection:text-white">
      <div className="max-w-7xl mx-auto w-full flex-1 flex flex-col">
        {/* Header */}
        <div className="mb-16 md:mb-24">
          <h2 className="text-4xl md:text-7xl font-bold tracking-tighter uppercase text-white">
            Upcoming
          </h2>
          <p className="text-[#4B8BFF] mt-4 text-sm md:text-base font-medium tracking-widest uppercase">
            Available Activities
          </p>
        </div>

        {/* List */}
        <div className="flex-1 w-full border-t border-slate-700/50">
          {/* Table Header (visible on lg only) */}
          <div className="hidden lg:grid grid-cols-12 gap-4 py-4 text-xs font-semibold tracking-widest text-slate-500 uppercase border-b border-slate-700/50">
            <div className="col-span-2">Date</div>
            <div className="col-span-4">Title</div>
            <div className="col-span-3">Location</div>
            <div className="col-span-2">Status</div>
            <div className="col-span-1 text-right">Action</div>
          </div>

          {/* Rows */}
          {activities.map((activity) => (
            <div
              key={activity.id}
              className="group grid grid-cols-1 lg:grid-cols-12 gap-y-2 lg:gap-4 py-6 md:py-8 border-b border-slate-700/50 hover:bg-slate-800/30 transition-colors duration-300 items-start lg:items-center px-2 lg:px-0 -mx-2 lg:mx-0 cursor-pointer"
            >
              <div className="lg:col-span-2 text-sm font-mono text-[#4B8BFF]">
                {activity.date}
              </div>
              <div className="lg:col-span-4 text-xl md:text-2xl font-light text-white group-hover:text-[#4B8BFF] transition-colors duration-300">
                {activity.title}
              </div>
              <div className="lg:col-span-3 text-sm text-slate-400">
                {activity.location}
              </div>
              <div className="lg:col-span-2 text-xs tracking-wider text-slate-500 uppercase">
                {activity.spots}
              </div>
              <div className="lg:col-span-1 flex justify-end lg:justify-end items-center mt-4 lg:mt-0">
                <span className="flex items-center text-sm font-medium text-white group-hover:text-[#4B8BFF] transition-colors duration-300 uppercase tracking-widest">
                  Register <ArrowRight className="ml-2 w-4 h-4 transition-transform duration-300 group-hover:translate-x-2" />
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Minimal;
