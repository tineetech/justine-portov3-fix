import React, { useEffect, useState } from "react";
import { Briefcase, Layers, Users, Award } from "lucide-react";

const API_URL = import.meta.env.VITE_BACKEND_URL + "/api";

const Dashboard = () => {
  const [projects, setProjects] = useState([]);
  const [skills, setSkills] = useState([]);
  const [experiences, setExperiences] = useState([]);

  const [stats, setStats] = useState({
    projects: 0,
    skills: 0,
    clients: 0,
    experience: "0 Years",
  });

  useEffect(() => {
    fetchDashboard();
  }, []);

  const fetchDashboard = async () => {
    try {
      const [projectRes, skillRes, expRes] = await Promise.all([
        fetch(`${API_URL}/projects`),
        fetch(`${API_URL}/skils`),
        fetch(`${API_URL}/experiences`),
      ]);

      const projectData = await projectRes.json();
      const skillData = await skillRes.json();
      const expData = await expRes.json();

      setProjects(projectData.data || projectData);
      setSkills(skillData.data || skillData);
      setExperiences(expData.data || expData);
      console.log(expData)

      setStats({
        projects: projectData.data.length || 0,
        skills: skillData.data.length || 0,
        clients: 20, // kalau nanti ada endpoint clients tinggal fetch
        experience: expData.data.length + "+ Years",
      });
    } catch (error) {
      console.error("Dashboard fetch error:", error);
    }
  };

  const statsData = [
    {
      title: "Projects",
      value: stats.projects,
      icon: <Briefcase />,
      color: "bg-indigo-500/10 text-indigo-400",
    },
    {
      title: "Skills",
      value: stats.skills,
      icon: <Layers />,
      color: "bg-emerald-500/10 text-emerald-400",
    },
    {
      title: "Clients",
      value: stats.clients,
      icon: <Users />,
      color: "bg-orange-500/10 text-orange-400",
    },
    {
      title: "Experience",
      value: stats.experience,
      icon: <Award />,
      color: "bg-pink-500/10 text-pink-400",
    },
  ];

  const calculateDuration = (start, end) => {
    const startDate = new Date(start);

    let endDate;

    if (!end || end === "0000-00-00") {
      endDate = new Date(); // masih bekerja
    } else {
      endDate = new Date(end);
    }

    const diffTime = endDate - startDate;

    const totalMonths = Math.floor(diffTime / (1000 * 60 * 60 * 24 * 30));
    const years = Math.floor(totalMonths / 12);
    const months = totalMonths % 12;

    if (years > 0) {
      return `${years} yr ${months} mo`;
    }

    return `${months} mo`;
  };

  return (
    <div className="!space-y-8 !pr-3">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-semibold text-white flex items-center gap-1">
          Dashboard
          <span className="text-white/50 !font-normal">
            - Panel Admin Justine
          </span>
        </h1>
        <p className="text-white/40 mt-1">
          Overview aktivitas dan data portfolio kamu
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
        {statsData.map((item, i) => (
          <div
            key={i}
            className="rounded-xl bg-white/5 border border-white/10 !p-4 flex items-center gap-4"
          >
            <div className={`!p-3 rounded-lg ${item.color}`}>
              {item.icon}
            </div>
            <div>
              <p className="text-white/50 text-sm">{item.title}</p>
              <p className="text-xl font-semibold text-white">{item.value}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Main */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Projects */}
        <div className="xl:col-span-2 rounded-xl bg-white/5 border border-white/10 !p-5">
          <h2 className="text-lg font-semibold text-white !mb-4">
            Recent Projects
          </h2>

          <div className="!space-y-3">
            {projects.slice(0, 5).map((p, i) => (
              <div
                key={i}
                className="flex justify-between items-center !p-3 rounded-lg bg-black/20 hover:bg-black/30 transition"
              >
                <div>
                  <p className="text-white font-medium">{p.title}</p>
                  <p className="text-white/40 text-sm">{p.likes} - likes</p>
                </div>

                <span className="text-xs !px-3 !py-1 rounded-full bg-indigo-500/20 text-indigo-300">
                  {p.status || "Active"}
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
                {skill.name}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Experience List */}
      <div className="rounded-xl bg-white/5 border border-white/10 !p-5">
        <h2 className="text-lg font-semibold text-white !mb-4">
          Experience
        </h2>

        <div className="grid md:grid-cols-2 gap-4">
          {experiences.map((exp, i) => (
            <div
              key={i}
              className="!p-4 rounded-lg bg-black/20 hover:bg-black/30 transition"
            >
              <p className="text-white font-medium">{exp.job_name}</p>
              <p className="text-white/40 text-sm">
                {exp.job_location} • {calculateDuration(exp.start_date, exp.end_date)}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;