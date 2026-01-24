import { useState } from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "../components/Sidebar";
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
            <div className="hidden md:flex">
                <Sidebar />
            </div>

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
