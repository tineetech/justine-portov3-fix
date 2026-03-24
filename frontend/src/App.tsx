import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import HomePage from "./pages/HomePage";
// import Dashboard from "./pages/Dashboard";
import AdminLayout from "./layouts/AdminLayout";
import MainLayout from "./layouts/MainLayout";
import LoginPage from "./pages/LoginPage";
import NotFoundPage from "./pages/NotFoundPage";
import ProtectedRoute from "./services/ProtectedRoute";
import GuestRoute from "./services/GuestRoute";
import Dashboard from "./pages/Dashboard";
import UploadPage from "./pages/UploadPage";
import Education from "./pages/AdminEducation";
import ExperiencesManagement from "./pages/AdminExperiences";
import SkilsManagement from "./pages/AdminSkils";
import ProjectsManagement from "./pages/AdminProjects";
import SettingsManagement from "./pages/AdminSettings";
import ProjectDetailPage from "./pages/ProjectDetailPage";

export default function App() {
  return (
    <Router>
      <Routes>
          <Route path="/upload" element={<UploadPage />} />

        <Route path="/" element={<MainLayout />}>
          <Route index element={<HomePage />} />
          <Route path="project-detail/:id" element={<ProjectDetailPage />} />
        </Route>

        
        <Route path="login" element={
          <GuestRoute>
            <LoginPage />
          </GuestRoute>
        } />

        <Route path="/admin" element={
          // <ProtectedRoute>
            <AdminLayout />
          // </ProtectedRoute>
          }>
          <Route index element={<Dashboard />} />
          <Route path="education" element={<Education />} />
          <Route path="experiences" element={<ExperiencesManagement />} />
          <Route path="skils" element={<SkilsManagement />} />
          <Route path="projects" element={<ProjectsManagement />} />
          <Route path="settings" element={<SettingsManagement />} />
        </Route>

        <Route path="*" element={<NotFoundPage />}/>
      </Routes>
    </Router>
  );
}
