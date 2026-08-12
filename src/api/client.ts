import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:4000";

export const api = axios.create({
  baseURL: `${API_URL}/api`,
  headers: { "Content-Type": "application/json" },
});

// Attach access token to every request
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("accessToken");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Handle 401 — try to refresh token, else logout
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const original = error.config;

    if (error.response?.status === 401 && !original._retry) {
      original._retry = true;

      const refreshToken = localStorage.getItem("refreshToken");
      if (!refreshToken) {
        localStorage.clear();
        window.location.href = "/login";
        return Promise.reject(error);
      }

      try {
        const res = await axios.post(`${API_URL}/api/auth/refresh`, {
          refreshToken,
        });
        const { accessToken, refreshToken: newRefreshToken } = res.data.data;
        localStorage.setItem("accessToken", accessToken);
        localStorage.setItem("refreshToken", newRefreshToken);
        original.headers.Authorization = `Bearer ${accessToken}`;
        return api(original);
      } catch {
        localStorage.clear();
        window.location.href = "/login";
        return Promise.reject(error);
      }
    }

    return Promise.reject(error);
  }
);

// ── API helpers ───────────────────────────────────────────────────────────────

// Auth
export const authApi = {
  login: (email: string, password: string) =>
    api.post("/auth/login", { email, password }),
  me: () => api.get("/auth/me"),
  changePassword: (currentPassword: string, newPassword: string) =>
    api.put("/auth/change-password", { currentPassword, newPassword }),
};

// Services
export const servicesApi = {
  getAll: () => api.get("/services"),
  getBySlug: (slug: string) => api.get(`/services/${slug}`),
  create: (data: unknown) => api.post("/services", data),
  update: (id: string, data: unknown) => api.put(`/services/${id}`, data),
  delete: (id: string) => api.delete(`/services/${id}`),
  reorder: (items: { id: string; sortOrder: number }[]) =>
    api.patch("/services/reorder", { items }),
};

// Testimonials
export const testimonialsApi = {
  getAll: () => api.get("/testimonials/all"),
  create: (data: unknown) => api.post("/testimonials", data),
  update: (id: string, data: unknown) => api.put(`/testimonials/${id}`, data),
  delete: (id: string) => api.delete(`/testimonials/${id}`),
};

// Health Guide
export const healthGuideApi = {
  getAll: () => api.get("/health-guide/all"),
  getBySlug: (slug: string) => api.get(`/health-guide/${slug}`),
  create: (data: unknown) => api.post("/health-guide", data),
  update: (id: string, data: unknown) => api.put(`/health-guide/${id}`, data),
  delete: (id: string) => api.delete(`/health-guide/${id}`),
};

// Location Pages
export const locationsApi = {
  getAll: () => api.get("/locations/all"),
  getBySlug: (slug: string) => api.get(`/locations/${slug}`),
  create: (data: unknown) => api.post("/locations", data),
  update: (id: string, data: unknown) => api.put(`/locations/${id}`, data),
  delete: (id: string) => api.delete(`/locations/${id}`),
};

// Site Settings
export const settingsApi = {
  get: () => api.get("/settings"),
  update: (data: unknown) => api.put("/settings", data),
};

// Upload
export const uploadApi = {
  uploadImage: (file: File, folder: string = "general") => {
    const formData = new FormData();
    formData.append("image", file);
    return api.post(`/upload/image?folder=${folder}`, formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });
  },
  deleteImage: (key: string) => api.delete("/upload/image", { data: { key } }),
  listMedia: (folder?: string) =>
    api.get(`/upload/media${folder ? `?folder=${folder}` : ""}`),
};
