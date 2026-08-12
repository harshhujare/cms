import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Plus, Pencil, Trash2, GripVertical } from "lucide-react";
import { servicesApi } from "../../api/client";
import { PageHeader, Btn, Breadcrumb, StatusBadge, Toggle } from "../../components/Layout";
import toast from "react-hot-toast";

interface Service {
  _id: string;
  title: string;
  slug: string;
  shortDesc: string;
  isPublished: boolean;
  sortOrder: number;
}

function ListSkeleton({ rows = 4 }: { rows?: number }) {
  return (
    <div
      className="rounded-2xl overflow-hidden"
      style={{ border: "1px solid rgba(255,255,255,0.1)", background: "#0D1B38" }}
    >
      {Array.from({ length: rows }).map((_, i) => (
        <div
          key={i}
          className="flex items-center gap-4 px-5 py-4"
          style={{ borderBottom: i < rows - 1 ? "1px solid rgba(255,255,255,0.05)" : "none" }}
        >
          <div className="skeleton w-4 h-4 rounded flex-shrink-0" />
          <div className="flex-1 space-y-2">
            <div className="skeleton h-3.5 w-48 rounded" />
            <div className="skeleton h-3 w-28 rounded" />
          </div>
          <div className="skeleton h-5 w-20 rounded-full" />
          <div className="flex gap-2">
            <div className="skeleton w-8 h-8 rounded-lg" />
            <div className="skeleton w-8 h-8 rounded-lg" />
          </div>
        </div>
      ))}
    </div>
  );
}

export function ServicesList() {
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const load = async () => {
    try {
      const res = await servicesApi.getAll();
      setServices(res.data.data.sort((a: Service, b: Service) => a.sortOrder - b.sortOrder));
    } catch {
      toast.error("Failed to load services");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  const togglePublished = async (id: string, current: boolean) => {
    try {
      await servicesApi.update(id, { isPublished: !current });
      setServices((prev) => prev.map((s) => (s._id === id ? { ...s, isPublished: !current } : s)));
    } catch {
      toast.error("Update failed");
    }
  };

  const handleDelete = async (id: string, title: string) => {
    if (!confirm(`Delete "${title}"? This cannot be undone.`)) return;
    try {
      await servicesApi.delete(id);
      setServices((prev) => prev.filter((s) => s._id !== id));
      toast.success("Service deleted");
    } catch {
      toast.error("Delete failed");
    }
  };

  return (
    <div className="animate-fade-in">
      <Breadcrumb items={[{ label: "Dashboard", to: "/" }, { label: "Services" }]} />
      <PageHeader
        title="Services"
        description="Manage medical services displayed on the website"
        action={
          <Btn onClick={() => navigate("/services/new")}>
            <Plus className="w-4 h-4" /> Add Service
          </Btn>
        }
      />

      {loading ? (
        <ListSkeleton rows={4} />
      ) : services.length === 0 ? (
        <div
          className="rounded-2xl p-16 text-center"
          style={{ border: "1px solid rgba(255,255,255,0.1)", background: "#0D1B38" }}
        >
          <p className="text-slate-400 text-sm mb-4">No services yet. Add your first service.</p>
          <Btn onClick={() => navigate("/services/new")}>
            <Plus className="w-4 h-4" /> Add First Service
          </Btn>
        </div>
      ) : (
        <div
          className="rounded-2xl overflow-hidden"
          style={{ border: "1px solid rgba(255,255,255,0.1)", background: "#0D1B38" }}
        >
          {/* Table Header */}
          <div
            className="flex items-center gap-4 px-5 py-3"
            style={{ borderBottom: "1px solid rgba(255,255,255,0.1)", background: "rgba(255,255,255,0.03)" }}
          >
            <div className="w-4 flex-shrink-0" />
            <p className="flex-1 text-[10px] font-semibold uppercase tracking-widest" style={{ color: "var(--color-text-muted)" }}>
              Service
            </p>
            <p className="text-[10px] font-semibold uppercase tracking-widest w-24 text-right" style={{ color: "var(--color-text-muted)" }}>
              Status
            </p>
            <p className="text-[10px] font-semibold uppercase tracking-widest w-24 text-right mr-2" style={{ color: "var(--color-text-muted)" }}>
              Publish
            </p>
            <div className="w-20" />
          </div>

          <ul>
            {services.map((service, idx) => (
              <li
                key={service._id}
                className="flex items-center gap-4 px-5 py-4 transition-colors group"
                style={{
                  borderBottom: idx < services.length - 1 ? "1px solid rgba(255,255,255,0.05)" : "none",
                }}
                onMouseEnter={(e) => e.currentTarget.style.background = "rgba(255,255,255,0.03)"}
                onMouseLeave={(e) => e.currentTarget.style.background = "transparent"}
              >
                <GripVertical className="w-4 h-4 flex-shrink-0 cursor-grab" style={{ color: "var(--color-text-dim)" }} />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-slate-200 truncate group-hover:text-white transition-colors">
                    {service.title}
                  </p>
                  <p className="text-xs font-mono mt-0.5" style={{ color: "var(--color-text-muted)" }}>
                    /{service.slug}
                  </p>
                </div>
                <div className="w-24 flex justify-end">
                  <StatusBadge published={service.isPublished} />
                </div>
                <div className="w-24 flex justify-end mr-2">
                  <Toggle
                    label=""
                    checked={service.isPublished}
                    onChange={() => togglePublished(service._id, service.isPublished)}
                  />
                </div>
                <div className="flex items-center gap-1.5 w-20 justify-end">
                  <Btn
                    variant="ghost"
                    onClick={() => navigate(`/services/${service._id}`)}
                    className="!px-2 !py-2"
                    aria-label={`Edit ${service.title}`}
                  >
                    <Pencil className="w-3.5 h-3.5" />
                  </Btn>
                  <Btn
                    variant="danger"
                    onClick={() => handleDelete(service._id, service.title)}
                    className="!px-2 !py-2"
                    aria-label={`Delete ${service.title}`}
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </Btn>
                </div>
              </li>
            ))}
          </ul>

          {/* Footer count */}
          <div
            className="px-5 py-2.5 text-xs"
            style={{ borderTop: "1px solid rgba(255,255,255,0.05)", color: "var(--color-text-dim)" }}
          >
            {services.length} service{services.length !== 1 ? "s" : ""}
          </div>
        </div>
      )}
    </div>
  );
}
