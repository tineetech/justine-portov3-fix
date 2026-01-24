import React from "react";
import {
  Briefcase,
  Layers,
  Users,
  Award
} from "lucide-react";

const stats = [
  {
    title: "Projects",
    value: 18,
    icon: <Briefcase />,
    color: "bg-indigo-500/10 text-indigo-400",
  },
  {
    title: "Skills",
    value: 12,
    icon: <Layers />,
    color: "bg-emerald-500/10 text-emerald-400",
  },
  {
    title: "Clients",
    value: 7,
    icon: <Users />,
    color: "bg-orange-500/10 text-orange-400",
  },
  {
    title: "Experience",
    value: "3+ Years",
    icon: <Award />,
    color: "bg-pink-500/10 text-pink-400",
  },
];

const projects = [
  { name: "PeduliKita", stack: "React, Laravel", status: "Active" },
  { name: "Smart Attendance", stack: "PHP, MySQL", status: "Completed" },
  { name: "AI Sign Language", stack: "Python, CNN", status: "Research" },
];

const skills = [
  "React",
  "Tailwind",
  "Laravel",
  "Node.js",
  "MySQL",
  "Python",
  "REST API",
];

const clients = [
  "Startup Local",
  "Sekolah IT",
  "Komunitas Sosial",
  "Personal Brand",
];

const Dashboard = () => {
  return (
    <div className="!space-y-8 !pr-3">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-semibold text-white gap-1 flex items-center">
          Dashboard <span className="text-white/50 !font-normal">- Panel Admin Justine</span>
        </h1>
        <p className="text-white/40 mt-1">
          Overview aktivitas dan data portfolio kamu
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
        {stats.map((item, i) => (
          <div
            key={i}
            className="rounded-xl bg-white/5 border border-white/10 !p-4 flex items-center gap-4"
          >
            <div className={`!p-3 rounded-lg ${item.color}`}>
              {item.icon}
            </div>
            <div>
              <p className="text-white/50 text-sm">{item.title}</p>
              <p className="text-xl font-semibold text-white">
                {item.value}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Projects */}
        <div className="xl:col-span-2 rounded-xl bg-white/5 border border-white/10 !p-5">
          <h2 className="text-lg font-semibold text-white !mb-4">
            Recent Projects
          </h2>

          <div className="!space-y-3">
            {projects.map((p, i) => (
              <div
                key={i}
                className="flex justify-between items-center !p-3 rounded-lg bg-black/20 hover:bg-black/30 transition"
              >
                <div>
                  <p className="text-white font-medium">{p.name}</p>
                  <p className="text-white/40 text-sm">{p.stack}</p>
                </div>
                <span className="text-xs px-3 py-1 rounded-full bg-indigo-500/20 text-indigo-300">
                  {p.status}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Skills */}
        <div className="rounded-xl bg-white/5 border border-white/10 !p-5">
          <h2 className="text-lg font-semibold text-white !mb-4">
            Skills Overview
          </h2>

          <div className="flex flex-wrap gap-2">
            {skills.map((skill, i) => (
              <span
                key={i}
                className="!px-3 !py-1 rounded-full bg-emerald-500/10 text-emerald-300 text-sm"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Clients */}
      <div className="rounded-xl bg-white/5 border border-white/10 !p-5">
        <h2 className="text-lg font-semibold text-white !mb-4">
          Clients & Partners
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {clients.map((client, i) => (
            <div
              key={i}
              className="!p-4 rounded-lg bg-black/20 text-center text-white/80 hover:bg-black/30 transition"
            >
              {client}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
