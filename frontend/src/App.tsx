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

export default function App() {
  return (
    <Router>
      <Routes>
          <Route path="/upload" element={<UploadPage />} />

        <Route path="/" element={<MainLayout />}>
          <Route index element={<HomePage />} />

          <Route path="login" element={
            <GuestRoute>
              <LoginPage />
            </GuestRoute>
          } />
        </Route>

        <Route path="/admin" element={
          <ProtectedRoute>
            <AdminLayout />
          </ProtectedRoute>
          }>
          <Route index element={<Dashboard />} />
        </Route>

        <Route path="*" element={<NotFoundPage />}/>
      </Routes>
    </Router>
  );
}
