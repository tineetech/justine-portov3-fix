import { useState } from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import { Menu } from "lucide-react";
// import SidebarMobile from "../components/Navigations/SidebarMobile";
// import DashboardHeader from "../components/DashboardHeader";
// import Sidebar from "../components/Navigations/Sidebar";

export default function AdminLayout() {
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);

    const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);
    const closeSidebar = () => setIsSidebarOpen(false);

    return (
        <div className="flex h- overflow-hidden bg-background dark:bg-backgroundDark">
            <div className="md:hidden">
                {/* <SidebarMobile isOpen={isSidebarOpen} onClose={closeSidebar} /> */}
            </div>
            {/* <div className="flex fixed top-0 left-0 md:relative"> */}
            <div
                className={`fixed top-0 left-0 flex z-40 transform transition-transform duration-300
                ${isSidebarOpen ? "translate-x-0" : "-translate-x-full"}
                md:translate-x-0 md:relative`}
            >
                <Sidebar />
            </div>
            
            {
                !isSidebarOpen && (
                <button
                    onClick={toggleSidebar}
                    className="flex hide-d text-gray-100 fixed top-5 left-5 z-50 bg-[#202022] !border !border-yellow-400 !p-2 rounded-lg"
                    >
                    <Menu size={22} />
                </button>
                )
            }
            {/* Overlay */}
                {isSidebarOpen && (
                    <div
                    onClick={closeSidebar}
                    className="fixed inset-0 bg-black/50 z-30 md:hidden"
                    />
            )}

            <main className="flex-1 mt-0 !mx-4 md:!mx-7 !mt-8 ">
                <div className="!mx-auto text-white container ">
                    {/* Pass toggle to header so it can control sidebar */}
                    {/* <DashboardHeader onToggleSidebar={toggleSidebar} /> */}
                    <Outlet />
                </div>
            </main>
        </div>
    );
}
