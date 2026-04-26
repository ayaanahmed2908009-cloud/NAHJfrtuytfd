import React, { useState } from "react";
import { 
  Calendar, 
  Clock, 
  MapPin, 
  Users, 
  ChevronDown, 
  ChevronUp, 
  ArrowRight
} from "lucide-react";

interface Activity {
  id: string;
  title: string;
  date: string;
  time: string;
  location: string;
  spots: number;
  description: string;
}

const activities: Activity[] = [
  {
    id: "act-1",
    title: "Youth Leadership Workshop",
    date: "Oct 15, 2023",
    time: "4:00 PM - 7:00 PM",
    location: "Riyadh Innovation Hub",
    spots: 25,
    description: "An interactive workshop designed to build foundational leadership skills among youth, focusing on communication, teamwork, and problem-solving through practical exercises."
  },
  {
    id: "act-2",
    title: "Tech Career Panel",
    date: "Oct 22, 2023",
    time: "5:30 PM - 8:30 PM",
    location: "Virtual (Zoom)",
    spots: 100,
    description: "Join industry experts from top tech companies as they share their career journeys, insights on emerging trends, and advice for aspiring technologists in Saudi Arabia."
  },
  {
    id: "act-3",
    title: "Community Design Sprint",
    date: "Nov 05, 2023",
    time: "9:00 AM - 5:00 PM",
    location: "Jeddah Creative Center",
    spots: 40,
    description: "A full-day immersive design sprint where participants collaborate to prototype innovative solutions for local community challenges using design thinking methodologies."
  },
  {
    id: "act-4",
    title: "Financial Literacy Seminar",
    date: "Nov 12, 2023",
    time: "6:00 PM - 8:00 PM",
    location: "Dammam Chamber of Commerce",
    spots: 60,
    description: "Learn essential financial management skills, including budgeting, saving strategies, and basic investment principles tailored for young professionals and students."
  }
];

export function Accordion() {
  const [expandedId, setExpandedId] = useState<string | null>("act-1");

  const toggleAccordion = (id: string) => {
    setExpandedId(prev => (prev === id ? null : id));
  };

  return (
    <section className="min-h-screen w-full bg-[#0a2a3a] text-white py-24 px-4 sm:px-6 lg:px-8 font-sans selection:bg-[#4B8BFF]/30">
      <div className="max-w-4xl mx-auto">
        <div className="mb-12">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-white mb-4">
            Available Activities
          </h2>
          <p className="text-[#8ba3b8] text-lg max-w-2xl">
            Join our upcoming programs and workshops designed to empower and connect Saudi youth.
          </p>
        </div>

        <div className="flex flex-col space-y-2">
          {activities.map((activity) => {
            const isExpanded = expandedId === activity.id;
            
            return (
              <div 
                key={activity.id}
                className={`
                  overflow-hidden rounded-lg transition-all duration-300 ease-in-out border
                  ${isExpanded 
                    ? "bg-[#0f3449] border-[#4B8BFF]/30 shadow-lg shadow-[#4B8BFF]/5" 
                    : "bg-[#0a2a3a] border-white/10 hover:border-white/20 hover:bg-[#0c2e40]"}
                `}
              >
                {/* Header Row */}
                <button
                  onClick={() => toggleAccordion(activity.id)}
                  className={`
                    w-full flex items-center justify-between p-4 sm:p-5 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4B8BFF]
                    ${isExpanded ? "border-l-4 border-l-[#4B8BFF]" : "border-l-4 border-l-transparent"}
                  `}
                >
                  <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-6 flex-grow">
                    <div className="flex items-center gap-3">
                      <div className={`
                        flex items-center justify-center p-2 rounded-md transition-colors
                        ${isExpanded ? "bg-[#4B8BFF]/20 text-[#4B8BFF]" : "bg-white/5 text-[#8ba3b8]"}
                      `}>
                        <Calendar className="w-5 h-5" />
                      </div>
                      <span className={`text-sm font-medium tracking-wide whitespace-nowrap ${isExpanded ? "text-[#4B8BFF]" : "text-[#8ba3b8]"}`}>
                        {activity.date}
                      </span>
                    </div>
                    
                    <h3 className={`text-lg sm:text-xl font-semibold transition-colors ${isExpanded ? "text-white" : "text-gray-200"}`}>
                      {activity.title}
                    </h3>
                  </div>
                  
                  <div className="flex items-center gap-4 ml-4">
                    <div className={`
                      hidden sm:flex items-center justify-center w-8 h-8 rounded-full transition-colors
                      ${isExpanded ? "bg-white/10 text-white" : "bg-transparent text-[#8ba3b8]"}
                    `}>
                      {isExpanded ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                    </div>
                  </div>
                </button>

                {/* Expanded Content */}
                <div 
                  className={`
                    transition-all duration-300 ease-in-out border-l-4 border-l-[#4B8BFF]
                    ${isExpanded ? "max-h-[500px] opacity-100" : "max-h-0 opacity-0"}
                  `}
                >
                  <div className="p-5 sm:p-6 pt-0 sm:pt-2 border-t border-white/5 ml-4 sm:ml-5">
                    <p className="text-[#a0b8cc] text-base leading-relaxed mb-6">
                      {activity.description}
                    </p>
                    
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 w-full sm:w-auto">
                        <div className="flex items-center gap-2 text-[#8ba3b8]">
                          <Clock className="w-4 h-4 text-[#4B8BFF]" />
                          <span className="text-sm">{activity.time}</span>
                        </div>
                        <div className="flex items-center gap-2 text-[#8ba3b8]">
                          <MapPin className="w-4 h-4 text-[#4B8BFF]" />
                          <span className="text-sm">{activity.location}</span>
                        </div>
                        <div className="flex items-center gap-2 text-[#8ba3b8]">
                          <Users className="w-4 h-4 text-[#4B8BFF]" />
                          <span className="text-sm">{activity.spots} Spots Left</span>
                        </div>
                      </div>
                      
                      <button className="
                        group flex items-center justify-center gap-2 
                        bg-[#4B8BFF] hover:bg-[#3A76E5] text-white 
                        px-6 py-2.5 rounded-md font-medium transition-all
                        focus:outline-none focus:ring-2 focus:ring-[#4B8BFF] focus:ring-offset-2 focus:ring-offset-[#0f3449]
                        w-full sm:w-auto
                      ">
                        Register Now
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Accordion;
