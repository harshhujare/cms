import { useEffect } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import { useAuthStore } from "./store/auth.store";
import { Login } from "./pages/Login";
import { Layout } from "./components/Layout";
import { Dashboard } from "./pages/Dashboard";
import { ServicesList } from "./pages/Services/ServicesList";
import { ServiceEditor } from "./pages/Services/ServiceEditor";
import { TestimonialsList } from "./pages/Testimonials/TestimonialsList";
import { TestimonialEditor } from "./pages/Testimonials/TestimonialEditor";
import { ArticlesList } from "./pages/HealthGuide/ArticlesList";
import { ArticleEditor } from "./pages/HealthGuide/ArticleEditor";
import { LocationsList } from "./pages/Locations/LocationsList";
import { LocationEditor } from "./pages/Locations/LocationEditor";
import { SiteSettingsPage } from "./pages/SiteSettings";
import { MediaLibrary } from "./pages/MediaLibrary";

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { admin, isLoading } = useAuthStore();
  if (isLoading) return (
    <div className="h-screen flex items-center justify-center bg-slate-950">
      <div className="w-8 h-8 border-2 border-teal-500 border-t-transparent rounded-full animate-spin" />
    </div>
  );
  if (!admin) return <Navigate to="/login" replace />;
  return <>{children}</>;
}

export default function App() {
  const checkAuth = useAuthStore((s) => s.checkAuth);

  useEffect(() => {
    checkAuth();
  }, [checkAuth]);

  return (
    <BrowserRouter>
      <Toaster position="top-right" toastOptions={{ style: { background: "#1e293b", color: "#f1f5f9", border: "1px solid #334155" } }} />
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/" element={
          <ProtectedRoute>
            <Layout />
          </ProtectedRoute>
        }>
          <Route index element={<Dashboard />} />
          <Route path="services" element={<ServicesList />} />
          <Route path="services/new" element={<ServiceEditor />} />
          <Route path="services/:id" element={<ServiceEditor />} />
          <Route path="testimonials" element={<TestimonialsList />} />
          <Route path="testimonials/new" element={<TestimonialEditor />} />
          <Route path="testimonials/:id" element={<TestimonialEditor />} />
          <Route path="health-guide" element={<ArticlesList />} />
          <Route path="health-guide/new" element={<ArticleEditor />} />
          <Route path="health-guide/:id" element={<ArticleEditor />} />
          <Route path="locations" element={<LocationsList />} />
          <Route path="locations/new" element={<LocationEditor />} />
          <Route path="locations/:id" element={<LocationEditor />} />
          <Route path="settings" element={<SiteSettingsPage />} />
          <Route path="media" element={<MediaLibrary />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
