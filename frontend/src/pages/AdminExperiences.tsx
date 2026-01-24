/* eslint-disable */
import React, { useEffect, useState } from "react";
import { Eye, Pencil, Trash2, GraduationCap, Calendar } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import type { Experience } from "../types/Experiences";

const ITEMS_PER_PAGE = 10;
const API_URL = import.meta.env.VITE_BACKEND_URL + "/api/experiences";
type Mode = "view" | "edit" | "create" | null;

export default function ExperiencesManagement() {
  const [experiences, setExperiences] = useState<Experience[]>([]);
  const [selected, setSelected] = useState<Experience | null>(null);
  const [mode, setMode] = useState<Mode>(null);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);

  /* ===== Fetch Data ===== */
  const fetchExperiences = async () => {
    try {
      setLoading(true);
      const res = await fetch(API_URL);
      const data = await res.json();
      
        const sortData = data.data.sort((a, b) => {
            const isActiveA = !a.end_date || a.end_date === "0000-00-00";
            const isActiveB = !b.end_date || b.end_date === "0000-00-00";

            // 1️⃣ Prioritaskan yang masih aktif
            if (isActiveA && !isActiveB) return -1;
            if (!isActiveA && isActiveB) return 1;

            // 2️⃣ Jika sama-sama aktif / sama-sama tidak aktif
            return new Date(b.start_date).getTime() - new Date(a.start_date).getTime();
            });
      setExperiences(sortData);
    } catch (err) {
      console.error("Fetch error:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchExperiences();
  }, []);

  /* ===== Stats ===== */
  const total = experiences.length;
  const active = experiences.filter((e) => !e.end_date).length;
  const completed = total - active;

  /* ===== Pagination ===== */
  const start = (page - 1) * ITEMS_PER_PAGE;
  const paginatedData = experiences.slice(start, start + ITEMS_PER_PAGE);
  const totalPages = Math.ceil(total / ITEMS_PER_PAGE);


  /* ===== Modal ===== */
  const openModal = (data: Experience, type: Mode) => {
    setSelected({
      ...data,
      start_date: data.start_date?.substring(0, 10) ?? "",
      end_date: data.end_date?.substring(0, 10) ?? "",
    });
    setMode(type);
  };

  const openCreateModal = () => {
    setSelected({
      id: 0,
      job_name: "",
      job_location: "",
      description: "",
      start_date: "",
      end_date: "",
    });
    setMode("create");
  };

  const closeModal = () => {
    setSelected(null);
    setMode(null);
  };

  const handleEditChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!selected) return;
    setSelected({
      ...selected,
      [e.target.name]: e.target.value,
    });
  };

  /* ===== Save ===== */
  const saveData = async () => {
    try {
      const method = mode === "edit" ? "PUT" : "POST";
      const url =
        mode === "edit"
          ? `${API_URL}/${selected?.id}`
          : API_URL;

      await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(selected),
      });

      fetchExperiences();
      closeModal();
    } catch (err) {
      console.error("Save error:", err);
    }
  };

  /* ===== Delete ===== */
  const deleteExperience = async (id: number) => {
    if (!confirm("Yakin ingin menghapus data ini?")) return;
    await fetch(`${API_URL}/${id}`, { method: "DELETE" });
    fetchExperiences();
  };

  return (
    <div className="!space-y-8 !pr-3">
      {/* ===== Header ===== */}
      <div>
        <h1 className="text-2xl flex gap-2 font-semibold text-white">
          Experience Management
          <span className="text-white/40 font-normal"> - Admin Panel</span>
        </h1>
        <p className="text-white/40 !mt-1">Kelola riwayat karir</p>
      </div>

      {/* ===== Stats ===== */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {[
          { label: "Total Experience", value: total, icon: <GraduationCap /> },
          { label: "Active", value: active, icon: <Calendar /> },
          { label: "Completed", value: completed, icon: <Calendar /> },
        ].map((s, i) => (
          <div key={i} className="rounded-xl bg-white/5 border border-white/10 !p-4 flex gap-4">
            <div className="!p-3 rounded-lg bg-indigo-500/10 text-indigo-400">
              {s.icon}
            </div>
            <div>
              <p className="text-white/50 text-sm">{s.label}</p>
              <p className="text-xl font-semibold text-white">{s.value}</p>
            </div>
          </div>
        ))}
      </div>

      {/* ===== Table ===== */}
      <div className="rounded-xl bg-white/5 border border-white/10 !p-5">
        <div className="flex justify-between !mb-4">
          <h2 className="text-lg font-semibold text-white">Experience List</h2>
          <button
            onClick={openCreateModal}
            className="!px-4 !py-2 rounded-lg !bg-white/10 text-white hover:bg-white/20"
          >
            Create
          </button>
        </div>

        <table className="w-full text-sm">
          <thead className="text-white/50 border-b border-white/10">
            <tr>
              <th className="text-left !py-3">Job</th>
              <th className="text-left ">Period</th>
              <th className="text-left ">Description</th>
              <th className="text-left">Action</th>
            </tr>
          </thead>
          <tbody>
            {paginatedData.map((e) => (
              <tr key={e.id} className="border-b border-white/5 hover:bg-black/20">
                <td className="!py-3 text-white">
                  {e.job_name}
                  <div className="text-xs text-white/40">{e.job_location}</div>
                </td>
                <td className="text-white/70">
                  {e.start_date.slice(0, 4)} -{" "}
                  {e.end_date !== '0000-00-00' ? e.end_date.slice(0, 4) : "Present"}
                </td>
                <td className="text-white/50 max-w-xs truncate">
                  {e.description}
                </td>
                <td className="text-center flex">
                  <button onClick={() => openModal(e, "view")} className="!p-2 bg-indigo-500/10 text-indigo-400">
                    <Eye size={16} />
                  </button>
                  <button onClick={() => openModal(e, "edit")} className="!p-2 bg-emerald-500/10 text-emerald-400">
                    <Pencil size={16} />
                  </button>
                  <button onClick={() => deleteExperience(e.id)} className="!p-2 bg-red-500/10 text-red-400">
                    <Trash2 size={16} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {/* ===== Pagination Controls ===== */}
          <div className="flex items-center justify-between !mt-6">
            <p className="text-white/40 text-sm">
              Page {page} of {totalPages}
            </p>

            <div className="flex gap-2">
              <button
                disabled={page === 1}
                onClick={() => setPage((p) => p - 1)}
                className={`px-3 py-1 rounded-md text-sm ${
                  page === 1
                    ? "bg-white/5 text-white/30 cursor-not-allowed"
                    : "bg-white/10 text-white hover:bg-white/20"
                }`}
              >
                Previous
              </button>

              {[...Array(totalPages)].map((_, i) => (
                <button
                  key={i}
                  onClick={() => setPage(i + 1)}
                  className={`px-3 py-1 rounded-md text-sm ${
                    page === i + 1
                      ? "bg-indigo-500 text-white"
                      : "bg-white/10 text-white hover:bg-white/20"
                  }`}
                >
                  {i + 1}
                </button>
              ))}

              <button
                disabled={page === totalPages}
                onClick={() => setPage((p) => p + 1)}
                className={`px-3 py-1 rounded-md text-sm ${
                  page === totalPages
                    ? "bg-white/5 text-white/30 cursor-not-allowed"
                    : "bg-white/10 text-white hover:bg-white/20"
                }`}
              >
                Next
              </button>
            </div>
          </div>

      </div>
      

      {/* ===== Modal ===== */}
      <AnimatePresence>
        {selected && (
          <motion.div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">
            <motion.div className="bg-[#0b0f1a] border border-white/10 rounded-xl w-full max-w-lg !p-6">
              <h3 className="text-white text-lg !mb-4">
                {mode?.toUpperCase()} EXPERIENCE
              </h3>

              <div className="!space-y-3">
                {["job_name", "job_location", "description", "start_date", "end_date"].map((f) => (
                  <input
                    key={f}
                    type={f.includes("date") ? "date" : "text"}
                    name={f}
                    disabled={mode === "view"}
                    placeholder={"Masukan " + f}
                    value={(selected as any)[f] ?? ""}
                    onChange={handleEditChange}
                    className="w-full bg-black/30 border border-white/10 !px-4 !py-2 rounded-lg text-white"
                  />
                ))}
              </div>

              <div className="flex justify-end gap-2 !mt-6">
                <button onClick={closeModal} className="!px-4 !py-2 !bg-white/10 text-white">
                  Close
                </button>
                {mode !== "view" && (
                  <button onClick={saveData} className="!px-4 !py-2 !bg-emerald-500 text-white">
                    Save
                  </button>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
