/* eslint-disable */
import React, { useEffect, useState } from "react";
import { Eye, Pencil, Trash2, GraduationCap, Calendar } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { BE_URL } from "../services/api";
import Swal from "sweetalert2";

interface Setting {
  id: number;
  key_name: string;
  value_fill: string;
  created_at?: string;
}

const ITEMS_PER_PAGE = 10;
const API_URL = import.meta.env.VITE_BACKEND_URL + "/api/settings";
type Mode = "view" | "edit" | "create" | null;

export default function SettingsManagement() {
  const [form, setForm] = useState<any>({
    favicon: "",
    sidebar_logo: "",
    capability: "",
    email: "",
    phone: "",
    birthday: "",
    location: "",
  });

  useEffect(() => {
    fetchSettings();
  }, []);

  const fetchSettings = async () => {
    const res = await fetch(API_URL);
    const data = await res.json();

    const formatted: any = {};
    data.data?.forEach((item: any) => {
      formatted[item.key_name] = item.value_fill;
    });

    setForm((prev) => ({ ...prev, ...formatted }));
  };

  const handleChange = (e: any) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleImage = async (e: any, key: string) => {
    const file = e.target.files[0];
    if (!file) return;

    const formData = new FormData();
    formData.append("image", file);

    const res = await fetch(import.meta.env.VITE_BACKEND_URL + "/api/upload-image", {
      method: "POST",
      body: formData,
    });

    const data = await res.json();

    setForm({
      ...form,
      [key]: data.url,
    });
  };

  const saveSettings = async () => {
    await fetch(API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(form),
    });

    Swal.fire({
        title: 'Success!',
        text: 'Website setting diperbarahui.',
        timer: 2000,
        icon: 'success'
    })
  };
  return (
    <div className="!space-y-8 !pr-3">
      {/* ===== Header ===== */}
      <div>
        <h1 className="text-2xl flex gap-2 font-semibold text-white">
          Settings Management
          <span className="text-white/40 font-normal"> - Admin Panel</span>
        </h1>
        <p className="text-white/40 !mt-1">Kelola pengaturan web mu</p>
      </div>


      {/* ===== Table ===== */}
      <div className="rounded-xl bg-white/5 border border-white/10 !p-5">
        <h2 className="text-lg font-semibold text-white !mb-5">
          Website Settings
        </h2>

        <div className="flex flex-col md:grid md:grid-cols-2 gap-5">

          {/* Favicon */}
          <div>
            <span>Website Favicon</span>

            {form.favicon && (
              <img
                src={BE_URL + form.favicon}
                className="h-10 !mt-2"
              />
            )}

            <input
              type="file"
              onChange={(e) => handleImage(e, "favicon")}
              className="bg-[#202022]  form-input !mt-3"
            />
          </div>

          {/* Sidebar Logo */}
          <div>
            <span>Sidebar Logo</span>

            {form.sidebar_logo && (
              <img
                src={BE_URL + form.sidebar_logo}
                className="h-10 !mt-2"
              />
            )}

            <input
              type="file"
              onChange={(e) => handleImage(e, "sidebar_logo")}
              className="bg-[#202022] form-input !mt-3"
            />
          </div>

          {/* Capability */}
          <div>
            <span>Current Capability</span>
            <input
              type="text"
              name="capability"
              value={form.capability}
              onChange={handleChange}
              className="bg-[#202022] form-input !mt-3"
              placeholder="Fullstack Developer"
            />
          </div>

          {/* Email */}
          <div>
            <span>Email</span>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              className="bg-[#202022] form-input !mt-3"
            />
          </div>

          {/* Phone */}
          <div>
            <span>Phone</span>
            <input
              type="tel"
              name="phone"
              value={form.phone}
              onChange={handleChange}
              className="bg-[#202022] form-input !mt-3"
            />
          </div>

          {/* Birthday */}
          <div>
            <span>Birthday</span>
            <input
              type="date"
              name="birthday"
              value={form.birthday}
              onChange={handleChange}
              className="bg-[#202022] form-input !mt-3"
            />
          </div>

          {/* Location */}
          <div className="col-span-2">
            <span>Location</span>
            <input
              type="text"
              name="location"
              value={form.location}
              onChange={handleChange}
              className="bg-[#202022] form-input !mt-3"
            />
          </div>

        </div>

        <div className="flex justify-end !mt-6">
          <button
            onClick={saveSettings}
            className="bg-indigo-500 btn-ak hover:bg-indigo-600 text-white px-5 py-2 rounded-lg"
          >
            Save Settings
          </button>
        </div>
      </div>
    </div>
  );
}
