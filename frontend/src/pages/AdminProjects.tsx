/* eslint-disable */
import React, { useEffect, useState } from "react";
import { Eye, Pencil, Trash2, GraduationCap, Calendar } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { div } from "framer-motion/client";

interface Project {
  id: number;
  category: string;
  title: string;
  description: string;
  image: string;
  link: string;
  likes: number;
  status: string;
  pinned: boolean;
  created_at?: string;
}

const ITEMS_PER_PAGE = 10;
const API_URL = import.meta.env.VITE_BACKEND_URL + "/api/projects";
type Mode = "view" | "edit" | "create" | null;

export default function ProjectsManagement() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [selected, setSelected] = useState<Project | null>(null);
  const [mode, setMode] = useState<Mode>(null);
  const [page, setPage] = useState(1);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);

  /* ===== Fetch Data ===== */
  const fetchProjects = async () => {
    try {
      setLoading(true);
      const res = await fetch(API_URL);
      const data = await res.json();
      setProjects(data.data);
    } catch (err) {
      console.error("Fetch error:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProjects();
  }, []);

  /* ===== Stats ===== */
  const total = projects.length;
  const active = projects.filter((e) => e.status === "active").length;
  const inactive = total - active;

  /* ===== Pagination ===== */
  const start = (page - 1) * ITEMS_PER_PAGE;
  const paginatedData = projects.slice(start, start + ITEMS_PER_PAGE);
  const totalPages = Math.ceil(total / ITEMS_PER_PAGE);

  /* ===== Modal ===== */
  const openModal = (data: Project, type: Mode) => {
    setSelected({ ...data });
    setMode(type);
  };

  const openCreateModal = () => {
    setSelected({
      id: 0,
      category: "",
      title: "",
      description: "",
      image: "",
      link: "",
      likes: 0,
      status: "active",
      pinned: false,
    });
    setMode("create");
  };

  const closeModal = () => {
    setSelected(null);
    setMode(null);
  };

  const handleEditChange = (
  e: React.ChangeEvent<HTMLInputElement>
) => {
  if (!selected) return;

  const { name, value, type, files } = e.target;

  if (type === "file" && files && files[0]) {
    setImageFile(files[0]);
    return;
  }

  setSelected({
    ...selected,
    [name]:
      name === "likes"
        ? Number(value)
        : name === "pinned"
        ? value === "true"
        : value,
  });
};


  /* ===== Save ===== */
  const saveData = async () => {
  if (!selected) return;

  try {
    const method = mode === "edit" ? "POST" : "POST";
    const url =
      mode === "edit"
        ? `${API_URL}/${selected.id}`
        : API_URL;

    const formData = new FormData();

    // append semua field
    Object.entries(selected).forEach(([key, value]) => {
      formData.append(key, String(value ?? ""));
    });

    // append image kalau ada
    if (imageFile) {
      formData.append("image", imageFile);
    }

    await fetch(url, {
      method: mode === "edit" ? "POST" : "POST",
      body: formData,
    });

    fetchProjects();
    closeModal();
  } catch (err) {
    console.error("Save error:", err);
  }
};


  /* ===== Delete ===== */
  const deleteProject = async (id: number) => {
    if (!confirm("Yakin ingin menghapus data ini?")) return;
    await fetch(`${API_URL}/${id}`, { method: "DELETE" });
    fetchProjects();
  };

  return (
    <div className="!space-y-8 !pr-3">
      {/* Header tetap */}
      <div className="">
        <h1 className="text-2xl flex gap-2 font-semibold text-white">
          Project Management
          <span className="text-white/40 font-normal"> - Admin Panel</span>
        </h1>
        <p className="text-white/40 !mt-1">
          Kelola project mu
        </p>
      </div>

      {/* ===== Stats ===== */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {[
          { label: "Total Projects", value: total, icon: <GraduationCap /> },
          { label: "Active", value: active, icon: <Calendar /> },
          { label: "Inactive", value: inactive, icon: <Calendar /> },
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
          <h2 className="text-lg font-semibold text-white">Projects List</h2>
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
              <th className="text-left !py-3">Image</th>
              <th className="text-left">Title</th>
              <th className="text-left ">Category</th>
              <th className="text-left ">Status</th>
              <th className="text-left ">Likes</th>
              <th className="text-left">Action</th>
            </tr>
          </thead>
          <tbody>
            {paginatedData.map((e) => (
              <tr key={e.id} className="border-b border-white/5 hover:bg-black/20">
                <td className="!py-3 text-white">
                  <img src={e.image ? e.image : '/images/logo-justin1.png'} className="w-10 rounded-md" alt="projects image" />
                </td>
                <td className=" text-white">{e.title}</td>
                <td className="text-white/70">{e.category}</td>
                <td className="text-white/50">{e.status}</td>
                <td className="text-white/50">{e.likes}</td>
                <td className="text-center flex">
                  <button onClick={() => openModal(e, "view")} className="!p-2 bg-indigo-500/10 text-indigo-400">
                    <Eye size={16} />
                  </button>
                  <button onClick={() => openModal(e, "edit")} className="!p-2 bg-emerald-500/10 text-emerald-400">
                    <Pencil size={16} />
                  </button>
                  <button onClick={() => deleteProject(e.id)} className="!p-2 bg-red-500/10 text-red-400">
                    <Trash2 size={16} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* Pagination tetap sama */}
      </div>

      {/* ===== Modal ===== */}
      <AnimatePresence>
        {selected && (
          <motion.div className="fixed inset-0 bg-black/60 flex items-center justify-center h-[100vh] w-full z-50">
            <motion.div className="bg-[#0b0f1a] border border-white/10 rounded-xl h-100 overflow-y-auto w-full max-w-lg !p-6">
              <h3 className="text-white text-lg !mb-4">
                {mode?.toUpperCase()} PROJECT
              </h3>

              <div className="!space-y-3">
                <>
                {/* PREVIEW */}
                {imageFile && (
                  <img
                    src={URL.createObjectURL(imageFile)}
                    className="w-full h-40 object-cover rounded-lg"
                  />
                )}

                {/* FILE INPUT (HANYA 1) */}
                <input
                  type="file"
                  name="image"
                  disabled={mode === "view"}
                  onChange={handleEditChange}
                  className="w-full bg-black/30 border border-white/10 !px-4 !py-2 rounded-lg text-white"
                />

                {/* FIELD LAIN */}
                {["title", "category", "description", "link", "likes", "status", "pinned"].map((f) => (
                  <input
                    key={f}
                    type={f === "likes" ? "number" : "text"}
                    name={f}
                    disabled={mode === "view"}
                    placeholder={"Masukan " + f}
                    value={(selected as any)[f] ?? ""}
                    onChange={handleEditChange}
                    className="w-full bg-black/30 border border-white/10 !px-4 !py-2 rounded-lg text-white"
                  />
                ))}
              </>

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
