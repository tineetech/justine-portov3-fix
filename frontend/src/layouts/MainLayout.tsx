// import Header from "../components/Navigations/Header";
// import Footer from "../components/Navigations/Footer";
import { Outlet } from "react-router-dom";
import AsideLandingPage from "../components/AsideLandingPage";

export default function MainLayout() {
    return (
        <div className="">
                <main>
                    <AsideLandingPage />
                    <Outlet />
                </main>
            {/* <Footer /> */}
        </div>
    );
}
