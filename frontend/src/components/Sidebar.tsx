import { motion } from "framer-motion";
import { LayoutDashboard, LogOut, Coins, BookOpen, ToolCase, GraduationCap, Toolbox, HandGrab, HandFist, Settings } from "lucide-react";
import { Link } from "react-router-dom";

const sidebarItems = [
    { icon: <LayoutDashboard />, label: "Dashboard", path: "/admin" },
    { icon: <GraduationCap />, label: "Education", path: "/admin/education" },
    { icon: <Toolbox />, label: "Experiences", path: "/admin/experiences" },
    { icon: <HandFist />, label: "Skils", path: "/admin/skils" },
    { icon: <BookOpen />, label: "Projects", path: "/admin/projects" },
    { icon: <Settings />, label: "Settings", path: "/admin/settings" },
];

export default function Sidebar() {

    return (
        <motion.div
            initial={{ x: -100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="!bg-[#1e1e1f] !border border-gray-700 !ml-4 !my-4 shadow-xl !w-20 flex flex-col items-center !py-6 !space-y-8 rounded-[20px]"
        >
            <div className="!p-2 rounded-full bg-background flex items-center justify-center text-text font-bold text-xl">
                <img src="/images/logo-justin1.png" className="rounded-full w-12 object-contain" alt="" />
            </div>
            <div className="flex flex-col gap-8 text-white">
                {sidebarItems.map((item, index) => {
                    return (
                        <Link key={index} onClick={() => window.location.href = item.path}>
                            <motion.div
                                whileHover={{ scale: 1.2 }}
                                whileTap={{ scale: 0.95 }}
                                className="p-2 rounded-full flex items-center justify-center"
                            >
                                {item.icon}
                            </motion.div>
                        </Link>
                    );
                })}

            </div>

            <div className="mt-auto">
                <motion.button
                    whileHover={{ scale: 1.2 }}
                    whileTap={{ scale: 0.95 }}
                    className="text-white !bg-red-600/50 !p-3 rounded-full hover:text-white"
                >
                    <LogOut />
                </motion.button>
            </div>
        </motion.div>
    );
}
