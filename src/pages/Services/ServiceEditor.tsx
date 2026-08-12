import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Save, ArrowLeft } from "lucide-react";
import { servicesApi } from "../../api/client";
import {
  PageHeader, Card, Btn, Breadcrumb, Input, Textarea, Toggle, ArrayField,
} from "../../components/Layout";
import toast from "react-hot-toast";

const ICON_OPTIONS = [
  "Activity", "Shield", "Zap", "Heart", "Wind", "AlertCircle",
  "Stethoscope", "Pill", "Syringe", "Brain", "Eye", "Bone",
];

function slugify(text: string) {
  return text.toLowerCase().replace(/[^a-z0-9\s-]/g, "").replace(/\s+/g, "-").replace(/-+/g, "-").trim();
}

const emptyService = {
  slug: "",
  title: "",
  shortDesc: "",
  fullDesc: "",
  icon: "Activity",
  image: "",
  symptoms: [] as string[],
  treatments: [] as string[],
  metaTitle: "",
  metaDesc: "",
  isPublished: true,
};

export function ServiceEditor() {
  const { id } = useParams();
  const isNew = !id || id === "new";
  const navigate = useNavigate();
  const [form, setForm] = useState(emptyService);
  const [loading, setLoading] = useState(!isNew);
  const [saving, setSaving] = useState(false);
  const [slugLocked, setSlugLocked] = useState(!isNew);

  useEffect(() => {
    if (!isNew) {
      servicesApi.getAll().then((res) => {
        const svc = res.data.data.find((s: any) => s._id === id);
        if (svc) setForm(svc);
        setLoading(false);
      });
    }
  }, [id, isNew]);

  const set = (key: string, value: unknown) => setForm((prev) => ({ ...prev, [key]: value }));

  const handleTitleChange = (v: string) => {
    set("title", v);
    if (!slugLocked) set("slug", slugify(v));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      if (isNew) {
        await servicesApi.create(form);
        toast.success("Service created!");
      } else {
        await servicesApi.update(id!, form);
        toast.success("Service updated!");
      }
      navigate("/services");
    } catch (err: any) {
      toast.error(err.response?.data?.message || "Save failed");
    } finally {
      setSaving(false);
    }
  };

  if (loading) return (
    <div className="flex justify-center py-16">
      <div className="w-6 h-6 border-2 border-teal-500 border-t-transparent rounded-full animate-spin" />
    </div>
  );

  return (
    <div>
      <Breadcrumb items={[{ label: "Dashboard", to: "/" }, { label: "Services", to: "/services" }, { label: isNew ? "New Service" : form.title || "Edit" }]} />
      <PageHeader
        title={isNew ? "New Service" : "Edit Service"}
        action={
          <Btn variant="secondary" onClick={() => navigate("/services")}>
            <ArrowLeft className="w-4 h-4" /> Back
          </Btn>
        }
      />

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Main */}
          <div className="lg:col-span-2 space-y-6">
            <Card className="p-6 space-y-5">
              <h2 className="text-sm font-semibold text-slate-300 uppercase tracking-wide">Basic Info</h2>
              <Input
                label="Service Title"
                value={form.title}
                onChange={(e) => handleTitleChange(e.target.value)}
                placeholder="e.g. Diabetes & Blood Pressure Management"
                required
              />
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="text-sm font-medium text-slate-300">Slug</label>
                  <button
                    type="button"
                    onClick={() => setSlugLocked(!slugLocked)}
                    className="text-xs text-slate-500 hover:text-teal-400 cursor-pointer"
                  >
                    {slugLocked ? "🔒 Unlock" : "🔓 Lock"}
                  </button>
                </div>
                <Input
                  value={form.slug}
                  onChange={(e) => set("slug", e.target.value)}
                  placeholder="auto-generated-from-title"
                  disabled={slugLocked}
                  hint="Used in URL: /services/your-slug"
                />
              </div>
              <Textarea
                label="Short Description"
                value={form.shortDesc}
                onChange={(e) => set("shortDesc", e.target.value)}
                placeholder="1-2 sentence summary shown in cards"
                rows={2}
                required
              />
              <Textarea
                label="Full Description"
                value={form.fullDesc}
                onChange={(e) => set("fullDesc", e.target.value)}
                placeholder="Detailed service description shown on the service page"
                rows={5}
                required
              />
            </Card>

            <Card className="p-6 space-y-5">
              <h2 className="text-sm font-semibold text-slate-300 uppercase tracking-wide">Clinical Details</h2>
              <ArrayField
                label="Symptoms"
                values={form.symptoms}
                onChange={(v) => set("symptoms", v)}
                placeholder="e.g. High blood sugar"
              />
              <ArrayField
                label="Treatments"
                values={form.treatments}
                onChange={(v) => set("treatments", v)}
                placeholder="e.g. Blood glucose monitoring"
              />
            </Card>

            <Card className="p-6 space-y-5">
              <h2 className="text-sm font-semibold text-slate-300 uppercase tracking-wide">SEO</h2>
              <Input
                label="Meta Title"
                value={form.metaTitle}
                onChange={(e) => set("metaTitle", e.target.value)}
                maxLength={70}
                placeholder="Optimized title for search engines (max 70 chars)"
              />
              <Textarea
                label="Meta Description"
                value={form.metaDesc}
                onChange={(e) => set("metaDesc", e.target.value)}
                maxLength={160}
                rows={3}
                placeholder="Compelling description for search result snippets (max 160 chars)"
              />
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-5">
            <Card className="p-5 space-y-4">
              <h2 className="text-sm font-semibold text-slate-300 uppercase tracking-wide">Publish</h2>
              <Toggle
                label="Published"
                checked={form.isPublished}
                onChange={(v) => set("isPublished", v)}
              />
              <Btn type="submit" disabled={saving} className="w-full justify-center">
                <Save className="w-4 h-4" />
                {saving ? "Saving..." : isNew ? "Create Service" : "Save Changes"}
              </Btn>
            </Card>

            <Card className="p-5">
              <h2 className="text-sm font-semibold text-slate-300 uppercase tracking-wide mb-4">Icon</h2>
              <div className="grid grid-cols-4 gap-2">
                {ICON_OPTIONS.map((icon) => (
                  <button
                    key={icon}
                    type="button"
                    onClick={() => set("icon", icon)}
                    className={`py-2 px-1 rounded-lg text-xs font-mono transition-colors cursor-pointer ${
                      form.icon === icon
                        ? "bg-teal-500/20 text-teal-400 border border-teal-500/30"
                        : "bg-slate-800 text-slate-400 hover:bg-slate-700"
                    }`}
                  >
                    {icon}
                  </button>
                ))}
              </div>
            </Card>
          </div>
        </div>
      </form>
    </div>
  );
}
