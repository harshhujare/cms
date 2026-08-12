import { useEffect, useState } from "react";
import { uploadApi } from "../api/client";
import { PageHeader, Btn } from "../components/Layout";
import { Trash2, Copy, RefreshCw, Image } from "lucide-react";
import toast from "react-hot-toast";

const FOLDERS = ["all", "hero", "doctor", "facilities", "services", "og", "general"];

export function MediaLibrary() {
  const [files, setFiles] = useState<any[]>([]);
  const [folder, setFolder] = useState("all");
  const [loading, setLoading] = useState(true);

  const load = async () => {
    setLoading(true);
    try {
      const res = await uploadApi.listMedia(folder === "all" ? undefined : folder);
      setFiles(res.data.data);
    } catch {
      toast.error("Failed to load media");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, [folder]);

  const copyUrl = (url: string) => {
    navigator.clipboard.writeText(url);
    toast.success("URL copied to clipboard!");
  };

  const handleDelete = async (key: string) => {
    if (!confirm("Delete this image from S3? This cannot be undone.")) return;
    await uploadApi.deleteImage(key);
    setFiles((p) => p.filter((f) => f.key !== key));
    toast.success("Deleted");
  };

  const formatSize = (bytes: number) => {
    if (bytes < 1024) return `${bytes}B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)}KB`;
    return `${(bytes / 1024 / 1024).toFixed(1)}MB`;
  };

  return (
    <div className="animate-fade-in">
      <PageHeader
        title="Media Library"
        description="All images uploaded to AWS S3"
        action={
          <Btn variant="secondary" onClick={load}>
            <RefreshCw className="w-4 h-4" /> Refresh
          </Btn>
        }
      />

      {/* Folder Filter */}
      <div className="flex flex-wrap gap-2 mb-6 items-center">
        {FOLDERS.map((f) => (
          <button
            key={f}
            onClick={() => setFolder(f)}
            className="px-4 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer inline-flex items-center"
            style={folder === f
              ? {
                  background: "#0D1B38",
                  color: "#22D3EE",
                  border: "1.5px solid #0891B2",
                  boxShadow: "0 0 12px rgba(8,145,178,0.2)",
                }
              : {
                  background: "rgba(255,255,255,0.05)",
                  color: "#64748B",
                  border: "1px solid rgba(255,255,255,0.1)",
                }
            }
            onMouseEnter={(e) => {
              if (folder !== f) {
                e.currentTarget.style.background = "rgba(255,255,255,0.09)";
                e.currentTarget.style.color = "#E2E8F0";
              }
            }}
            onMouseLeave={(e) => {
              if (folder !== f) {
                e.currentTarget.style.background = "rgba(255,255,255,0.05)";
                e.currentTarget.style.color = "#64748B";
              }
            }}
          >
            {f === "all" ? "All Folders" : f.charAt(0).toUpperCase() + f.slice(1)}
          </button>
        ))}
        <div className="flex-1" />
        {!loading && (
          <span className="text-xs" style={{ color: "var(--color-text-muted)" }}>
            {files.length} file{files.length !== 1 ? "s" : ""}
          </span>
        )}
      </div>

      {loading ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6 gap-4">
          {Array.from({ length: 12 }).map((_, i) => (
            <div key={i} className="rounded-2xl overflow-hidden" style={{ border: "1px solid rgba(255,255,255,0.1)" }}>
              <div className="skeleton aspect-square" />
              <div className="p-3 space-y-1.5">
                <div className="skeleton h-3 w-3/4 rounded" />
                <div className="skeleton h-2.5 w-1/2 rounded" />
              </div>
            </div>
          ))}
        </div>
      ) : files.length === 0 ? (
        <div
          className="rounded-2xl p-16 text-center"
          style={{ border: "1px solid rgba(255,255,255,0.1)", background: "#0D1B38" }}
        >
          <Image className="w-10 h-10 mx-auto mb-3" style={{ color: "var(--color-text-dim)" }} />
          <p className="text-slate-400 text-sm">No images in this folder yet.</p>
          <p className="text-xs mt-1" style={{ color: "var(--color-text-dim)" }}>
            Upload images through any editor or the Site Settings page.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6 gap-4">
          {files.map((file) => (
            <div
              key={file.key}
              className="group relative rounded-2xl overflow-hidden transition-all duration-200 cursor-pointer"
              style={{
                border: "1px solid rgba(255,255,255,0.1)",
                background: "#0D1B38",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = "rgba(8,145,178,0.35)";
                e.currentTarget.style.boxShadow = "0 0 20px rgba(8,145,178,0.1)";
                e.currentTarget.style.transform = "translateY(-2px)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = "rgba(255,255,255,0.1)";
                e.currentTarget.style.boxShadow = "none";
                e.currentTarget.style.transform = "translateY(0)";
              }}
            >
              <div className="aspect-square overflow-hidden">
                <img
                  src={file.url}
                  alt={file.key}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                  loading="lazy"
                />
              </div>
              <div className="p-3">
                <p className="text-xs font-medium text-slate-300 truncate">{file.key.split("/").pop()}</p>
                <p className="text-xs mt-0.5" style={{ color: "var(--color-text-dim)" }}>
                  {formatSize(file.size)}
                </p>
              </div>

              {/* Hover overlay */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center gap-2"
                style={{ background: "rgba(5,11,26,0.85)", backdropFilter: "blur(4px)" }}
              >
                <button
                  onClick={() => copyUrl(file.url)}
                  title="Copy URL"
                  className="p-2.5 rounded-xl cursor-pointer transition-all"
                  style={{ background: "rgba(8,145,178,0.9)", color: "white" }}
                  onMouseEnter={(e) => e.currentTarget.style.background = "#0891B2"}
                  onMouseLeave={(e) => e.currentTarget.style.background = "rgba(8,145,178,0.9)"}
                >
                  <Copy className="w-4 h-4" />
                </button>
                <button
                  onClick={() => handleDelete(file.key)}
                  title="Delete"
                  className="p-2.5 rounded-xl cursor-pointer transition-all"
                  style={{ background: "rgba(239,68,68,0.9)", color: "white" }}
                  onMouseEnter={(e) => e.currentTarget.style.background = "#EF4444"}
                  onMouseLeave={(e) => e.currentTarget.style.background = "rgba(239,68,68,0.9)"}
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
