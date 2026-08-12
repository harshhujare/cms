import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Plus, Pencil, Trash2, Star } from "lucide-react";
import { testimonialsApi } from "../../api/client";
import { PageHeader, Btn, Breadcrumb, StatusBadge, Toggle } from "../../components/Layout";
import toast from "react-hot-toast";

interface Testimonial {
  _id: string;
  name: string;
  rating: number;
  quote: string;
  service: string;
  date: string;
  isPublished: boolean;
}

export function TestimonialsList() {
  const [items, setItems] = useState<Testimonial[]>([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    testimonialsApi.getAll().then((res) => {
      setItems(res.data.data);
      setLoading(false);
    }).catch(() => setLoading(false));
  }, []);

  const togglePublished = async (id: string, cur: boolean) => {
    await testimonialsApi.update(id, { isPublished: !cur });
    setItems((p) => p.map((t) => (t._id === id ? { ...t, isPublished: !cur } : t)));
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this testimonial?")) return;
    await testimonialsApi.delete(id);
    setItems((p) => p.filter((t) => t._id !== id));
    toast.success("Deleted");
  };

  return (
    <div className="animate-fade-in">
      <Breadcrumb items={[{ label: "Dashboard", to: "/" }, { label: "Testimonials" }]} />
      <PageHeader
        title="Testimonials"
        description="Patient reviews displayed on the website"
        action={
          <Btn onClick={() => navigate("/testimonials/new")}>
            <Plus className="w-4 h-4" /> Add Testimonial
          </Btn>
        }
      />

      {loading ? (
        <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-4">
          {Array.from({ length: 3 }).map((_, i) => (
            <div
              key={i}
              className="rounded-2xl p-5"
              style={{ border: "1px solid rgba(255,255,255,0.1)", background: "#0D1B38" }}
            >
              <div className="flex justify-between mb-3">
                <div className="space-y-1.5">
                  <div className="skeleton h-3.5 w-28 rounded" />
                  <div className="skeleton h-3 w-20 rounded" />
                </div>
                <div className="skeleton h-5 w-20 rounded-full" />
              </div>
              <div className="skeleton h-3 w-24 rounded mb-3" />
              <div className="space-y-1.5 mb-4">
                <div className="skeleton h-3 w-full rounded" />
                <div className="skeleton h-3 w-4/5 rounded" />
                <div className="skeleton h-3 w-3/5 rounded" />
              </div>
              <div className="flex gap-2">
                <div className="skeleton h-8 w-12 rounded-xl" />
                <div className="skeleton h-8 w-8 rounded-xl" />
                <div className="skeleton h-8 w-8 rounded-xl" />
              </div>
            </div>
          ))}
        </div>
      ) : items.length === 0 ? (
        <div
          className="rounded-2xl p-16 text-center"
          style={{ border: "1px solid rgba(255,255,255,0.1)", background: "#0D1B38" }}
        >
          <p className="text-slate-400 text-sm mb-4">No testimonials yet.</p>
          <Btn onClick={() => navigate("/testimonials/new")}>
            <Plus className="w-4 h-4" /> Add First Testimonial
          </Btn>
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-4">
          {items.map((t) => (
            <div
              key={t._id}
              className="rounded-2xl p-5 transition-all duration-200 group relative overflow-hidden"
              style={{
                border: "1px solid rgba(255,255,255,0.1)",
                background: "#0D1B38",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = "rgba(234,179,8,0.25)";
                e.currentTarget.style.boxShadow = "0 4px 20px rgba(234,179,8,0.06)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = "rgba(255,255,255,0.1)";
                e.currentTarget.style.boxShadow = "none";
              }}
            >
              {/* Top accent */}
              <div
                className="absolute top-0 left-0 right-0 h-0.5 opacity-0 group-hover:opacity-100 transition-opacity"
                style={{ background: "linear-gradient(90deg, #EAB308, transparent)" }}
              />

              <div className="flex items-start justify-between mb-3">
                <div>
                  <p className="font-semibold text-sm text-slate-100">{t.name}</p>
                  <p className="text-xs mt-0.5" style={{ color: "var(--color-text-muted)" }}>{t.service}</p>
                </div>
                <StatusBadge published={t.isPublished} />
              </div>

              {/* Stars */}
              <div className="flex gap-0.5 mb-3">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className={`w-3.5 h-3.5 ${i < t.rating ? "text-yellow-400 fill-yellow-400" : "text-slate-800"}`}
                  />
                ))}
                <span className="text-xs ml-1.5" style={{ color: "var(--color-text-muted)" }}>{t.rating}/5</span>
              </div>

              <p className="text-xs leading-relaxed mb-4 line-clamp-3 italic" style={{ color: "var(--color-text-muted)" }}>
                "{t.quote}"
              </p>

              <div
                className="flex items-center gap-2 pt-3"
                style={{ borderTop: "1px solid rgba(255,255,255,0.05)" }}
              >
                <Toggle label="" checked={t.isPublished} onChange={() => togglePublished(t._id, t.isPublished)} />
                <div className="flex-1" />
                <Btn variant="ghost" onClick={() => navigate(`/testimonials/${t._id}`)} className="!px-2 !py-2" aria-label="Edit">
                  <Pencil className="w-3.5 h-3.5" />
                </Btn>
                <Btn variant="danger" onClick={() => handleDelete(t._id)} className="!px-2 !py-2" aria-label="Delete">
                  <Trash2 className="w-3.5 h-3.5" />
                </Btn>
              </div>
            </div>
          ))}
        </div>
      )}

      {items.length > 0 && (
        <p className="text-xs mt-4 text-center" style={{ color: "var(--color-text-dim)" }}>
          {items.length} testimonial{items.length !== 1 ? "s" : ""}
        </p>
      )}
    </div>
  );
}
