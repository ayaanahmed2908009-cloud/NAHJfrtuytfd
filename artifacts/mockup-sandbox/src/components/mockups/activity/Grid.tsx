import React from "react";
import { Calendar, MapPin, Clock, Users } from "lucide-react";

export function Grid() {
  const activities = [
    {
      id: 1,
      title: "Youth Leadership Retreat",
      date: "15",
      month: "AUG",
      time: "9:00 AM - 5:00 PM",
      location: "Riyadh Hub",
      spots: "12 spots left",
    },
    {
      id: 2,
      title: "Community Innovation Workshop",
      date: "22",
      month: "AUG",
      time: "4:00 PM - 8:00 PM",
      location: "Jeddah Center",
      spots: "5 spots left",
    },
    {
      id: 3,
      title: "Future Skills Bootcamp",
      date: "05",
      month: "SEP",
      time: "10:00 AM - 3:00 PM",
      location: "Dammam Tech Park",
      spots: "Waitlist",
    },
    {
      id: 4,
      title: "Social Impact Hackathon",
      date: "18",
      month: "SEP",
      time: "48 Hours",
      location: "Virtual",
      spots: "Open",
    },
  ];

  return (
    <section className="min-h-screen w-full bg-[#0a2a3a] py-20 px-6 sm:px-12 font-sans text-white flex flex-col items-center">
      <div className="max-w-5xl w-full">
        <div className="mb-12">
          <h2 className="text-4xl font-bold mb-4">Available Activities</h2>
          <p className="text-blue-100/70 text-lg max-w-2xl">
            Join our upcoming programs and connect with fellow youth leaders across the Kingdom.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {activities.map((activity) => (
            <div
              key={activity.id}
              className="bg-[#0f3549] rounded-2xl border border-white/10 overflow-hidden flex flex-col transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl hover:shadow-[#4B8BFF]/10 group"
            >
              {/* Top half: Stylized calendar header */}
              <div className="bg-[#15435c] h-48 flex flex-col items-center justify-center relative overflow-hidden group-hover:bg-[#184d69] transition-colors">
                <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white to-transparent"></div>
                <span className="text-[#4B8BFF] text-xl font-bold tracking-widest uppercase mb-1 z-10">
                  {activity.month}
                </span>
                <span className="text-white text-6xl font-black leading-none z-10">
                  {activity.date}
                </span>
                <div className="absolute bottom-4 right-4 opacity-20">
                  <Calendar size={64} />
                </div>
              </div>

              {/* Bottom half: Details */}
              <div className="p-6 flex-1 flex flex-col">
                <h3 className="text-2xl font-bold text-white mb-6">
                  {activity.title}
                </h3>

                <div className="space-y-3 mb-8 flex-1">
                  <div className="flex items-center text-blue-100/70">
                    <MapPin size={18} className="mr-3 text-[#4B8BFF]" />
                    <span className="text-sm">{activity.location}</span>
                  </div>
                  <div className="flex items-center text-blue-100/70">
                    <Clock size={18} className="mr-3 text-[#4B8BFF]" />
                    <span className="text-sm">{activity.time}</span>
                  </div>
                  <div className="flex items-center text-blue-100/70">
                    <Users size={18} className="mr-3 text-[#4B8BFF]" />
                    <span className="text-sm">{activity.spots}</span>
                  </div>
                </div>

                {/* Footer: Register button */}
                <button className="w-full bg-[#4B8BFF] hover:bg-[#3a75e5] text-white font-bold py-4 rounded-xl transition-colors mt-auto">
                  Register Now
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Grid;
