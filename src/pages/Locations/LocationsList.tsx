import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Plus, Pencil, Trash2, MapPin } from "lucide-react";
import { locationsApi } from "../../api/client";
import { PageHeader, Btn, Breadcrumb, StatusBadge, Toggle } from "../../components/Layout";
import toast from "react-hot-toast";

export function LocationsList() {
  const [items, setItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    locationsApi.getAll().then((r) => { setItems(r.data.data); setLoading(false); });
  }, []);

  const togglePublished = async (id: string, cur: boolean) => {
    await locationsApi.update(id, { isPublished: !cur });
    setItems((p) => p.map((l) => l._id === id ? { ...l, isPublished: !cur } : l));
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this location page?")) return;
    await locationsApi.delete(id);
    setItems((p) => p.filter((l) => l._id !== id));
    toast.success("Deleted");
  };

  return (
    <div className="animate-fade-in">
      <Breadcrumb items={[{ label: "Dashboard", to: "/" }, { label: "Location Pages" }]} />
      <PageHeader
        title="Location Pages"
        description="Programmatic SEO pages for local search rankings"
        action={
          <Btn onClick={() => navigate("/locations/new")}>
            <Plus className="w-4 h-4" /> New Page
          </Btn>
        }
      />

      {loading ? (
        <div
          className="rounded-2xl overflow-hidden"
          style={{ border: "1px solid rgba(255,255,255,0.1)", background: "#0D1B38" }}
        >
          {Array.from({ length: 4 }).map((_, i) => (
            <div
              key={i}
              className="flex items-center gap-4 px-5 py-4"
              style={{ borderBottom: i < 3 ? "1px solid rgba(255,255,255,0.05)" : "none" }}
            >
              <div className="flex-1 space-y-2">
                <div className="flex gap-3 items-center">
                  <div className="skeleton h-3.5 w-48 rounded" />
                  <div className="skeleton h-5 w-20 rounded-full" />
                </div>
                <div className="flex gap-3">
                  <div className="skeleton h-3 w-36 rounded" />
                  <div className="skeleton h-3 w-24 rounded" />
                </div>
              </div>
              <div className="flex gap-2">
                <div className="skeleton w-9 h-9 rounded-xl" />
                <div className="skeleton w-9 h-9 rounded-xl" />
                <div className="skeleton w-9 h-9 rounded-xl" />
              </div>
            </div>
          ))}
        </div>
      ) : items.length === 0 ? (
        <div
          className="rounded-2xl p-16 text-center"
          style={{ border: "1px solid rgba(255,255,255,0.1)", background: "#0D1B38" }}
        >
          <MapPin className="w-10 h-10 mx-auto mb-3" style={{ color: "var(--color-text-dim)" }} />
          <p className="text-slate-400 text-sm mb-4">No location pages yet. Start targeting local searches.</p>
          <Btn onClick={() => navigate("/locations/new")}>
            <Plus className="w-4 h-4" /> Create First Location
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
            <p className="flex-1 text-[10px] font-semibold uppercase tracking-widest" style={{ color: "var(--color-text-muted)" }}>
              Location
            </p>
            <p className="text-[10px] font-semibold uppercase tracking-widest w-24 text-right" style={{ color: "var(--color-text-muted)" }}>
              Status
            </p>
            <p className="text-[10px] font-semibold uppercase tracking-widest w-24 text-right mr-2" style={{ color: "var(--color-text-muted)" }}>
              Publish
            </p>
            <div className="w-24" />
          </div>

          <ul>
            {items.map((l, idx) => (
              <li
                key={l._id}
                className="flex items-center gap-4 px-5 py-4 transition-colors group"
                style={{ borderBottom: idx < items.length - 1 ? "1px solid rgba(255,255,255,0.05)" : "none" }}
                onMouseEnter={(e) => e.currentTarget.style.background = "rgba(255,255,255,0.03)"}
                onMouseLeave={(e) => e.currentTarget.style.background = "transparent"}
              >
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2.5 mb-0.5">
                    <p className="text-sm font-medium text-slate-200 truncate group-hover:text-white transition-colors">
                      {l.service} in {l.city}
                    </p>
                    <StatusBadge published={l.isPublished} />
                  </div>
                  <div className="flex items-center gap-3">
                    <p className="text-xs font-mono" style={{ color: "var(--color-text-muted)" }}>
                      /{l.slug}
                    </p>
                    <span
                      className="text-xs px-2 py-0.5 rounded-full"
                      style={{ background: "rgba(244,63,94,0.08)", color: "#FB7185", border: "1px solid rgba(244,63,94,0.2)" }}
                    >
                      {l.faq?.length ?? 0} FAQs
                    </span>
                    <span
                      className="text-xs px-2 py-0.5 rounded-full"
                      style={{ background: "rgba(255,255,255,0.07)", color: "var(--color-text-muted)", border: "1px solid rgba(255,255,255,0.1)" }}
                    >
                      {l.nearbyLandmarks?.length ?? 0} landmarks
                    </span>
                  </div>
                </div>
                <div className="w-24 flex justify-end">
                  <Toggle label="" checked={l.isPublished} onChange={() => togglePublished(l._id, l.isPublished)} />
                </div>
                <div className="flex items-center gap-1.5 w-24 justify-end">
                  <Btn variant="ghost" onClick={() => navigate(`/locations/${l._id}`)} className="!px-2 !py-2" aria-label="Edit">
                    <Pencil className="w-3.5 h-3.5" />
                  </Btn>
                  <Btn variant="danger" onClick={() => handleDelete(l._id)} className="!px-2 !py-2" aria-label="Delete">
                    <Trash2 className="w-3.5 h-3.5" />
                  </Btn>
                </div>
              </li>
            ))}
          </ul>

          <div
            className="px-5 py-2.5 text-xs"
            style={{ borderTop: "1px solid rgba(255,255,255,0.05)", color: "var(--color-text-dim)" }}
          >
            {items.length} location page{items.length !== 1 ? "s" : ""}
          </div>
        </div>
      )}
    </div>
  );
}
