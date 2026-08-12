import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Plus, Pencil, Trash2, BookOpen } from "lucide-react";
import { healthGuideApi } from "../../api/client";
import { PageHeader, Btn, Breadcrumb, StatusBadge, Toggle } from "../../components/Layout";
import toast from "react-hot-toast";

export function ArticlesList() {
  const [articles, setArticles] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    healthGuideApi.getAll().then((r) => { setArticles(r.data.data); setLoading(false); });
  }, []);

  const togglePublished = async (id: string, cur: boolean) => {
    await healthGuideApi.update(id, { isPublished: !cur });
    setArticles((p) => p.map((a) => a._id === id ? { ...a, isPublished: !cur } : a));
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this article?")) return;
    await healthGuideApi.delete(id);
    setArticles((p) => p.filter((a) => a._id !== id));
    toast.success("Deleted");
  };

  return (
    <div className="animate-fade-in">
      <Breadcrumb items={[{ label: "Dashboard", to: "/" }, { label: "Health Guide" }]} />
      <PageHeader
        title="Health Guide"
        description="Medical knowledge articles for programmatic SEO"
        action={
          <Btn onClick={() => navigate("/health-guide/new")}>
            <Plus className="w-4 h-4" /> New Article
          </Btn>
        }
      />

      {loading ? (
        <div
          className="rounded-2xl overflow-hidden"
          style={{ border: "1px solid rgba(255,255,255,0.1)", background: "#0D1B38" }}
        >
          {Array.from({ length: 5 }).map((_, i) => (
            <div
              key={i}
              className="flex items-center gap-4 px-5 py-4"
              style={{ borderBottom: i < 4 ? "1px solid rgba(255,255,255,0.05)" : "none" }}
            >
              <div className="flex-1 space-y-2">
                <div className="flex gap-3 items-center">
                  <div className="skeleton h-3.5 w-56 rounded" />
                  <div className="skeleton h-5 w-20 rounded-full" />
                </div>
                <div className="flex gap-3">
                  <div className="skeleton h-3 w-40 rounded" />
                  <div className="skeleton h-3 w-28 rounded" />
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
      ) : articles.length === 0 ? (
        <div
          className="rounded-2xl p-16 text-center"
          style={{ border: "1px solid rgba(255,255,255,0.1)", background: "#0D1B38" }}
        >
          <BookOpen className="w-10 h-10 mx-auto mb-3" style={{ color: "var(--color-text-dim)" }} />
          <p className="text-slate-400 text-sm mb-4">No articles yet. Start building your health guide.</p>
          <Btn onClick={() => navigate("/health-guide/new")}>
            <Plus className="w-4 h-4" /> Write First Article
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
              Article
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
            {articles.map((a, idx) => (
              <li
                key={a._id}
                className="flex items-center gap-4 px-5 py-4 transition-colors group"
                style={{ borderBottom: idx < articles.length - 1 ? "1px solid rgba(255,255,255,0.05)" : "none" }}
                onMouseEnter={(e) => e.currentTarget.style.background = "rgba(255,255,255,0.03)"}
                onMouseLeave={(e) => e.currentTarget.style.background = "transparent"}
              >
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2.5 mb-0.5">
                    <p className="text-sm font-medium text-slate-200 truncate group-hover:text-white transition-colors">
                      {a.title}
                    </p>
                    <StatusBadge published={a.isPublished} />
                  </div>
                  <div className="flex items-center gap-3">
                    <p className="text-xs font-mono" style={{ color: "var(--color-text-muted)" }}>
                      /health-guide/{a.slug}
                    </p>
                    <span
                      className="text-xs px-2 py-0.5 rounded-full"
                      style={{ background: "rgba(139,92,246,0.1)", color: "#A78BFA", border: "1px solid rgba(139,92,246,0.2)" }}
                    >
                      {a.faq?.length ?? 0} FAQs
                    </span>
                    <span
                      className="text-xs px-2 py-0.5 rounded-full"
                      style={{ background: "rgba(255,255,255,0.07)", color: "var(--color-text-muted)", border: "1px solid rgba(255,255,255,0.1)" }}
                    >
                      {a.symptoms?.length ?? 0} symptoms
                    </span>
                  </div>
                </div>
                <div className="w-24 flex justify-end">
                  <Toggle label="" checked={a.isPublished} onChange={() => togglePublished(a._id, a.isPublished)} />
                </div>
                <div className="flex items-center gap-1.5 w-24 justify-end">
                  <Btn variant="ghost" onClick={() => navigate(`/health-guide/${a._id}`)} className="!px-2 !py-2" aria-label="Edit">
                    <Pencil className="w-3.5 h-3.5" />
                  </Btn>
                  <Btn variant="danger" onClick={() => handleDelete(a._id)} className="!px-2 !py-2" aria-label="Delete">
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
            {articles.length} article{articles.length !== 1 ? "s" : ""}
          </div>
        </div>
      )}
    </div>
  );
}
