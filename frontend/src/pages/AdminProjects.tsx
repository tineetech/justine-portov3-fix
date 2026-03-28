/* eslint-disable */
import React, { useEffect, useState } from "react";
import { Eye, Pencil, Trash2, GraduationCap, Calendar, Check, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { CKEditor } from "@ckeditor/ckeditor5-react";
import ClassicEditor from "@ckeditor/ckeditor5-build-classic";
import { BE_URL } from "../services/api";

interface Project {
  id: number;
  category: string;
  title: string;
  description: string;
  image: string;
  link: string;
  likes: number;
  status: string;
  cta_buatkansaya: boolean | number;
  pinned: boolean | number;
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
  const [imageFile, setImageFile] = useState<File[]>([]);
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
      cta_buatkansaya: false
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
    
    console.log(selected)
    // append image kalau ada
    if (imageFile) {
      // formData.append("image", imageFile);
      imageFile.forEach((file) => {
        formData.append("image[]", file);
      });
    }
formData.append("existing_images", selected.image || "")

    const res = await fetch(url, {
      method: mode === "edit" ? "POST" : "POST",
      body: formData,
    });

    if (res) {
      console.log(res)
    }

    fetchProjects();
    setImageFile([])
    closeModal();
  } catch (err) {
    console.error("Save error:", err);
  }
};


const removeImage = (index: number) => {
  if (!selected) return

  const images = selected.image.split(",")

  images.splice(index, 1)

  setSelected({
    ...selected,
    image: images.join(",")
  })
}
  /* ===== Delete ===== */
  const deleteProject = async (id: number) => {
    if (!confirm("Yakin ingin menghapus data ini?")) return;
    await fetch(`${API_URL}/${id}`, { method: "DELETE" });
    fetchProjects();
  };

  function uploadAdapter(loader: any) {
    return {
      upload: async () => {
        const file = await loader.file;

        const formData = new FormData();
        formData.append("image", file);

        const res = await fetch(`${BE_URL}/api/upload-image`, {
          method: "POST",
          body: formData
        });

        const data = await res.json();
        console.log(data)

        return {
          default: BE_URL + data.url
        };
      }
    };
  }
  function MyCustomUploadAdapterPlugin(editor: any) {
    editor.plugins.get("FileRepository").createUploadAdapter = (loader: any) => {
      return uploadAdapter(loader);
    };
  }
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
              <th className="text-left !py-3">No</th>
              <th className="text-left !py-3">Image</th>
              <th className="text-left">Title</th>
              <th className="text-left ">Category</th>
              <th className="text-left ">Status</th>
              <th className="text-left ">Pinned</th>
              <th className="text-left ">Likes</th>
              <th className="text-left">Action</th>
            </tr>
          </thead>
          <tbody>
            {paginatedData.map((e, index) => (
              <tr key={index} className="border-b border-white/5 hover:bg-black/20">
                <td className=" text-white">{index + 1}</td>
                <td className="!py-3 text-white">
                  <img
                    src={
                      e.image
                        ? BE_URL + e.image.split(",")[0]
                        : "/images/projects-default.png"
                    }
                    className="w-40 h-20 rounded-md"
                    alt="projects image"
                  />
                </td>
                <td className=" text-white">{e.title}</td>
                <td className="text-white/70">{e.category.replace('_', ' ')}</td>
                <td className="text-white/50">{e.status}</td>
                <td className="text-white/50">{e.pinned == 1 ? (<Check className="text-green-600" />) : (<X className="text-red-600" />)}</td>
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

                {mode === "edit" && selected?.image && (
                  <>
                    <span>Gambar Sebelumnya</span>

                    <div className="flex gap-2 flex-wrap">
                      {selected.image.split(",").map((img, i) => (
                        <div key={i} className="relative">
                          <img
                            src={BE_URL + img}
                            className="w-24 h-24 object-cover rounded-md"
                          />

                          <button
                            onClick={() => removeImage(i)}
                            className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-5 h-5 text-xs"
                          >
                            ×
                          </button>
                        </div>
                      ))}
                    </div>
                  </>
                )}
                
                {/* FILE INPUT (HANYA 1) */}
                <span>Thumbnail Project</span>
                
                {/* PREVIEW */}
                {imageFile.length > 0 && (
                  <div className="flex gap-2 flex-wrap">
                    {imageFile.map((img, i) => (
                      <img
                        key={i}
                        src={URL.createObjectURL(img)}
                        className="w-24 h-24 object-cover rounded"
                      />
                    ))}
                  </div>
                )}
                
                <input
                  type="file"
                  name="image"
                  multiple
                  disabled={mode === "view"}
                  onChange={(e) => {
                    if (e.target.files) {
                      setImageFile(Array.from(e.target.files));
                    }
                  }}
                  className="w-full bg-black/30 border border-white/10 !px-4 !py-2 rounded-lg text-white"
                />


                {/* CATEGORY */}
                <span>category</span>
                <select
                  name="category"
                  disabled={mode === "view"}
                  value={selected?.category ?? ""}
                  onChange={(e) =>
                    setSelected({
                      ...selected!,
                      category: e.target.value,
                    })
                  }
                  className="w-full bg-black/30 border border-white/10 !px-4 !py-2 rounded-lg text-white"
                >
                  <option value="" disabled>Pilih Category</option>
                  <option value="web_design">Web Design</option>
                  <option value="applications">Applications</option>
                  <option value="electric">Electric</option>
                  <option value="videografi">Videografi</option>
                </select>
                
                {/* TITLE */}
                <span>title</span>
                <input
                  type="text"
                  name="title"
                  disabled={mode === "view"}
                  value={selected?.title ?? ""}
                  onChange={handleEditChange}
                  className="w-full bg-black/30 border border-white/10 !px-4 !py-2 rounded-lg text-white"
                />



                  {/* DESCRIPTION (CKEDITOR) */}
                  <span>Description</span>

                  {mode === "view" ? (
                    <div
                      className="prose max-w-none text-white"
                      dangerouslySetInnerHTML={{ __html: selected?.description || "" }}
                    />
                  ) : (
                    
                    <CKEditor
                      editor={ClassicEditor}
                      data={selected?.description || ""}
                      config={{
                        extraPlugins: [MyCustomUploadAdapterPlugin],
                        licenseKey: "GPL",
                        toolbar: [
                          "heading",
                          "|",
                          "bold",
                          "italic",
                          "link",
                          "codeBlock",
                          "|",
                          "bulletedList",
                          "numberedList",
                          "|",
                          "insertTable",
                          "imageUpload",
                          "|",
                          "undo",
                          "redo"
                        ],
                        codeBlock: {
                          languages: [
                            { language: "plaintext", label: "Plain text" },
                            { language: "javascript", label: "JavaScript" },
                            { language: "php", label: "PHP" },
                            { language: "html", label: "HTML" },
                            { language: "css", label: "CSS" },
                            { language: "json", label: "JSON" },
                            { language: "bash", label: "Bash" }
                          ]
                        },
                        image: {
                          toolbar: [
                            "imageStyle:inline",
                            "imageStyle:block",
                            "imageStyle:side",
                            "|",
                            "toggleImageCaption",
                            "imageTextAlternative",
                            "|",
                            "resizeImage:25",
                            "resizeImage:50",
                            "resizeImage:75",
                            "resizeImage:original"
                          ]
                        }
                      }}
                      onChange={(event, editor) => {
                        const data = editor.getData();
                        setSelected({
                          ...selected!,
                          description: data,
                        });
                      }}
                    />
                  )}

                {/* FIELD LAIN */}
                {["link", "link_github", "likes", "status"].map((f, index) => (
                  <div key={index}>
                  <span>{f.replace('_', ' ')}</span>
                  <input
                    key={f}
                    type={f === "likes" ? "number" : "text"}
                    name={f}
                    disabled={mode === "view"}
                    placeholder={"Masukan " + f.replace('_', ' ')}
                    value={(selected as any)[f] ?? ""}
                    onChange={handleEditChange}
                    className="w-full bg-black/30 border border-white/10 !px-4 !py-2 rounded-lg text-white"
                    />
                  </div>
                ))}

                {/* CTA BUATKAN SAYA */}
                <span>CTA Buatkan Saya</span>
                <select
                  name="cta_buatkansaya"
                  disabled={mode === "view"}
                  value={selected?.cta_buatkansaya ? "true" : "false"}
                  onChange={(e) =>
                    setSelected({
                      ...selected!,
                      cta_buatkansaya: e.target.value === "true" ? 1 : 0,
                    })
                  }
                  className="w-full bg-black/30 border border-white/10 !px-4 !py-2 rounded-lg text-white"
                >
                  <option value="true">True</option>
                  <option value="false">False</option>
                </select>

                {/* PINNED */}
                <span>Pinned Project</span>
                <select
                  name="pinned"
                  disabled={mode === "view"}
                  value={selected?.pinned ? "true" : "false"}
                  onChange={(e) =>
                    setSelected({
                      ...selected!,
                      pinned: e.target.value === "true" ? 1 : 0,
                    })
                  }
                  className="w-full bg-black/30 border border-white/10 !px-4 !py-2 rounded-lg text-white"
                >
                  <option value="true">True</option>
                  <option value="false">False</option>
                </select>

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
